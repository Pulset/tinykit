'use client';

export const AUDIO_CDN_BASE = 'https://cdn.tinykit.app/sleepflow/v1.0.1/audio';

export function getAudioUrl(trackId: string): string {
  return `${AUDIO_CDN_BASE}/${trackId}.mp3`;
}

export interface MixerTrackInput {
  id: string;
  volume: number; // 0..100
}

type EngineListener = (state: {
  mode: 'idle' | 'mixer' | 'single';
  singleId: string | null;
}) => void;

interface ActiveNode {
  source: AudioBufferSourceNode;
  gain: GainNode;
}

/**
 * Lightweight Web Audio API engine for the SleepFlow landing page:
 * - True sample-accurate gapless looping (`AudioBufferSourceNode.loop = true`)
 * - Real-time independent per-track volume sliders (works on desktop & iOS Safari)
 * - In-memory decoded buffer cache (zero network cost until user clicks Play)
 * - Mutual exclusion between the 3-Layer Mixer demo and the Sound Library previews
 */
class SleepFlowAudioEngine {
  private ctx: AudioContext | null = null;
  private bufferCache = new Map<string, Promise<AudioBuffer>>();
  private activeNodes = new Map<string, ActiveNode>();
  private mode: 'idle' | 'mixer' | 'single' = 'idle';
  private singleId: string | null = null;
  private playSeq = 0;
  private listeners = new Set<EngineListener>();

  subscribe(listener: EngineListener): () => void {
    this.listeners.add(listener);
    listener({ mode: this.mode, singleId: this.singleId });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const snapshot = { mode: this.mode, singleId: this.singleId };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private loadBuffer(trackId: string): Promise<AudioBuffer> {
    const cached = this.bufferCache.get(trackId);
    if (cached) return cached;

    const ctx = this.ensureContext();
    const promise = fetch(getAudioUrl(trackId), { mode: 'cors' })
      .then((res) => {
        if (!res.ok) throw new Error(`Audio fetch failed: ${res.status}`);
        return res.arrayBuffer();
      })
      .then((arrayBuf) => ctx.decodeAudioData(arrayBuf.slice(0)))
      .catch((err) => {
        this.bufferCache.delete(trackId);
        throw err;
      });

    this.bufferCache.set(trackId, promise);
    return promise;
  }

  private setIdleAndNotify() {
    if (this.mode !== 'idle' || this.singleId !== null) {
      this.mode = 'idle';
      this.singleId = null;
      this.notify();
    }
  }

  private teardownNodes(fadeSeconds = 0.14) {
    const ctx = this.ctx;
    this.activeNodes.forEach(({ source, gain }) => {
      source.onended = () => {
        try {
          source.disconnect();
          gain.disconnect();
        } catch {
          // Ignore already-disconnected nodes.
        }
      };
      try {
        if (ctx && fadeSeconds > 0) {
          const now = ctx.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(gain.gain.value, now);
          gain.gain.linearRampToValueAtTime(0.0001, now + fadeSeconds);
          source.stop(now + fadeSeconds + 0.02);
        } else {
          source.stop();
        }
      } catch {
        // Ignore already-stopped nodes.
      }
    });
    this.activeNodes.clear();
  }

  private startBuffer(trackId: string, buffer: AudioBuffer, volume: number) {
    const ctx = this.ensureContext();
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    const targetGain = Math.max(0, Math.min(1, volume / 100)) * 0.72;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(Math.max(0.0001, targetGain), now + 0.18);

    source.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);

    this.activeNodes.set(trackId, { source, gain });
  }

  async playMixer(tracks: MixerTrackInput[]): Promise<void> {
    const seq = ++this.playSeq;
    this.ensureContext();
    this.teardownNodes(0.12);
    this.setIdleAndNotify();

    try {
      const buffers = await Promise.all(
        tracks.map((track) => this.loadBuffer(track.id)),
      );
      if (seq !== this.playSeq) return;

      tracks.forEach((track, idx) => {
        this.startBuffer(track.id, buffers[idx], track.volume);
      });

      this.mode = 'mixer';
      this.singleId = null;
      this.notify();
    } catch (err) {
      if (seq === this.playSeq) {
        this.setIdleAndNotify();
      }
      throw err;
    }
  }

  setTrackVolume(trackId: string, volume: number) {
    const node = this.activeNodes.get(trackId);
    if (!node || !this.ctx) return;
    const now = this.ctx.currentTime;
    const targetGain = Math.max(0, Math.min(1, volume / 100)) * 0.72;
    node.gain.gain.setTargetAtTime(targetGain, now, 0.03);
  }

  async playSingle(trackId: string, volume = 72): Promise<void> {
    if (this.mode === 'single' && this.singleId === trackId) {
      this.stop();
      return;
    }

    const seq = ++this.playSeq;
    this.ensureContext();
    this.teardownNodes(0.1);
    this.setIdleAndNotify();

    try {
      const buffer = await this.loadBuffer(trackId);
      if (seq !== this.playSeq) return;

      this.startBuffer(trackId, buffer, volume);
      this.mode = 'single';
      this.singleId = trackId;
      this.notify();
    } catch (err) {
      if (seq === this.playSeq) {
        this.setIdleAndNotify();
      }
      throw err;
    }
  }

  stop() {
    this.playSeq++;
    this.teardownNodes(0.14);
    this.setIdleAndNotify();
  }
}

let singleton: SleepFlowAudioEngine | null = null;

export function getSleepFlowAudioEngine(): SleepFlowAudioEngine {
  if (!singleton) {
    singleton = new SleepFlowAudioEngine();
  }
  return singleton;
}

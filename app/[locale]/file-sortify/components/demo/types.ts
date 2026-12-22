import type { DemoCategoryKey, DemoFile } from '../../data/page-data';

export type AppTab = 'dashboard' | 'organize' | 'rules' | 'history';
export type PaywallReason = 'manual' | 'monitoring' | 'multi_folder';

export interface HistoryEntry {
  id: string;
  file: DemoFile;
  originalPath: string;
  currentPath: string;
  autoSorted?: boolean;
}

export interface LiveToast {
  fileName: string;
  category: DemoCategoryKey;
}

export const DOWNLOADS_BASE = '/Users/alex/Downloads';
export const DESKTOP_BASE = '/Users/alex/Desktop';

'use client';

import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function TermsContentZh() {
  return (
    <div className='min-h-screen bg-[#0A0B14] text-gray-200'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <div className='mb-4'>
          <Link
            href='/sleepflow'
            className='inline-flex items-center gap-2 text-sm font-medium text-[#97A3FF] hover:text-white transition-colors'
          >
            <ArrowLeft className='w-4 h-4' />
            <span>返回 SleepFlow</span>
          </Link>
        </div>

        <div className='bg-white/[0.03] rounded-2xl shadow-lg overflow-hidden border border-white/10'>
          <div className='bg-gradient-to-r from-[#6B78E8] to-[#9775FA] text-white p-6 sm:p-8 text-center'>
            <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold mb-2'>
              SleepFlow 用户协议（服务条款）
            </h1>
            <p className='text-indigo-100'>
              生效日期：2026 年 6 月 22 日 · 请在使用前仔细阅读本协议
            </p>
          </div>

          <div className='p-5 sm:p-8 md:p-12'>
            <div className='bg-emerald-500/10 border-l-4 border-emerald-500 p-4 mb-6 rounded-r-lg'>
              <p className='text-emerald-200 text-sm leading-relaxed'>
                <strong>语言效力（Controlling Language）：</strong>
                本协议的官方文本为英文，中文版本仅为方便阅读提供。如英文版本与翻译版本存在任何冲突或不一致之处，以英文版本为准。
              </p>
            </div>

            <div className='bg-amber-500/10 border-l-4 border-amber-500 p-4 mb-10 rounded-r-lg'>
              <p className='text-amber-200 text-sm leading-relaxed'>
                <strong>
                  请您在使用本服务前，仔细阅读并充分理解本协议的全部内容，特别是以加粗标示的条款。
                </strong>
                当您下载、安装、使用或登录本服务，即视为您已阅读、理解并同意接受本协议的全部约定。如您不同意任一条款，请停止使用并卸载本应用。
              </p>
            </div>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                一、协议的接受与变更
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-300 leading-relaxed'>
                <li>您通过下载或使用本应用，即视为您自愿接受本协议约束。</li>
                <li>
                  我们有权根据法律法规、产品调整或运营需要修订本协议。修订后的协议自公布之日起生效；如您继续使用本服务，即视为同意修订后的协议。
                </li>
                <li>
                  本协议包含我们发布的各项专项规则与公告，共同构成完整协议。
                </li>
              </ol>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                二、服务说明
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-300 leading-relaxed'>
                <li>
                  本应用是一款面向日常放松与睡眠辅助的
                  <strong className='text-white'>白噪音 / 环境音</strong>
                  播放与混音工具，并提供
                  <strong className='text-white'>AI 音频生成</strong>功能。
                </li>
                <li>
                  <strong className='text-white'>
                    本应用不是医疗器械，不提供任何医疗诊断、治疗或健康建议。
                  </strong>
                  如您存在睡眠障碍或健康问题，请咨询专业医师。本应用不对其助眠效果作任何保证。
                </li>
                <li>
                  我们将尽合理努力保障服务连续，但保留随时新增、调整或中止部分功能的权利，并将通过合理方式告知。
                </li>
              </ol>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                三、账户与登录
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-300 leading-relaxed'>
                <li>
                  使用核心播放与混音功能无需登录。如您希望跨设备同步高级版权益，可选择通过{' '}
                  <strong className='text-white'>Sign in with Apple</strong>{' '}
                  登录，并同时受 Apple 相关条款约束。
                </li>
                <li>
                  您不得将账户转让、出借或共享给他人用于商业用途；如发现账户安全风险，请立即联系我们。
                </li>
              </ol>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                四、AI 音频生成功能
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-300 leading-relaxed'>
                <li>
                  <strong className='text-white'>功能性质：</strong>AI
                  音频由机器模型基于您的文本提示词自动生成，结果具有一定随机性，我们不对生成结果作特定预期保证。
                </li>
                <li>
                  <strong className='text-white'>使用额度：</strong>SleepFlow
                  高级版订阅用户享有每月固定次数的 AI
                  生成额度（具体以应用内展示为准），按自然月计算，未使用额度不累积、不结转。
                </li>
                <li>
                  <strong className='text-white'>输入规范：</strong>
                  您承诺不生成违反法律法规、公序良俗或侵犯他人知识产权、人格权的内容；违规内容我们有权拒绝生成或删除。
                </li>
                <li>
                  <strong className='text-white'>使用范围与存储：</strong>AI
                  生成音频仅供您个人非商业用途使用；云端文件可能在长期未访问或账户注销后清理。
                </li>
              </ol>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                五、订阅与自动续费（重要）
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-300 leading-relaxed'>
                <li>
                  本应用提供<strong className='text-white'>自动续期订阅</strong>
                  服务，具体档位、价格与权益以 Apple App Store 应用内展示为准。
                </li>
                <li>
                  订阅付款由 Apple 代为收取。如您在当前周期结束前 24
                  小时内未手动关闭自动续费，Apple 将自动从您的 Apple ID
                  扣划下一周期费用。
                </li>
                <li>
                  如需取消续费，请至少提前 24 小时前往 iPhone「设置」→「Apple
                  账户」→「订阅」手动取消；取消后当前周期内权益仍有效。
                </li>
                <li>
                  <strong className='text-white'>
                    已扣划费用除法律另有规定外一般不予退还
                  </strong>
                  ；退款、升降级等事宜适用 Apple App Store 规则并由 Apple
                  最终决定。更换设备后可通过「恢复购买」恢复订阅权益。
                </li>
              </ol>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                六、知识产权与用户行为规范
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-300 leading-relaxed'>
                <li>
                  本应用的软件、界面、图标、内置音效、文案及商标等知识产权归我们或相关权利人所有。未经书面许可，不得复制、反向工程、商业再分发或规避付费与额度限制。
                </li>
                <li>
                  在适用法律允许的范围内，您可在个人非商业场景下使用您通过 AI
                  生成的音频，并对自己输入的提示词及使用方式承担全部责任。
                </li>
                <li>
                  您授予我们为提供、翻译、存储与改进服务所需的非排他性、免费许可。
                </li>
              </ol>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                七、免责声明与责任限制
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-300 leading-relaxed'>
                <li>
                  本服务按「现状」提供。在适用法律允许的最大范围内，我们不作任何明示或暗示的保证。
                </li>
                <li>
                  在适用法律允许的范围内，我们对因使用或无法使用本服务产生的责任以您实际支付的费用为限，不对间接或衍生损失承担责任。
                </li>
                <li>
                  您与第三方服务商（如 Apple、ElevenLabs、Cloudflare）之间因使用其服务产生的争议由您与该第三方解决。
                </li>
              </ol>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                八、法律适用与联系我们
              </h2>
              <p className='text-gray-300 mb-5 leading-relaxed'>
                因本协议产生的争议双方应首先友好协商解决；如您所在司法管辖区的强制性消费者保护法律赋予您更高保护，则适用该等强制性规定。如对本协议有任何疑问，请联系：
              </p>
              <ul className='space-y-2.5 text-gray-300'>
                <li>
                  <strong className='text-white'>联系邮箱：</strong>
                  <a
                    href='mailto:support@tinykit.app'
                    className='text-[#97A3FF] hover:text-white ml-2'
                  >
                    support@tinykit.app
                  </a>
                </li>
                <li>
                  <strong className='text-white'>运营方：</strong>
                  <span className='ml-2'>TinyKit</span>
                </li>
              </ul>
            </section>

            <div className='text-center pt-8 border-t border-white/10'>
              <p className='text-gray-400 mb-2'>
                <strong>最后更新日期：</strong>2026 年 6 月 22 日
              </p>
              <p className='text-gray-500 italic'>感谢您选择 SleepFlow。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

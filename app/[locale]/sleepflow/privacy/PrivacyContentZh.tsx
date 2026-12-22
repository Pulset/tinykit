'use client';

import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function PrivacyContentZh() {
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
              SleepFlow 隐私政策
            </h1>
            <p className='text-indigo-100'>
              生效日期：2026 年 6 月 22 日 · 秉持最小必要原则保护您的隐私
            </p>
          </div>

          <div className='p-5 sm:p-8 md:p-12'>
            <div className='bg-[#6B78E8]/10 border-l-4 border-[#6B78E8] p-4 mb-6 rounded-r-lg'>
              <h3 className='text-sm sm:text-base font-semibold text-[#BCC4FF] mb-3'>
                SleepFlow 核心隐私承诺：
              </h3>
              <ul className='space-y-2 text-sm sm:text-base text-[#BCC4FF]'>
                <li>
                  <strong>最小必要收集</strong> — 仅收集提供服务所必需的信息
                </li>
                <li>
                  <strong>零广告、不出售数据</strong> —
                  绝不向第三方出售您的个人信息或用于广告追踪
                </li>
                <li>
                  <strong>由您自主掌控</strong> —
                  支持随时查询、导出与删除您的数据
                </li>
                <li>
                  <strong>遵循适用的隐私法规</strong> — 尊重 GDPR、CCPA
                  及《个人信息保护法》赋予您的权利
                </li>
              </ul>
            </div>

            <div className='bg-emerald-500/10 border-l-4 border-emerald-500 p-4 mb-6 rounded-r-lg'>
              <p className='text-sm sm:text-base text-emerald-200 leading-relaxed'>
                <strong>语言效力（Controlling Language）：</strong>
                本政策的官方文本为英文，中文版本仅为方便阅读提供。如英文版本与翻译版本存在任何冲突或不一致之处，以英文版本为准。
              </p>
            </div>

            <p className='text-gray-300 mb-6 leading-relaxed'>
              本政策说明 SleepFlow（以下简称「我们」或「本应用」）如何收集、使用、存储、共享和保护您的个人信息。请您在使用本应用前，仔细阅读并充分理解本政策的全部内容。
            </p>

            <div className='bg-[#9775FA]/10 border border-[#9775FA]/30 p-4 mb-10 rounded-lg'>
              <p className='text-[#BCC4FF] text-sm leading-relaxed'>
                <strong>重要提示：</strong>
                本应用是面向睡眠辅助的白噪音/环境音播放与 AI
                音频生成应用，<strong>并非医疗或健康诊断工具</strong>
                ，不提供任何医疗建议。
              </p>
            </div>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                一、我们收集的信息
              </h2>
              <p className='text-gray-300 mb-5 leading-relaxed'>
                我们秉持「最小必要」原则，仅收集为提供服务所必需的信息。
              </p>

              <h3 className='text-lg font-semibold text-white mb-3'>
                1. 您主动提供的信息
              </h3>
              <ul className='space-y-2.5 mb-6 list-disc pl-5 text-gray-300 leading-relaxed'>
                <li>
                  <strong className='text-white'>
                    AI 音频生成提示词（Prompt）：
                  </strong>
                  当您使用 AI 音频生成功能时，您输入的用于描述声音的文本内容。
                </li>
                <li>
                  <strong className='text-white'>混音配置 / 收藏记录：</strong>
                  您创建的混音组合、保存的音频等。
                </li>
              </ul>

              <h3 className='text-lg font-semibold text-white mb-3'>
                2. 第三方登录提供的信息
              </h3>
              <p className='text-gray-300 mb-6 leading-relaxed'>
                <strong className='text-white'>
                  Sign in with Apple（通过 Apple 登录）：
                </strong>
                登录为可选功能。如果您选择使用 Apple 登录，Apple
                会向我们提供一个匿名化的应用内用户标识符（
                <code className='text-[#BCC4FF]'>appUserId</code>）。
                <strong className='text-white'>
                  我们不会接收或存储您的 Apple ID、真实姓名或邮箱地址
                </strong>
                （除非您在 Apple
                登录流程中主动选择共享真实邮箱，此时我们会收到该邮箱）。
              </p>

              <h3 className='text-lg font-semibold text-white mb-3'>
                3. 自动采集的信息
              </h3>
              <ul className='space-y-2.5 list-disc pl-5 text-gray-300 leading-relaxed'>
                <li>设备型号、操作系统版本、语言、时区等基础设备信息；</li>
                <li>
                  服务调用日志（如生成请求次数、时间戳、错误码），用于额度统计与稳定性维护；
                </li>
                <li>
                  <strong className='text-white'>不涉及：</strong>
                  精确位置、通讯录、相册、麦克风录音、健康数据。本应用不会录制您的声音。
                </li>
              </ul>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                二、我们如何使用信息
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-300 leading-relaxed'>
                <li>
                  <strong className='text-white'>提供核心功能：</strong>
                  播放白噪音、保存您的混音与收藏、提供 AI 音频生成。
                </li>
                <li>
                  <strong className='text-white'>账户与额度管理：</strong>
                  识别您的身份或匿名设备标识，统计 AI 音频生成的月度使用次数。
                </li>
                <li>
                  <strong className='text-white'>订阅服务：</strong>
                  校验您的订阅状态，提供相应的会员权益。
                </li>
                <li>
                  <strong className='text-white'>服务改进与稳定性：</strong>
                  分析错误日志、排查故障、保障服务可用性。
                </li>
                <li>
                  <strong className='text-white'>客户支持：</strong>
                  回应您的问题与反馈。
                </li>
              </ol>
              <p className='text-gray-300 mt-4 leading-relaxed'>
                我们<strong className='text-white'>不会</strong>
                将您的信息用于个性化广告推送或向第三方出售您的信息。
              </p>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                三、AI 音频生成功能的特别说明
              </h2>
              <p className='text-gray-300 mb-4 leading-relaxed'>
                当您使用 AI 音频生成时，您的输入文本会经过以下处理流程：
              </p>
              <ol className='space-y-3 list-decimal pl-6 text-gray-300 leading-relaxed mb-4'>
                <li>
                  <strong className='text-white'>机器翻译：</strong>
                  为帮助 AI
                  模型更好地理解您的描述，您的提示词可能首先经由后端集成的机器翻译模型（运行于
                  Cloudflare
                  的人工智能服务）翻译为英文。该步骤在 Cloudflare
                  网络内完成，不会因翻译环节传输给额外的第三方。
                </li>
                <li>
                  <strong className='text-white'>AI 模型生成：</strong>
                  翻译后的文本将发送至第三方 AI 音频模型服务（ElevenLabs，位于美国）生成音频。
                </li>
                <li>
                  <strong className='text-white'>存储与回放：</strong>
                  生成的音频文件将存储于云端对象存储服务（Cloudflare R2，位于美国），以便您后续播放和下载，直到您删除或一定期限后系统清理。
                </li>
              </ol>
              <p className='text-gray-300 leading-relaxed'>
                <strong className='text-white'>
                  这意味着您的提示词文本（经翻译后）会跨境传输至中国境外的 AI
                  模型与存储服务。
                </strong>
                我们不对您输入的内容进行人工查阅，除非为排查技术故障或应法律法规/有权机关的要求。
              </p>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                四、信息的共享与披露
              </h2>
              <p className='text-gray-300 mb-5 leading-relaxed'>
                我们不会向任何第三方出售您的个人信息，仅在以下必要情形下共享：
              </p>
              <div className='overflow-x-auto mb-6'>
                <table className='w-full text-left text-sm border border-white/10 rounded-xl overflow-hidden'>
                  <thead className='bg-white/[0.06] text-white'>
                    <tr>
                      <th className='px-4 py-3 font-semibold'>服务商</th>
                      <th className='px-4 py-3 font-semibold'>用途</th>
                      <th className='px-4 py-3 font-semibold'>所在地</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-white/10 text-gray-300'>
                    <tr>
                      <td className='px-4 py-3 font-medium text-white'>
                        Apple Inc.
                      </td>
                      <td className='px-4 py-3'>
                        Sign in with Apple 登录；应用内购买与订阅结算
                      </td>
                      <td className='px-4 py-3'>美国</td>
                    </tr>
                    <tr>
                      <td className='px-4 py-3 font-medium text-white'>
                        RevenueCat, Inc.
                      </td>
                      <td className='px-4 py-3'>
                        订阅状态管理（仅匿名标识符与订阅凭据）
                      </td>
                      <td className='px-4 py-3'>美国</td>
                    </tr>
                    <tr>
                      <td className='px-4 py-3 font-medium text-white'>
                        ElevenLabs
                      </td>
                      <td className='px-4 py-3'>
                        AI 音频模型生成（接收翻译后的提示词文本）
                      </td>
                      <td className='px-4 py-3'>美国</td>
                    </tr>
                    <tr>
                      <td className='px-4 py-3 font-medium text-white'>
                        Cloudflare, Inc.
                      </td>
                      <td className='px-4 py-3'>
                        应用后端托管、数据库、提示词翻译（Workers AI）、音频存储（R2）
                      </td>
                      <td className='px-4 py-3'>美国</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className='text-gray-300 leading-relaxed'>
                除上述数据处理者外，我们仅在遵守法律法规要求、保护公共及合法权益，或发生合并、收购、资产转让并依法告知您时披露必要信息。
              </p>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                五、跨境传输与数据安全
              </h2>
              <ul className='space-y-3 list-disc pl-5 text-gray-300 leading-relaxed'>
                <li>
                  <strong className='text-white'>跨境传输：</strong>
                  您的部分信息（主要是 AI 提示词文本、匿名标识符与订阅凭据）将传输至位于美国的上述服务商服务器。我们将依照《个人信息保护法》及欧盟标准合同条款（SCC）等适用机制保障跨境数据安全。
                </li>
                <li>
                  <strong className='text-white'>存储期限：</strong>
                  仅在实现服务目的所需的最短期限内保留；您的 AI
                  生成音频及记录保存至您主动删除或注销账户后的一定期限；超出必要期限的日志将被删除或匿名化。
                </li>
                <li>
                  <strong className='text-white'>安全措施：</strong>
                  采用 HTTPS 传输加密与最小权限访问控制保护您的信息。
                </li>
              </ul>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                六、未成年人保护与您的权利
              </h2>
              <p className='text-gray-300 mb-4 leading-relaxed'>
                本应用不面向 13 岁以下未成年人，不会故意收集未成年人的个人信息。如监护人发现孩子向我们提供了信息，请联系我们及时删除。
              </p>
              <p className='text-gray-300 mb-3 leading-relaxed'>
                依据适用法律（含 GDPR、CCPA 与《个人信息保护法》），您有权要求：
                <strong className='text-white'>
                  查询与访问、更正与补充、删除信息或注销账户、撤回同意、获取数据副本
                </strong>
                以及反对特定处理活动。我们通常将在 15 个工作日内响应您的请求。
              </p>
              <p className='text-gray-300 leading-relaxed'>
                本移动端应用本身不使用浏览器 Cookie，也不会进行跨应用广告追踪。
              </p>
            </section>

            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-white mb-5 border-b-2 border-[#6B78E8] pb-2.5'>
                七、本政策的更新与联系我们
              </h2>
              <p className='text-gray-300 mb-5 leading-relaxed'>
                我们可能不时修订本政策并更新页面顶部的生效日期；如发生重大变更，将通过应用内通知或其他合理方式告知您。如您对本政策或个人信息保护有任何问题、建议或请求，请联系：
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
                  <strong className='text-white'>App Store 开发者：</strong>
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

import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function PrivacyContentZh() {
  return (
    <div className='min-h-screen bg-[#F8F7F4] text-[#141923]'>
      <div className='max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8'>
        <div className='mb-4'>
          <Link
            href='/toothtrail'
            className='inline-flex items-center gap-2 text-sm font-medium text-[#2C6F94] hover:text-[#141923] transition-colors'
          >
            <ArrowLeft className='w-4 h-4' />
            <span>返回 ToothTrail</span>
          </Link>
        </div>

        <div className='bg-white rounded-2xl shadow-lg overflow-hidden border border-[#E5E2DB]'>
          {/* Header */}
          <div className='bg-gradient-to-r from-[#1E4F6B] via-[#2C6F94] to-[#3B8BB6] text-white p-6 sm:p-8 text-center'>
            <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold mb-2'>
              ToothTrail 隐私政策
            </h1>
            <p className='text-sm sm:text-base text-sky-100'>
              生效日期：2026 年 12 月 31 日 · 版本：1.0
            </p>
          </div>

          <div className='p-5 sm:p-8 md:p-12'>
            {/* Controlling Language */}
            <div className='bg-emerald-50 border-l-4 border-emerald-500 p-4 mb-6 rounded-r-lg'>
              <p className='text-sm sm:text-base text-emerald-800 leading-relaxed'>
                <strong>语言效力（Controlling Language）：</strong>
                本隐私政策的官方文本为英文，中文版本仅为方便阅读提供。如英文版本与翻译版本存在任何冲突或不一致之处，以英文版本为准。
              </p>
            </div>

            {/* Core Commitments */}
            <div className='bg-[#ECFDF5] border-l-4 border-[#2D8F63] p-4 sm:p-6 mb-6 rounded-r-lg'>
              <h2 className='text-sm sm:text-base font-semibold text-[#16573A] mb-3'>
                ToothTrail 核心隐私承诺：
              </h2>
              <ul className='space-y-2 list-disc list-inside text-sm sm:text-base text-[#16573A]'>
                <li>
                  <strong>不收集用户数据：</strong>与 Apple App Store
                  隐私标签一致，我们不收集、上传、出售或共享您的牙齿治疗记录、附件或个人身份信息。
                </li>
                <li>
                  <strong>免注册、无开发者后端服务器：</strong>
                  无需注册账号或手机号登录，TinyKit 不架设任何存储您个人健康记录的云端服务器。
                </li>
                <li>
                  <strong>仅存本机与私人 iCloud：</strong>
                  记录与附件仅保存于您的设备本地，并可选通过您个人的 Apple
                  iCloud 私有容器同步。
                </li>
                <li>
                  <strong>零广告、零追踪 SDK：</strong>iOS / iPadOS
                  应用内不含任何第三方广告网络、行为分析或跨应用追踪 SDK。
                </li>
                <li>
                  <strong>完全由您掌控：</strong>
                  随时可在应用内导出完整本地 <code>.json</code>{' '}
                  备份（含附件）或一键清除全部记录。
                </li>
              </ul>
            </div>

            {/* Medical Disclaimer */}
            <div className='bg-amber-50 border border-amber-200 p-4 mb-8 rounded-lg'>
              <p className='text-sm text-amber-900 leading-relaxed'>
                <strong>重要提示：</strong>
                ToothTrail 仅供个人口腔历史记录管理使用，
                <strong>并非医疗器械</strong>
                ，不提供任何医疗建议、诊断或治疗方案。
              </p>
            </div>

            <p className='text-gray-700 mb-10 leading-relaxed'>
              本隐私政策说明由 <strong>TinyKit</strong>（以下简称「我们」）开发与运营的{' '}
              <strong>ToothTrail</strong>（以下简称「本应用」）在 iOS 与
              iPadOS 上如何处理与保护您的信息。请在使用本应用前仔细阅读本政策。
            </p>

            {/* 一、我们不收集的数据 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                一、我们不收集的数据
              </h2>
              <p className='text-gray-700 mb-5 leading-relaxed'>
                ToothTrail 采用严格的
                <span className='bg-[#EBF4F9] text-[#1E4F6B] px-2 py-0.5 rounded font-semibold mx-1'>
                  零数据收集、本地与私有云优先架构
                </span>
                。TinyKit <strong>不会</strong>
                从本应用中收集、访问、在自有服务器存储、出售或共享以下任何信息：
              </p>
              <ul className='space-y-3 list-disc pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#141923]'>牙齿与治疗记录：</strong>
                  您录入的牙位编号、治疗类型、日期、备注、诊所或医生名称、看牙花费、币种及正畸时间线。
                </li>
                <li>
                  <strong className='text-[#141923]'>照片与 PDF 附件：</strong>
                  您附加到记录中的牙科 X 光片、病历单、收费收据或种植体质保卡。
                </li>
                <li>
                  <strong className='text-[#141923]'>个人身份信息：</strong>
                  本应用无需创建账号，不收集您的姓名、邮箱、手机号或出生日期。
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    统计分析、广告与设备指纹：
                  </strong>
                  应用内不包含任何第三方统计分析 SDK、广告标识符、位置定位或远程遥测。
                </li>
              </ul>
            </section>

            {/* 二、本地存储与私人 iCloud 同步 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                二、本地存储与可选私人 iCloud 同步
              </h2>
              <p className='text-gray-700 mb-5 leading-relaxed'>
                您在 ToothTrail 中创建的全部治疗记录与附件均通过 Apple
                SwiftData 保存在您的设备本地，同时在本地保存您的界面偏好设置（牙位编号标准、默认货币、外观模式及引导完成状态）。
              </p>

              <div className='overflow-x-auto mb-5'>
                <table className='w-full border-collapse text-sm'>
                  <thead>
                    <tr className='bg-[#F8F7F4]'>
                      <th className='border border-[#E5E2DB] px-4 py-3 text-left font-semibold text-[#141923]'>
                        数据类型
                      </th>
                      <th className='border border-[#E5E2DB] px-4 py-3 text-left font-semibold text-[#141923]'>
                        存储位置
                      </th>
                      <th className='border border-[#E5E2DB] px-4 py-3 text-left font-semibold text-[#141923]'>
                        访问权限说明
                      </th>
                    </tr>
                  </thead>
                  <tbody className='text-gray-700'>
                    <tr>
                      <td className='border border-[#E5E2DB] px-4 py-3 font-medium text-[#141923]'>
                        治疗记录与附件
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        设备本地数据库及您个人的 Apple iCloud 私有容器（
                        <code>iCloud.com.tinykit.toothtrail</code>）
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        仅限您本人登录同一 Apple 账户的设备访问，TinyKit
                        无权查看您的私有 iCloud 数据。
                      </td>
                    </tr>
                    <tr className='bg-[#FAF9F6]'>
                      <td className='border border-[#E5E2DB] px-4 py-3 font-medium text-[#141923]'>
                        应用偏好设置
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        设备本地 UserDefaults（FDI/美标、默认货币、浅色/深色外观）
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        仅保存在当前设备本地。
                      </td>
                    </tr>
                    <tr>
                      <td className='border border-[#E5E2DB] px-4 py-3 font-medium text-[#141923]'>
                        临时导出文件
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        生成 PDF、2.5D 分享图或 JSON 备份时写入应用沙盒临时目录
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        完全在本机离线生成，仅在您通过系统分享菜单主动操作时分享给您选择的目标。
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className='text-gray-700 leading-relaxed'>
                当您的设备登录了 iCloud 且在 iOS 设置中允许 ToothTrail 使用
                iCloud 时，Apple CloudKit 会在您自己的 iPhone 与 iPad
                间自动同步数据。若未登录或关闭 iCloud，本应用将完全基于本机存储正常运行。Apple
                对 iCloud 数据的处理受{' '}
                <a
                  href='https://www.apple.com/legal/privacy/szh/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                >
                  Apple 隐私政策
                </a>
                约束。
              </p>
            </section>

            {/* 三、系统权限说明 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                三、设备权限说明
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                ToothTrail 仅在您主动触发对应可选功能时请求系统权限：
              </p>
              <ul className='space-y-3 list-disc pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#141923]'>相机权限（可选）：</strong>
                  仅在您主动拍摄牙科 X 光片、收据或种植体质保卡并附加到私人记录时使用，绝不在后台调用相机。
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    相册与文件选择器（系统安全选择器）：
                  </strong>
                  当您添加已有照片/PDF 或导入 <code>.json</code>{' '}
                  备份时，均通过 iOS 系统选择器授权，应用仅能读取您明确选中的单个文件。
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    CloudKit 静默同步通知：
                  </strong>
                  应用声明后台远程通知能力仅用于接收 Apple CloudKit
                  的私有数据同步变更信号，绝不发送任何营销推送。
                </li>
              </ul>
            </section>

            {/* 四、离线导出与用户主动分享 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                四、导出与主动分享
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                <strong>牙医一页纸 PDF</strong>、
                <strong>2.5D 牙历分享卡片</strong> 以及{' '}
                <strong>完整本地 JSON 备份</strong>
                均在您的设备上 100% 离线生成，您可自主控制是否包含费用金额或个人备注。当您通过隔空投送、邮件、即时通讯、云盘或打印方式对外分享文件后，该文件将由接收方及对应平台按照其各自隐私政策处理。
              </p>
            </section>

            {/* 五、App Store 购买与订阅 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                五、App Store 应用内购买与订阅
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                ToothTrail 通过 Apple App Store 分发，并提供可选的{' '}
                <strong>ToothTrail Pro</strong> 会员升级（包括一次性{' '}
                <strong>买断版</strong> 以及支持自动续期与免费试用的{' '}
                <strong>年订阅版</strong>）。所有支付结算、试用资格判定、订阅管理、恢复购买及收据加密校验均由{' '}
                <strong>Apple Inc.</strong> 通过 iOS StoreKit 2
                框架直接处理。TinyKit 不会获取您的 Apple
                账户凭据、银行卡号或账单地址。
              </p>
            </section>

            {/* 六、客服沟通与官网说明 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                六、客服支持与官方网站说明
              </h2>
              <ul className='space-y-3 list-disc pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#141923]'>技术支持邮件：</strong>
                  如您主动发送邮件至{' '}
                  <a
                    href='mailto:support@tinykit.app'
                    className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                  >
                    support@tinykit.app
                  </a>
                  ，我们仅使用您的邮箱地址和邮件内容回复您的咨询或排查问题。请勿在邮件中发送未经脱敏的个人牙片或敏感病历资料。您可随时要求删除历史支持邮件。
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    官方网站（www.tinykit.app）：
                  </strong>
                  当您通过浏览器访问我们的网页时，网站托管与注重隐私、无 Cookie
                  的汇总访问统计（Vercel Analytics、Vercel Speed Insights 及
                  Umami）可能记录匿名页面访问与性能指标。此类网站统计与
                  ToothTrail iOS/iPadOS 应用完全隔离，不存在于客户端应用内。
                </li>
              </ul>
            </section>

            {/* 七、跨境数据传输 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                七、数据跨境说明
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                由于 TinyKit 不收集亦不向自有服务器传输任何 ToothTrail
                应用数据，使用本应用不涉及向 TinyKit 的跨境数据传输。可选的
                iCloud 同步与 App Store 交易均直接由 Apple
                按照您所在地区的 Apple 隐私条款及本地合规架构处理。
              </p>
            </section>

            {/* 八、您的权利与数据删除 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                八、您的隐私权利与数据删除方式
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                由于数据完全由您在设备与私人 iCloud 中掌控，您可随时直接操作：
              </p>
              <ul className='space-y-2 list-disc pl-6 text-gray-700 mb-5 leading-relaxed'>
                <li>
                  <strong>删除单条或全部记录：</strong>
                  在单牙详情页删除指定记录及附件，或在应用内进入{' '}
                  <strong>设置 → 重置所有记录</strong> 清除全部数据。
                </li>
                <li>
                  <strong>导出完整备份：</strong>进入{' '}
                  <strong>设置 → 导出完整备份（.json）</strong>{' '}
                  随时保存或迁移全部数据。
                </li>
                <li>
                  <strong>管理或移除 iCloud 数据：</strong>在 iOS{' '}
                  <strong>设置 → [您的姓名] → iCloud → 管理存储空间</strong>{' '}
                  中随时关闭同步或删除 ToothTrail 数据，或直接卸载应用以移除本地沙盒数据。
                </li>
              </ul>
              <p className='text-gray-700 leading-relaxed'>
                我们尊重 GDPR、UK GDPR、CCPA/CPRA 及《中华人民共和国个人信息保护法》赋予您的查阅、更正、复制、删除等权利。针对您通过支持邮件主动提供的联系信息，可随时发邮件至{' '}
                <a
                  href='mailto:support@tinykit.app'
                  className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                >
                  support@tinykit.app
                </a>{' '}
                行使相关权利，我们将在 30 日内响应。
              </p>
            </section>

            {/* 九、未成年人保护 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                九、未成年人隐私保护
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                ToothTrail 面向成年人 32 颗恒牙的个人记录管理，不面向未满 13
                周岁（或您所在司法辖区规定的最低数字同意年龄）的儿童。我们不会故意收集儿童的个人信息；如您发现未成年人曾通过邮件向我们发送个人信息，请联系我们，我们将尽快删除。
              </p>
            </section>

            {/* 十、政策更新与联系我们 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                十、政策更新与联系我们
              </h2>
              <p className='text-gray-700 mb-5 leading-relaxed'>
                我们可能因产品迭代或法律法规要求适时修订本隐私政策，并在本页面更新生效日期与版本号。如您对本政策或隐私保护有任何疑问，欢迎联系我们：
              </p>
              <ul className='space-y-2 text-gray-700'>
                <li>
                  <strong className='text-[#141923]'>联系邮箱：</strong>
                  <a
                    href='mailto:support@tinykit.app'
                    className='text-[#2C6F94] hover:text-[#1E4F6B] underline ml-1'
                  >
                    support@tinykit.app
                  </a>
                </li>
                <li>
                  <strong className='text-[#141923]'>开发者：</strong>
                  <span className='ml-1'>TinyKit</span>
                </li>
                <li>
                  <strong className='text-[#141923]'>相关条款：</strong>
                  <Link
                    href='/toothtrail/terms'
                    className='text-[#2C6F94] hover:text-[#1E4F6B] underline ml-1'
                  >
                    ToothTrail 用户协议（服务条款）
                  </Link>
                </li>
              </ul>
            </section>

            {/* Footer */}
            <div className='text-center pt-8 border-t border-[#E5E2DB]'>
              <p className='text-gray-600 mb-2'>
                <strong>最近更新日期：</strong>2026 年 12 月 31 日
              </p>
              <p className='text-gray-600 mb-2'>
                <strong>版本号：</strong>1.0
              </p>
              <p className='text-gray-500 italic text-sm'>
                感谢您信任并使用 ToothTrail。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

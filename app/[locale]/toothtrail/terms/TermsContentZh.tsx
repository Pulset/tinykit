import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function TermsContentZh() {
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
              ToothTrail 用户协议（服务条款 / EULA）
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
                本用户协议的官方文本为英文，中文版本仅为方便阅读提供。如英文版本与翻译版本存在任何冲突或不一致之处，以英文版本为准。
              </p>
            </div>

            {/* Welcome */}
            <div className='bg-[#EBF4F9] border-l-4 border-[#2C6F94] p-5 mb-10 rounded-r-lg'>
              <p className='text-sm sm:text-base text-[#1E4F6B] leading-relaxed'>
                欢迎使用由 <strong>TinyKit</strong>（以下简称「我们」）开发与运营的{' '}
                <strong>ToothTrail</strong>（以下简称「本应用」）。请您在下载、安装或使用本应用前仔细阅读本协议的全部内容，特别是加粗提示条款。一旦您下载、安装或使用本应用，即视为您已阅读、理解并同意接受本协议约束；如您不同意，请停止使用并卸载本应用。
              </p>
            </div>

            {/* 一、协议的接受与修订 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                一、协议的接受与修订
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  您下载、安装或使用 ToothTrail，即表示您接受本协议以及我们的{' '}
                  <Link
                    href='/toothtrail/privacy'
                    className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                  >
                    隐私政策
                  </Link>
                  。
                </li>
                <li>
                  我们可能因法律法规变化、Apple App Store
                  规则调整或产品更新修订本协议。修订后的协议将在本页面公布并更新生效日期；您继续使用本应用即视为接受修订后的条款。
                </li>
              </ol>
            </section>

            {/* 二、应用功能说明 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                二、应用功能说明
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                ToothTrail 是一款面向 iPhone 与 iPad（需 iOS 17.0 / iPadOS 17.0
                及以上）的个人 2.5D 牙齿治疗历史记录工具，面向 32
                颗成人恒牙提供以下核心能力：
              </p>
              <ul className='space-y-2 list-disc pl-6 text-gray-700 leading-relaxed'>
                <li>
                  2.5D 交互式牙弓图谱（支持全口、上颌/下颌专注放大）及 9
                  种常见治疗状态的自动叠态展示；
                </li>
                <li>
                  支持精确日期、仅年月、仅年份三种精度的治疗记录录入，可选备注、诊所、费用统计及单条最多
                  5 份照片/PDF 附件；
                </li>
                <li>
                  Time Machine 时间轴回放，以及 FDI（11–48）与美标
                  Universal（#1–#32）编号体系无损互转；
                </li>
                <li>
                  本机离线生成牙医一页纸 PDF 摘要、2.5D 牙历分享卡片及完整本地{' '}
                  <code>.json</code> 备份恢复，支持可选私人 iCloud 同步。
                </li>
              </ul>
            </section>

            {/* 三、非医疗与非诊断免责声明 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                三、医疗与非诊断免责声明{' '}
                <span className='text-base font-normal text-amber-700'>
                  （重要）
                </span>
              </h2>
              <div className='bg-amber-50 border-l-4 border-amber-500 p-5 mb-5 rounded-r-lg'>
                <p className='text-sm sm:text-base text-amber-900 leading-relaxed'>
                  <strong>仅供个人记录使用：</strong>
                  ToothTrail <strong>不是</strong>
                  医疗器械、临床诊断系统、医院电子病历（EHR）或医保报销工具，
                  <strong>不提供任何医疗、口腔诊疗或健康诊断建议</strong>。
                </p>
              </div>
              <ol className='space-y-3 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#141923]'>请咨询执业牙医：</strong>
                  任何口腔症状、诊断或治疗决策均应以执业牙医或专业医疗机构的面诊意见为准，切勿依据本应用记录自行诊断或延误就医。
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    自行核对记录与导出 PDF：
                  </strong>
                  本应用展示的所有牙齿状态、历史日期、费用统计及导出的牙医一页纸
                  PDF 均完全来源于您自行录入的内容。在向医生或第三方提供导出报告前，请务必自行核对准确性与完整性。
                </li>
                <li>
                  <strong className='text-[#141923]'>不替代正式病历：</strong>
                  ToothTrail 不能替代医疗机构出具的正式病历、影像报告或法定医疗档案。
                </li>
              </ol>
            </section>

            {/* 四、免费版、Pro 买断与自动续期年订阅 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                四、免费版、Pro 买断与自动续期订阅规则{' '}
                <span className='text-base font-normal text-amber-700'>
                  （重要）
                </span>
              </h2>

              <h3 className='text-lg font-semibold text-[#141923] mb-2.5'>
                1. 免费版与零数据锁定承诺
              </h3>
              <p className='text-gray-700 mb-5 leading-relaxed'>
                ToothTrail 支持免费下载使用。免费版支持完整 2.5D 交互牙图、FDI /
                美标切换、最多新建 <strong>5 条治疗记录</strong>、添加{' '}
                <strong>1 份照片或 PDF 附件</strong>、Time Machine
                预览、带水印一页纸 PDF 导出、私人 iCloud 同步及完整本地 JSON
                备份恢复。
                <strong>我们绝不锁死您的历史数据：</strong>
                即使不购买 Pro 或取消年订阅，您已录入的所有记录依然永久可自由查看、编辑、删除与导出备份。
              </p>

              <h3 className='text-lg font-semibold text-[#141923] mb-2.5'>
                2. ToothTrail Pro 买断版（一次性购买）
              </h3>
              <ul className='space-y-2 list-disc pl-6 text-gray-700 mb-5 leading-relaxed'>
                <li>
                  <strong>非消耗型一次性购买：</strong>Pro 买断版（
                  <code>com.tinykit.toothtrail.pro.lifetime</code>
                  ）一次付费即可永久解锁无限治疗记录、无限牙片/收据附件、完整
                  Time Machine 回放、无水印高清牙医 PDF、费用统计与 2.5D
                  分享卡片，无任何后续自动扣费。
                </li>
                <li>
                  实际当地货币价格以 Apple App Store 购买确认弹窗显示为准。
                </li>
              </ul>

              <h3 className='text-lg font-semibold text-[#141923] mb-2.5'>
                3. ToothTrail Pro 年订阅（自动续期订阅）
              </h3>
              <ul className='space-y-2.5 list-disc pl-6 text-gray-700 mb-5 leading-relaxed'>
                <li>
                  <strong>自动续费说明：</strong>Pro 年订阅（
                  <code>com.tinykit.toothtrail.pro.annual</code>
                  ）为按年自动续期订阅服务，费用通过您的 Apple 账户扣除。
                </li>
                <li>
                  <strong>7 天免费试用（如符合资格）：</strong>
                  符合条件的新用户可享受 App Store
                  页面标示的免费试用期。若未在试用期结束前至少 24
                  小时取消，试用期满后将自动按年费标准扣款续订。
                </li>
                <li>
                  <strong>取消续订方式：</strong>
                  订阅将在当前周期到期前 24 小时内自动续期。如需取消，请在到期前至少
                  24 小时前往 iOS{' '}
                  <strong>设置 → [您的 Apple 账户] → 订阅</strong>{' '}
                  中关闭自动续订。取消后，当前已付费周期内权益仍保持有效。
                </li>
                <li>
                  <strong>从年订阅升级至买断版的重要提示：</strong>由于 Apple
                  将非消耗型买断项目与自动续期订阅分开管理，购买 Pro
                  买断版不会自动取消已生效的年订阅。如您在年订阅有效期内购买了买断版，请务必前往
                  Apple 订阅设置手动关闭年订阅自动续费，以免再次扣款。
                </li>
              </ul>

              <h3 className='text-lg font-semibold text-[#141923] mb-2.5'>
                4. 恢复购买、扣费与退款
              </h3>
              <p className='text-gray-700 leading-relaxed'>
                换机或重装应用后，可在同一 Apple 账户下点击应用内的「恢复购买」找回
                Pro 权益。全部支付、税费、优惠码及退款申请均由 Apple Inc. 按照{' '}
                <a
                  href='https://www.apple.com/legal/internet-services/itunes/cn/terms.html'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                >
                  Apple 媒体服务条款和条件
                </a>{' '}
                直接处理。TinyKit 无法代为操作退款；如需退款，请访问{' '}
                <a
                  href='https://reportaproblem.apple.com/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                >
                  reportaproblem.apple.com
                </a>
                。
              </p>
            </section>

            {/* 五、本地存储、iCloud 同步与备份责任 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                五、本地存储、iCloud 同步与用户备份责任
              </h2>
              <p className='text-gray-700 mb-3 leading-relaxed'>
                由于 ToothTrail 仅在您的设备本地与个人 iCloud 私有容器保存数据，
                <strong>
                  TinyKit 不持有您的数据副本，无法为您恢复因设备丢失、损坏、卸载或误删造成的记录损失。
                </strong>
              </p>
              <ul className='space-y-2 list-disc pl-6 text-gray-700 leading-relaxed'>
                <li>
                  请定期通过应用内 <strong>导出完整备份（.json）</strong>{' '}
                  自行保存重要牙科档案，并确保个人 iCloud 存储空间充足。
                </li>
                <li>
                  在恢复备份时选择「替换当前所有记录」或点击「重置所有记录」将永久清除现有数据，请操作前确认已做好备份。
                </li>
              </ul>
            </section>

            {/* 六、使用许可与行为规范 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                六、软件许可与使用规范
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                在您遵守本协议及 Apple 媒体服务使用规则的前提下，TinyKit
                授予您一项有限的、非独占的、不可转让的许可，允许您在您拥有或控制的
                Apple iOS / iPadOS 设备上安装并使用 ToothTrail，仅限
                <strong>个人非商业用途</strong>。您不得对本应用及其 2.5D
                视觉资产进行复制、修改、反编译、逆向工程、绕过内购校验或作为多患者商业医疗软件对外提供服务。
              </p>
            </section>

            {/* 七、知识产权 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                七、知识产权
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#141923]'>应用权属：</strong>
                  ToothTrail 的软件代码、2.5D 牙齿美术资产、图标、界面设计、文案及商标归
                  TinyKit 依法享有。
                </li>
                <li>
                  <strong className='text-[#141923]'>用户数据权属：</strong>
                  您在应用内创建的全部牙齿记录、备注、牙片、收据、导出的 PDF
                  与 JSON 备份 100% 归您个人所有，TinyKit 不主张任何权利。
                </li>
              </ol>
            </section>

            {/* 八、隐私保护 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                八、隐私保护
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                ToothTrail 秉持不收集用户数据的隐私原则。有关本地存储、私人
                iCloud 同步、设备权限及 App Store 购买的完整说明，请查阅{' '}
                <Link
                  href='/toothtrail/privacy'
                  className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                >
                  ToothTrail 隐私政策
                </Link>
                。
              </p>
            </section>

            {/* 九、免责声明与责任限制 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                九、免责声明与责任限制
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  在适用法律允许的最大范围内，本应用按「现状（AS
                  IS）」提供，不附带任何明示或默示担保。
                </li>
                <li>
                  对于因使用或无法使用本应用、用户自行录入误差、设备故障或
                  iCloud 同步异常导致的间接损失、数据损失或医疗相关后果，在法律允许范围内
                  TinyKit 的累计赔偿责任不超过您就 ToothTrail Pro
                  实际支付的费用。本条款不限制法律强制规定不可豁免的消费者法定权利。
                </li>
              </ol>
            </section>

            {/* 十、Apple App Store 专项条款 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                十、Apple App Store 专项条款
              </h2>
              <ul className='space-y-2.5 list-disc pl-6 text-gray-700 leading-relaxed'>
                <li>
                  本协议仅在您与 TinyKit 之间订立，<strong>与 Apple Inc. 无关</strong>
                  。TinyKit（而非 Apple）对本应用及其内容承担全部责任。
                </li>
                <li>Apple 不负有任何针对本应用的维护或技术支持义务。</li>
                <li>
                  若本应用不符合任何适用担保，您可通知 Apple，由 Apple
                  按其政策退还购买价款；在法律允许的最大范围内，Apple 不承担其他担保责任。
                </li>
                <li>
                  Apple 及其子公司为本协议的第三方受益人，您接受本协议即视为授予
                  Apple 作为第三方受益人向您强制执行本协议的权利。
                </li>
              </ul>
            </section>

            {/* 十一、支持、适用法律与联系我们 */}
            <section className='mb-10'>
              <h2 className='text-xl sm:text-2xl font-bold text-[#141923] mb-5 border-b-2 border-[#2C6F94] pb-2.5'>
                十一、技术支持、适用法律与联系我们
              </h2>
              <ol className='space-y-3 list-decimal pl-6 text-gray-700 mb-5 leading-relaxed'>
                <li>
                  我们通过{' '}
                  <a
                    href='mailto:support@tinykit.app'
                    className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                  >
                    support@tinykit.app
                  </a>{' '}
                  提供合理的应用技术支持（不含牙科或医疗咨询）。
                </li>
                <li>
                  本协议适用运营方所在地法律（不适用冲突法规则）；若您所在地强制性消费者保护法律赋予您更高保护，则以该强制性法律为准。争议优先友好协商解决，协商不成提交运营方所在地有管辖权的法院处理。
                </li>
              </ol>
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
                  <strong className='text-[#141923]'>运营方：</strong>
                  <span className='ml-1'>TinyKit</span>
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
                感谢您选择 ToothTrail。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

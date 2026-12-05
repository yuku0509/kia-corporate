import type { Metadata } from 'next'
import Link from 'next/link'
import { Footer } from '../components/Footer'
import { FadeUp, Lines, Roll, SectionHead } from '../components/ui'

export const metadata: Metadata = {
  title: 'プライバシーポリシー | KIA株式会社',
  description: '株式会社KIAの個人情報の取り扱いについて',
}

// 条文のかたまり：段落・小見出し・箇条書き・項目と値の表
type Block =
  | { p: string }
  | { h: string }
  | { ul: string[] }
  | { dl: { term: string; value: string; href?: string }[] }

const ARTICLES: { title: string; blocks: Block[] }[] = [
  {
    title: '収集する利用者登録情報及び収集方法',
    blocks: [
      {
        p: '「利用者情報」とは、ユーザーの識別に係る情報、通信サービス上の行動履歴、その他ユーザーのスマートフォン及びPC等の端末においてユーザー又はユーザーの端末に関連して生成又は蓄積された情報であって、本ポリシーに基づき当社が収集するものを意味するものとします。 本サービスにおいて当社が収集する利用者情報は、その収集方法に応じて、以下のようなものとなります。',
      },
      { h: '(1) ユーザーからご提供いただく情報' },
      { p: 'ユーザーから本サービスのためにご提供いただく情報は以下のとおりです。' },
      {
        ul: [
          '氏名',
          'メールアドレス',
          '生年月日',
          '電話番号',
          '性別',
          '住所',
          '職業・勤務先情報',
          '職業・勤務先情報（キャリアコンサルタント等のサービス利用時）',
          'その他当社が定める入力フォームにユーザーが入力する情報',
        ],
      },
      { h: '(2) ユーザーが本サービスを利用するにあたって、当社が収集する情報' },
      {
        p: '当社は、サイトの分析と改善のために、本サービスへのアクセス状況やそのご利用方法に関する情報（以下の情報を含みます。）を収集することがあります。',
      },
      { ul: ['端末情報', 'ログ情報', 'Cookie及び匿名ID', '位置情報', 'ユーザーの購入金額、履歴、サービス利用状況'] },
    ],
  },
  {
    title: '利用目的',
    blocks: [
      { p: '2-1 利用者情報は、2-2及び2-3の目的で利用するものとします。' },
      { p: '2-2 本サービスの提供にかかわる利用者情報の具体的な利用目的は以下のとおりです。' },
      {
        ul: [
          '本サービスに関する登録の受付、本人確認、利用料金の計算等本サービスの提供、維持、保護及び改善のため',
          '当社がユーザーに提供する（今後新たに提供するものを含みます。）サービスの提供、管理、維持及び改善のため',
          '本サービスに関するご案内、お問い合わせ等への対応のため',
          '本サービスに関する当社の規約、ポリシー等（以下、「規約等」といいます。）に違反する行為に対する対応のため',
          '本サービスに関する規約等の変更などを通知するため',
          '上記の利用目的に付随する利用目的のため',
        ],
      },
      { p: '2-3 上記2-2以外の利用目的は以下のとおりです。' },
      { h: '(1) 本サービスに関連して、個人を識別できない形式に加工した統計データを作成するため' },
      { ul: ['端末情報、ログ情報、Cookie及び匿名ID、位置情報'] },
      { h: '(2) 当社又は第三者の広告の配信または表示のため' },
      { ul: ['端末情報、ログ情報、Cookie及び匿名ID、位置情報'] },
      { h: '(3) その他マーケティングに利用するため' },
      { ul: ['氏名、メールアドレス、生年月日、電話番号、性別', 'その他当社が定める入力フォームにユーザーが入力する情報'] },
    ],
  },
  {
    title: '通知・公表又は同意取得の方法、利用中止要請の方法',
    blocks: [
      {
        p: 'ユーザーは、本サービスの所定の手続きを行うことにより、利用者情報の全部又は一部についてその利用の停止を求めることができ、この場合、当社は速やかに、当社の定めるところに従い、その利用を停止します。 なお利用者情報の項目によっては、その収集又は利用が本サービスの前提となるため、当社指定の方法により本サービスを退会した場合に限り、当社はその収集を停止します。',
      },
    ],
  },
  {
    title: '第三者提供',
    blocks: [
      {
        p: '当社は、利用者情報のうち、個人情報については、個人情報保護法その他の法令に基づき開示が認められる場合を除くほか、あらかじめユーザーの同意を得ないで第三者に提供しません。但し、次に掲げる場合はこの限りではありません。',
      },
      {
        ul: [
          '(1) 当社が利用目的の達成に必要な範囲内において個人情報の取扱いの全部又は一部を委託する場合',
          '(2) 合併その他の事由による事業の承継に伴って個人情報が提供される場合',
          '(3) 国の機関若しくは地方公共団体又はその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合であって、ユーザーの同意を得る事によって当該事務の遂行に支障を及ぼすおそれがある場合',
          '(4) その他、個人情報保護法その他の法令で認められる場合',
        ],
      },
    ],
  },
  {
    title: '個人情報の開示',
    blocks: [
      {
        p: '5-1 当社は、ユーザーから個人情報保護法の定めに基づき個人情報の開示を求められたときは、ユーザーご本人からのご請求であることを確認の上で、ユーザーに対し、遅延無く開示を行います（当該個人情報が存在しないときにはその旨を通知いたします。）。但し、個人情報保護法その他の法令により、当社が開示の義務を負わない場合は、この限りではありません。',
      },
      { p: '5-2 なお、個人情報の開示につきましては、手数料（1件あたり1,000円（税別））を頂戴しておりますので、あらかじめご了承ください。' },
    ],
  },
  {
    title: '個人情報の訂正及び利用停止等',
    blocks: [
      {
        p: '6-1 当社は、ユーザーから、(i)個人情報が真実でないという理由によって個人情報保護法の定めに基づきその内容の訂正を求められた場合、及び(ii)あらかじめ公表された利用目的の範囲を超えて取り扱われているという理由または偽りその他不正の手段により収集されたものであるという理由により、個人情報保護法の定めに基づきその利用の停止を求められた場合には、ユーザーご本人からのご請求であることを確認の上で遅延無く必要な調査を行い、その結果に基づき、個人情報の内容の訂正または利用停止を行い、その旨をユーザーに通知します。なお、合理的な理由について訂正または利用停止を行わない旨の決定をしたときは、ユーザーに対しその旨を通知いたします。',
      },
      {
        p: '6-2 当社はユーザーから、ユーザーの個人情報について消去を求められた場合、当社が当該請求に応じる必要があると判断した場合は、ユーザーご本人からのご請求であることを確認の上で、個人情報の消去を行い、その旨をユーザーに通知します。',
      },
      { p: '6-3 個人情報保護法その他の法令により、当社が訂正等又は利用停止等の義務を負わない場合は、上記6-2の規定は適用されません。' },
    ],
  },
  {
    title: 'お問い合わせ窓口',
    blocks: [
      { p: 'ご意見、ご質問、苦情のお申出その他利用者情報の取扱いに関するお問い合わせは、下記の窓口までお願いいたします。' },
      {
        dl: [
          { term: '会社名', value: '株式会社KIA' },
          { term: '住所', value: '〒104-0061 東京都中央区銀座1-12-4 N&EBLD. 7階' },
          { term: '電話番号', value: '090-6074-4482', href: 'tel:09060744482' },
          { term: 'メールアドレス', value: 'tngcj4tm@gmail.com', href: 'mailto:tngcj4tm@gmail.com' },
        ],
      },
    ],
  },
  {
    title: 'プライバシーポリシーの変更手続',
    blocks: [
      {
        p: '8-1 当社は、利用者情報の取扱いに関する運用状況を適宜見直し、継続的な改善に努めるものとし、必要に応じて、本ポリシーを変更する事があります。',
      },
      { p: '8-2 変更後の本ポリシーは、当社のホームページ（https://www.kick-in-answer.com/）に掲載いたします。' },
      {
        p: '8-3 重要な変更にあたってはお客様に対してわかりやすい方法にて改定内容を告知する場合がありますが、変更後に本サービスを使用された場合は、変更後の本ポリシーに同意いただいたものとみなします。',
      },
    ],
  },
]

const body = 'mincho text-[15px] md:text-base leading-[2.1] opacity-80'

function ArticleBlock({ block }: { block: Block }) {
  if ('h' in block) return <h3 className="mincho text-base md:text-lg tracking-[0.03em] mt-8 mb-3">{block.h}</h3>
  if ('ul' in block)
    return (
      <ul className="mt-3 flex flex-col gap-2">
        {block.ul.map((item) => (
          <li key={item} className={`${body} leading-[1.9] flex gap-3`}>
            <span aria-hidden className="opacity-50">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )
  if ('dl' in block)
    return (
      <dl className="mt-6 border-b border-paper/15">
        {block.dl.map((row) => (
          <div key={row.term} className="grid grid-cols-12 gap-4 py-4 border-t border-paper/15">
            <dt className="mincho col-span-12 md:col-span-3 text-sm opacity-60">{row.term}</dt>
            <dd className="mincho col-span-12 md:col-span-9 text-base md:text-lg break-all">
              {row.href ? (
                <a href={row.href} className="border-b border-paper/40 hover:border-paper transition-colors duration-500">
                  {row.value}
                </a>
              ) : (
                row.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    )
  return <p className={`${body} mt-4 first:mt-0`}>{block.p}</p>
}

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* このページ用の簡易ヘッダー */}
      <header className="label fixed top-0 inset-x-0 z-50 flex justify-between px-4 md:px-8 pt-5 text-paper mix-blend-difference">
        <Link href="/" className="roll-host">
          <Roll>KIA®</Roll>
        </Link>
        <Link href="/" className="roll-host">
          <Roll>← Back to top</Roll>
        </Link>
      </header>

      <main className="px-4 md:px-8 pt-32 md:pt-40 pb-24 md:pb-32">
        <SectionHead index="—" en="Privacy Policy" ja="プライバシーポリシー" />

        <div className="grid grid-cols-12 gap-4 mb-20 md:mb-28">
          <Lines
            className="display col-span-12 md:col-span-8 text-[clamp(3rem,8vw,8rem)]"
            lines={['Privacy', <span key="i" className="italic">policy</span>]}
          />
          <FadeUp className="col-span-12 md:col-span-4 self-end mt-8 md:mt-0">
            <p className="mincho text-[15px] leading-[2.1] opacity-80">
              株式会社KIA（以下、「当社」といいます。）は、当社が提供する、小売事業、営業支援業、キャリアコンサルタント業、コンサル・マネジメント業、イベント業、美容業およびそれらに関連するサービス（以下、総称して「本サービス」といいます。）における、ユーザーの個人情報を含む利用者情報の取扱いについて、以下のとおりプライバシーポリシー（以下変更後のものを含め、「本ポリシー」といいます。）を定めます。
              本サービスを利用するユーザーは本ポリシーに同意するものとします。
            </p>
          </FadeUp>
        </div>

        <div className="max-w-4xl mx-auto border-b border-paper/15">
          {ARTICLES.map((a, i) => (
            <FadeUp key={a.title} className="grid grid-cols-12 gap-4 py-10 border-t border-paper/15">
              <span className="label col-span-12 md:col-span-1 tabular-nums opacity-60">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="col-span-12 md:col-span-11">
                <h2 className="mincho text-xl md:text-2xl tracking-[0.04em] mb-5">{a.title}</h2>
                {a.blocks.map((block, k) => (
                  <ArticleBlock key={k} block={block} />
                ))}
              </div>
            </FadeUp>
          ))}
        </div>
      </main>

      <Footer />
    </>
  )
}

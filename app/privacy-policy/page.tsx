import type { Metadata } from 'next'
import Link from 'next/link'
import { Footer } from '../components/Footer'
import { FadeUp, Lines, Roll, SectionHead } from '../components/ui'

export const metadata: Metadata = {
  title: 'プライバシーポリシー | KIA株式会社',
  description: '株式会社KIAの個人情報の取り扱いについて',
}

const ESTABLISHED = '2026年12月5日'

// 各条項。本文は段落の配列、箇条書きは items に入れる
const ARTICLES: { title: string; body?: string[]; items?: string[] }[] = [
  {
    title: '個人情報の定義',
    body: [
      '本ポリシーにおいて「個人情報」とは、個人情報の保護に関する法律に定める個人情報を指し、生存する個人に関する情報であって、氏名、メールアドレス、電話番号その他の記述等により特定の個人を識別できるものをいいます。',
    ],
  },
  {
    title: '個人情報の取得',
    body: [
      '当社は、お問い合わせフォームへのご入力、メール・電話でのご連絡、各事業におけるお取引などを通じて、適法かつ公正な手段により個人情報を取得します。',
    ],
  },
  {
    title: '利用目的',
    body: ['当社は、取得した個人情報を以下の目的の範囲内で利用します。'],
    items: [
      'お問い合わせ・ご相談への回答およびご連絡のため',
      '不動産営業代行業、人材広告代理業、キッチンカー事業、美容室など当社事業に関するサービスの提供のため',
      'イベント・キャンペーン等のご案内のため',
      'サービスの改善および新たなサービスの検討のため',
      '取材・メディア掲載等のご依頼への対応のため',
      'その他、上記の利用目的に付随する目的のため',
    ],
  },
  {
    title: '第三者への提供',
    body: ['当社は、次の場合を除き、ご本人の同意を得ることなく個人情報を第三者に提供しません。'],
    items: [
      '法令に基づく場合',
      '人の生命、身体または財産の保護のために必要があり、ご本人の同意を得ることが困難な場合',
      '公衆衛生の向上または児童の健全な育成の推進のために特に必要があり、ご本人の同意を得ることが困難な場合',
      '国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに協力する必要がある場合',
    ],
  },
  {
    title: '業務の委託',
    body: [
      '当社は、利用目的の達成に必要な範囲で、個人情報の取り扱いの全部または一部を外部に委託することがあります。この場合、委託先を適切に選定し、必要かつ適切な監督を行います。',
    ],
  },
  {
    title: '安全管理措置',
    body: [
      '当社は、個人情報の漏えい、滅失または毀損の防止その他の安全管理のために、必要かつ適切な組織的・人的・物理的・技術的な措置を講じます。',
    ],
  },
  {
    title: '開示・訂正・利用停止等のご請求',
    body: [
      'ご本人から個人情報の開示、訂正、追加、削除、利用停止または第三者提供の停止のご請求があった場合は、ご本人であることを確認したうえで、法令に従い遅滞なく対応します。ご請求は下記のお問い合わせ窓口までご連絡ください。',
    ],
  },
  {
    title: 'Cookie等の利用',
    body: [
      '当社ウェブサイトでは、利便性の向上や利用状況の把握のため、Cookieおよび類似の技術を利用する場合があります。Cookieはブラウザの設定により無効にすることができますが、その場合は一部の機能がご利用いただけないことがあります。',
    ],
  },
  {
    title: '外部サイトへのリンク',
    body: [
      '当社ウェブサイトには、プレスリリース配信サービスや当社運営の美容室サイトなど、外部サイトへのリンクが含まれます。リンク先における個人情報の取り扱いについては、各サイトの方針をご確認ください。',
    ],
  },
  {
    title: '本ポリシーの改定',
    body: [
      '当社は、法令の改正や事業内容の変更等に応じて、本ポリシーを改定することがあります。改定後の内容は、本ページに掲載した時点から効力を生じるものとします。',
    ],
  },
]

const CONTACT = [
  { label: 'Company', ja: '会社名', value: '株式会社KIA' },
  { label: 'CEO', ja: '代表取締役', value: '谷口純也' },
  { label: 'Address', ja: '所在地', value: '東京都品川区' },
] as const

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
            <p className="mincho text-base leading-[2.1] opacity-80">
              株式会社KIA（以下「当社」）は、お客様からお預かりする個人情報の重要性を認識し、以下のとおりプライバシーポリシー（以下「本ポリシー」）を定め、適切な取り扱いと保護に努めます。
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
                {a.body?.map((p) => (
                  <p key={p} className="mincho text-[15px] md:text-base leading-[2.1] opacity-80">
                    {p}
                  </p>
                ))}
                {a.items && (
                  <ul className="mt-4 flex flex-col gap-2">
                    {a.items.map((item) => (
                      <li key={item} className="mincho text-[15px] md:text-base leading-[1.9] opacity-80 flex gap-3">
                        <span aria-hidden className="opacity-50">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </FadeUp>
          ))}

          {/* お問い合わせ窓口 */}
          <FadeUp className="grid grid-cols-12 gap-4 py-10 border-t border-paper/15">
            <span className="label col-span-12 md:col-span-1 tabular-nums opacity-60">
              {String(ARTICLES.length + 1).padStart(2, '0')}
            </span>
            <div className="col-span-12 md:col-span-11">
              <h2 className="mincho text-xl md:text-2xl tracking-[0.04em] mb-5">お問い合わせ窓口</h2>
              <p className="mincho text-[15px] md:text-base leading-[2.1] opacity-80 mb-6">
                本ポリシーおよび個人情報の取り扱いに関するお問い合わせは、下記までご連絡ください。
              </p>
              <dl className="border-b border-paper/15 mb-8">
                {CONTACT.map((c) => (
                  <div key={c.label} className="grid grid-cols-12 gap-4 py-4 border-t border-paper/15">
                    <dt className="label col-span-4 md:col-span-3">
                      {c.label}:
                      <span className="block opacity-50 mincho normal-case tracking-normal mt-1">{c.ja}</span>
                    </dt>
                    <dd className="mincho col-span-8 md:col-span-9 text-lg">{c.value}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href="/#contact"
                className="roll-host self-start inline-flex items-center gap-4 bg-paper text-ink rounded-full px-8 py-4 label hover:scale-[1.03] transition-transform duration-500"
              >
                <Roll>Contact — お問い合わせフォーム</Roll>
                <span aria-hidden>→</span>
              </Link>
            </div>
          </FadeUp>

          <p className="label text-right opacity-60 py-6 border-t border-paper/15">
            制定日：{ESTABLISHED}
          </p>
        </div>
      </main>

      <Footer />
    </>
  )
}

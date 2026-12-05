'use client'

import Link from 'next/link'
import { FadeUp, Lines, Roll, SectionHead } from './ui'

const COMPANY_INFO = [
  { label: 'Company', ja: '会社名', value: '株式会社KIA' },
  { label: 'CEO', ja: '代表取締役', value: '谷口純也（Junya Taniguchi）' },
  { label: 'Address', ja: '所在地', value: '品川区, 東京都, 日本' },
  { label: 'Founded', ja: '設立', value: '——' },
  { label: 'Business', ja: '事業内容', value: '不動産営業代行業 / 人材広告代理業 / キッチンカー事業 / 美容室' },
] as const

export function CompanySection() {
  return (
    <section id="company" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="06" en="Company" ja="会社概要" />

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-5 mb-16 md:mb-0">
          <Lines className="display text-[clamp(3.5rem,8vw,8rem)] mb-10" lines={['About', <span key="i" className="italic text-gradient pr-[0.08em]">KIA</span>]} />
          <FadeUp>
            <p className="mincho text-base leading-[2.1] opacity-70 max-w-sm mb-10">
              「現状維持」の安定を捨て、29歳で起業。不動産・人材広告・キッチンカー・美容室など多岐にわたる事業を通じ、本気で熱狂できる「大人の青春」を創出しています。
            </p>
            <Link href="/about-ceo" className="roll-host label inline-flex items-center gap-3 rounded-full bg-cobalt text-white px-5 py-2.5 hover:bg-tangerine transition-colors duration-500">
              <Roll>About CEO</Roll>
              <span>→</span>
            </Link>
          </FadeUp>
        </div>

        <dl className="col-span-12 md:col-start-7 md:col-span-6 border-b border-ink/15">
          {COMPANY_INFO.map((item) => (
            <FadeUp key={item.label} className="grid grid-cols-12 gap-4 py-5 border-t border-ink/15">
              <dt className="label col-span-4 md:col-span-3 text-cobalt">
                {item.label}:
                <span className="block opacity-50 mincho normal-case tracking-normal mt-1">{item.ja}</span>
              </dt>
              <dd className="mincho col-span-8 md:col-span-9 text-lg">{item.value}</dd>
            </FadeUp>
          ))}
        </dl>
      </div>
    </section>
  )
}

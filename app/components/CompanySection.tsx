'use client'

import { FadeUp, SectionHead } from './ui'

const COMPANY_INFO = [
  { label: 'Company', ja: '会社名', value: '株式会社KIA' },
  { label: 'CEO', ja: '代表取締役', value: '谷口純也（Junya Taniguchi）' },
  { label: 'Address', ja: '所在地', value: '品川区, 東京都, 日本' },
  { label: 'Founded', ja: '設立', value: '2023年12月' },
  { label: 'Business', ja: '事業内容', value: '不動産営業代行業 / 人材広告代理業 / キッチンカー事業 / 美容室' },
] as const

export function CompanySection() {
  return (
    <section id="company" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="03" en="Company" ja="会社概要" />

      {/* 会社概要の表だけを中央に置く */}
      <dl className="max-w-3xl mx-auto border-b border-paper/15">
        {COMPANY_INFO.map((item) => (
          <FadeUp key={item.label} className="grid grid-cols-12 gap-4 py-5 border-t border-paper/15">
            <dt className="label col-span-4 md:col-span-3">
              {item.label}:
              <span className="block opacity-50 mincho normal-case tracking-normal mt-1">{item.ja}</span>
            </dt>
            <dd className="mincho col-span-8 md:col-span-9 text-lg">{item.value}</dd>
          </FadeUp>
        ))}
      </dl>
    </section>
  )
}

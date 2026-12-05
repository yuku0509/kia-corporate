'use client'

import { FadeUp, Lines, SectionHead } from './ui'

// 仮のお知らせ。実際の記事ができたら差し替える
const NEWS = [
  { date: '2026.12.01', category: 'Company', title: 'コーポレートサイトをリニューアルしました' },
  { date: '2026.11.15', category: 'Business', title: 'キッチンカー事業の出店エリアを拡大しました' },
  { date: '2026.10.20', category: 'Recruit', title: '事業開発マネージャーの募集を開始しました' },
  { date: '2026.09.05', category: 'Business', title: '美容室事業の新店舗をオープンしました' },
] as const

export function NewsSection() {
  return (
    <section id="news" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="06" en="News" ja="最新情報" />

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-5 mb-16 md:mb-0">
          <Lines className="display text-[clamp(3.5rem,8vw,8rem)]" lines={['Latest', <span key="i" className="italic">news</span>]} />
        </div>

        <div className="col-span-12 md:col-start-7 md:col-span-6 border-b border-paper/15">
          {NEWS.map((n) => (
            <FadeUp key={n.date + n.title} className="group grid grid-cols-12 gap-4 items-baseline py-6 border-t border-paper/15">
              <time className="label col-span-4 md:col-span-3 tabular-nums" dateTime={n.date.replaceAll('.', '-')}>
                {n.date}
                <span className="block opacity-50 mt-1">({n.category})</span>
              </time>
              <p className="mincho col-span-8 md:col-span-9 text-lg leading-[1.8] transition-transform duration-500 group-hover:translate-x-2">
                {n.title}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

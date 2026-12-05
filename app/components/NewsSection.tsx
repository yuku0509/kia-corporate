'use client'

import { FadeUp, Lines, SectionHead } from './ui'

// PR TIMES で配信したプレスリリース（新しい順）
const NEWS = [
  {
    date: '2026.11.11',
    category: 'Press Release',
    title:
      '【コラボしたい酒造・酒屋さんを募集中！】渋谷の夜、500人が熱狂するエンタメ交流ナイト｜豪華芸人による生ステージを楽しめる一夜｜次回11月22日(日)開催',
    href: 'https://prtimes.jp/main/html/rd/p/000000002.000190912.html',
  },
  {
    date: '2026.10.14',
    category: 'Press Release',
    title:
      '【第一回酒フェス開催報告】次回10月25日(日)開催決定｜渋谷の夜、500人が熱狂するエンタメ交流ナイト｜豪華芸人による生ステージを楽しめる一夜｜コラボしたい酒造・酒屋さんを募集中！',
    href: 'https://prtimes.jp/main/html/rd/p/000000001.000190912.html',
  },
] as const

export function NewsSection() {
  return (
    <section id="news" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="05" en="News" ja="最新情報" />

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-5 mb-16 md:mb-0">
          <Lines className="display text-[clamp(3.5rem,8vw,8rem)]" lines={['Latest', <span key="i" className="italic">news</span>]} />
        </div>

        <div className="col-span-12 md:col-start-7 md:col-span-6 border-b border-paper/15">
          {NEWS.map((n) => (
            <FadeUp key={n.href} className="border-t border-paper/15">
              {/* 記事本文は PR TIMES で読む */}
              <a
                href={n.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-12 gap-4 items-baseline py-6"
              >
                <time className="label col-span-4 md:col-span-3 tabular-nums" dateTime={n.date.replaceAll('.', '-')}>
                  {n.date}
                  <span className="block opacity-50 mt-1">{n.category}</span>
                </time>
                <p className="mincho col-span-7 md:col-span-8 text-base md:text-lg leading-[1.8] transition-[transform,opacity] duration-500 opacity-85 group-hover:opacity-100 group-hover:translate-x-2">
                  {n.title}
                </p>
                <span
                  aria-hidden
                  className="label col-span-1 text-right transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  ↗
                </span>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

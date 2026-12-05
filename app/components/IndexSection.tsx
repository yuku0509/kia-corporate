'use client'

import { useState } from 'react'
import { useScrollTo } from './LenisProvider'
import { CATEGORIES } from './sections'
import { FadeUp, Roll, SectionHead } from './ui'

// カテゴリ一覧。ホバーした行をハイライトし、項目クリックで各セクションへ
export function IndexSection() {
  const scrollTo = useScrollTo()
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="index" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="00" en="Index" ja="目次" />

      <div onMouseLeave={() => setActive(null)} className="border-b border-ink/15">
        {CATEGORIES.map((c, i) => {
          const dim = active !== null && active !== i
          return (
            <FadeUp key={c.key} delay={i * 0.08}>
              <div
                onMouseEnter={() => setActive(i)}
                className={`grid grid-cols-12 gap-4 items-center border-t border-ink/15 py-6 md:py-8 transition-opacity duration-500 ${dim ? 'opacity-25' : ''}`}
              >
                <span className="label col-span-2 md:col-span-1 text-tangerine">({c.key})</span>

                <button
                  onClick={() => scrollTo(c.items[0].id)}
                  className="col-span-10 md:col-span-6 text-left flex items-baseline gap-4"
                >
                  <span
                    className={`display text-[clamp(3.5rem,10vw,10rem)] transition-[transform,font-style,color] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] ${active === i ? 'italic translate-x-[0.15em] text-cobalt' : ''}`}
                  >
                    {c.en}
                  </span>
                  <span className="mincho text-base opacity-60">{c.ja}</span>
                </button>

                <ul className="col-span-12 md:col-span-5 flex flex-col">
                  {c.items.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => scrollTo(item.id)}
                        className="roll-host label w-full grid grid-cols-[3rem_1fr_auto] items-center gap-3 py-3 border-t border-ink/15 first:border-t-0 md:first:border-t text-left hover:pl-2 hover:text-cobalt transition-[padding,color] duration-500"
                      >
                        <span className="opacity-60">({item.index})</span>
                        <span className="flex items-baseline gap-3">
                          <Roll>{item.en}</Roll>
                          <span className="mincho normal-case tracking-normal opacity-60">{item.ja}</span>
                        </span>
                        <span className="text-tangerine">→</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}

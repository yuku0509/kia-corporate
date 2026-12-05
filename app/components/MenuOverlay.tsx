'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useLenis, useScrollTo } from './LenisProvider'
import { CATEGORIES } from './sections'
import { Roll } from './ui'

// 全画面メニュー。カテゴリごとに列でまとめ、項目を選ぶと閉じてから該当セクションへ
export function MenuOverlay({ current }: { current: string | null }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const lenis = useLenis()
  const scrollTo = useScrollTo()

  useEffect(() => {
    const ctx = gsap.context(() => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .set(rootRef.current, { visibility: 'visible' })
        .fromTo(
          rootRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.inOut' }
        )
        .from('[data-menu-line]', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.04 }, 0.45)
        .from('[data-menu-fade]', { opacity: 0, duration: 0.6 }, 0.7)
    }, rootRef)

    const onOpen = () => setOpen(true)
    window.addEventListener('kia:menu-open', onOpen)
    return () => {
      window.removeEventListener('kia:menu-open', onOpen)
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    const tl = tlRef.current
    if (!tl) return
    if (open) {
      lenis?.stop()
      tl.timeScale(1).play()
    } else {
      lenis?.start()
      tl.timeScale(1.6).reverse()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis])

  const go = (id: string) => {
    setOpen(false)
    // 幕が閉じ始めてからスクロール
    setTimeout(() => scrollTo(id), 350)
  }

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal
      aria-hidden={!open}
      className="fixed inset-0 z-[70] bg-cobalt text-white flex flex-col px-4 md:px-8 pt-5 pb-6 overflow-y-auto"
      style={{ visibility: 'hidden', clipPath: 'inset(0% 0% 100% 0%)' }}
    >
      <div data-menu-fade className="label flex justify-between">
        <span>KIA® — Index</span>
        <button onClick={() => setOpen(false)} className="roll-host">
          <Roll>Close ✕</Roll>
        </button>
      </div>

      <nav className="grid grid-cols-1 md:grid-cols-4 gap-x-4 gap-y-12 mt-auto pt-16">
        {CATEGORIES.map((c) => (
          <div key={c.key} className="border-t border-white/25 pt-3">
            <div className="label flex justify-between mb-6 md:mb-10">
              <span>({c.key})</span>
              <span className="mincho normal-case tracking-normal opacity-60">{c.ja}</span>
            </div>
            <span className="block overflow-hidden mb-6">
              <span data-menu-line className="block display italic text-tangerine text-[clamp(3rem,6vw,6.5rem)]">
                {c.en}
              </span>
            </span>
            <ul>
              {c.items.map((item) => {
                const isCurrent = current === item.id
                return (
                  <li key={item.id} className="overflow-hidden">
                    <button
                      data-menu-line
                      onClick={() => go(item.id)}
                      className="roll-host w-full flex items-baseline gap-3 py-2 text-left group"
                    >
                      <span className="label opacity-50 w-8">{item.index}</span>
                      <span className="display text-3xl md:text-4xl">
                        <Roll>{item.en}</Roll>
                      </span>
                      <span className="mincho text-sm opacity-50 ml-auto">{item.ja}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-tangerine self-center transition-opacity ${isCurrent ? 'opacity-100' : 'opacity-0'}`}
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div data-menu-fade className="label flex justify-between mt-16 opacity-60">
        <span>Kick In Answer</span>
        <span>Esc to close</span>
      </div>
    </div>
  )
}

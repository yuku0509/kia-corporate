'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLenis, useScrollTo } from './LenisProvider'
import { CATEGORIES } from './sections'
import { Roll } from './ui'

// ヘッダーのカテゴリを選ぶと降りてくるパネル。そのカテゴリのセクションを大きく並べ、選ぶとそこへスクロール
export function CategoryPanel({
  categoryKey,
  open,
  current,
  onClose,
}: {
  categoryKey: string
  open: boolean
  current: string | null
  onClose: () => void
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const lenis = useLenis()
  const scrollTo = useScrollTo()
  const category = CATEGORIES.find((c) => c.key === categoryKey) ?? CATEGORIES[0]

  // 開閉：幕が上から降り、背景が暗くなる
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (open) {
        gsap
          .timeline()
          .set(rootRef.current, { visibility: 'visible' })
          .to('[data-panel-backdrop]', { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0)
          .to(panelRef.current, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' }, 0)
      } else {
        gsap
          .timeline()
          .to(panelRef.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'expo.inOut' }, 0)
          .to('[data-panel-backdrop]', { opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.1)
          .set(rootRef.current, { visibility: 'hidden' })
      }
    }, rootRef)
    return () => ctx.kill()
  }, [open])

  // 開くたび・カテゴリを切り替えるたびに項目を下からせり上げる
  useEffect(() => {
    if (!open) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-panel-line]',
        { yPercent: 110 },
        { yPercent: 0, duration: 1, ease: 'expo.out', stagger: 0.06, delay: 0.25 }
      )
    }, rootRef)
    return () => ctx.revert()
  }, [open, categoryKey])

  // Esc・スクロールで閉じる
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    lenis?.on('scroll', onClose)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.off('scroll', onClose)
    }
  }, [open, lenis, onClose])

  const go = (id: string) => {
    onClose()
    // 幕が閉じ始めてからスクロール
    setTimeout(() => scrollTo(id), 300)
  }

  return (
    <div ref={rootRef} className="fixed inset-0 z-40" style={{ visibility: 'hidden' }} aria-hidden={!open}>
      <div data-panel-backdrop onClick={onClose} className="absolute inset-0 bg-ink/50" style={{ opacity: 0 }} />

      <div
        ref={panelRef}
        role="dialog"
        aria-label={`${category.en} — ${category.ja}`}
        className="relative bg-ink text-paper px-4 md:px-8 pt-24 pb-10 border-b border-paper/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
        style={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      >
        <div className="label grid grid-cols-12 gap-4 border-t border-paper/25 pt-3 mb-8 md:mb-12">
          <span className="col-span-2">({category.key})</span>
          <span className="col-span-5 md:col-span-4">{category.en}</span>
          <span className="col-span-5 md:col-span-4 mincho normal-case tracking-normal opacity-60">{category.ja}</span>
          <button onClick={onClose} className="roll-host hidden md:block col-span-2 text-right">
            <Roll>Close ✕</Roll>
          </button>
        </div>

        <ul className="border-b border-paper/25">
          {category.items.map((item) => (
            <li key={item.id} className="border-t border-paper/25 overflow-hidden">
              <button
                data-panel-line
                onClick={() => go(item.id)}
                className="group w-full grid grid-cols-12 gap-4 items-baseline py-5 md:py-6 text-left"
              >
                <span className="label col-span-2">({item.index})</span>
                <span className="display col-span-10 md:col-span-6 text-[clamp(2.75rem,6vw,6rem)] transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:translate-x-[0.15em] group-hover:italic">
                  {item.en}
                </span>
                <span className="mincho hidden md:block col-span-3 opacity-60">{item.ja}</span>
                <span className="label hidden md:flex col-span-1 justify-end items-center gap-3">
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-paper transition-opacity ${current === item.id ? 'opacity-100' : 'opacity-0'}`}
                  />
                  <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

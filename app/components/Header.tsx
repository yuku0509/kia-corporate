'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CategoryPanel } from './CategoryPanel'
import { useScrollTo } from './LenisProvider'
import { ALL_SECTIONS, CATEGORIES, openMenu } from './sections'
import { Roll } from './ui'

function useTokyoClock() {
  const [time, setTime] = useState('--:--:--')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tokyo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
    const update = () => setTime(fmt.format(new Date()))
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export function Header({ current }: { current: string | null }) {
  const headerRef = useRef<HTMLElement>(null)
  const scrollTo = useScrollTo()
  const time = useTokyoClock()
  const section = ALL_SECTIONS.find((s) => s.id === current)
  const currentCategory = section?.category.key
  const statusRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  // カテゴリのドロップダウン。閉じる演出の間も中身を残すため、開閉とカテゴリを分けて持つ
  const [panel, setPanel] = useState({ key: CATEGORIES[0].key, open: false })
  const togglePanel = (key: string) => setPanel((p) => ({ key, open: !(p.open && p.key === key) }))
  const closePanel = useCallback(() => setPanel((p) => (p.open ? { ...p, open: false } : p)), [])

  // 現在地が変わるたびに下からせり上げる
  useEffect(() => {
    gsap.fromTo(statusRef.current, { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: 'expo.out' })
  }, [current])

  // ページ全体の進捗バー
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => gsap.set(barRef.current, { scaleX: self.progress }),
    })
    return () => st.kill()
  }, [])

  useEffect(() => {
    const show = () =>
      gsap.to(headerRef.current, { opacity: 1, duration: 1, ease: 'power2.out' })
    window.addEventListener('kia:ready', show, { once: true })
    return () => window.removeEventListener('kia:ready', show)
  }, [])

  return (
    <>
      <header
        ref={headerRef}
        className="label fixed top-0 inset-x-0 z-50 grid grid-cols-12 gap-4 px-4 md:px-8 pt-5 text-paper mix-blend-difference"
        style={{ opacity: 0 }}
      >
        <button onClick={() => scrollTo(0)} className="roll-host col-span-4 md:col-span-2 text-left">
          <Roll>KIA®</Roll>
        </button>

        {/* 現在地：カテゴリ / セクション（ヒーローでは社名） */}
        <button onClick={openMenu} className="hidden md:block col-span-2 text-left overflow-hidden" aria-label="Open index">
          <span ref={statusRef} className="block">
            {section ? (
              <>
                ({section.category.key}) {section.category.en}
                <br />
                <span className="opacity-60">
                  {section.index} — {section.en}
                </span>
              </>
            ) : (
              <span className="opacity-60">
                Kick In Answer
                <br />
                Shinagawa, Tokyo
              </span>
            )}
          </span>
        </button>

        {/* Categories — 選ぶとそのカテゴリのセクション一覧がドロップダウンで出る */}
        <nav className="hidden md:flex col-span-5 gap-x-6">
          {CATEGORIES.map((c) => {
            // パネルが開いている間は選んだカテゴリ、閉じている間は現在地を強調
            const active = panel.open ? panel.key : currentCategory
            const isCurrent = active === c.key
            return (
              <button
                key={c.key}
                onClick={() => togglePanel(c.key)}
                aria-expanded={panel.open && panel.key === c.key}
                className={`roll-host flex items-start gap-1 transition-opacity duration-500 ${active && !isCurrent ? 'opacity-40' : ''}`}
              >
                <span className="opacity-60">({c.key})</span>
                <Roll>{c.en}</Roll>
              </button>
            )
          })}
        </nav>

        <span className="col-span-4 md:col-span-2 tabular-nums text-center md:text-left">
          {/* モバイルは時計の代わりに現在地 */}
          <span className={section ? 'hidden md:inline' : ''}>TYO {time}</span>
          {section && (
            <span className="md:hidden">
              {section.index} — {section.en}
            </span>
          )}
        </span>

        <button onClick={openMenu} className="roll-host col-span-4 md:col-span-1 text-right">
          <Roll>Menu (+)</Roll>
        </button>

        <span className="absolute inset-x-0 top-0 h-[2px] bg-paper/20">
          <span ref={barRef} className="absolute inset-0 bg-paper origin-left" style={{ transform: 'scaleX(0)' }} />
        </span>
      </header>

      <CategoryPanel categoryKey={panel.key} open={panel.open} current={current} onClose={closePanel} />
    </>
  )
}

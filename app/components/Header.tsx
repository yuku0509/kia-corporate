'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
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
    <header
      ref={headerRef}
      className="label fixed top-0 inset-x-0 z-50 grid grid-cols-12 gap-4 px-4 md:px-8 pt-5 pb-4 text-ink bg-paper/75 backdrop-blur-md border-b border-ink/10"
      style={{ opacity: 0 }}
    >
      <button onClick={() => scrollTo(0)} className="roll-host col-span-4 md:col-span-2 text-left">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-tangerine" />
          <Roll>KIA®</Roll>
        </span>
      </button>

      {/* 現在地：カテゴリ / セクション（ヒーロー・目次では社名） */}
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

      {/* Categories — 選ぶとそのカテゴリの先頭セクションへ */}
      <nav className="hidden md:flex col-span-5 gap-x-6">
        {CATEGORIES.map((c) => {
          const isCurrent = currentCategory === c.key
          return (
            <button
              key={c.key}
              onClick={() => scrollTo(c.items[0].id)}
              className={`roll-host flex items-start gap-1 transition-opacity duration-500 ${currentCategory && !isCurrent ? 'opacity-40' : ''} ${isCurrent ? 'text-cobalt' : ''}`}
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
        <span className="inline-block rounded-full bg-cobalt text-white px-3 py-1 -my-1">
          <Roll>Menu (+)</Roll>
        </span>
      </button>

      <span className="absolute inset-x-0 top-0 h-[2px] bg-ink/5">
        <span ref={barRef} className="absolute inset-0 bg-gradient-to-r from-cobalt to-tangerine origin-left" style={{ transform: 'scaleX(0)' }} />
      </span>
    </header>
  )
}

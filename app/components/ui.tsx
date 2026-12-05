'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CATEGORIES, openMenu } from './sections'

gsap.registerPlugin(ScrollTrigger)

const EASE = 'expo.out'

// ─── Lines: each line slides up from behind a mask ───────────────────────────

export function Lines({
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.09,
}: {
  lines: readonly React.ReactNode[]
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-line]', {
        yPercent: 110,
        duration: 1.4,
        ease: EASE,
        delay,
        stagger,
        scrollTrigger: { trigger: ref.current, start: 'top 88%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [delay, stagger])

  return (
    <div ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <span data-line className={`block ${lineClassName}`}>
            {line}
          </span>
        </span>
      ))}
    </div>
  )
}

// ─── FadeUp: soft block reveal ───────────────────────────────────────────────

export function FadeUp({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        opacity: 0,
        y: 40,
        duration: 1.4,
        ease: EASE,
        delay,
        scrollTrigger: { trigger: ref.current, start: 'top 90%' },
      })
    })
    return () => ctx.revert()
  }, [delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

// ─── Frame: image slot (clip reveal + inner parallax) ─────────────
// 写真が用意できたら `src` を渡すだけで差し替わる

// 写真が入るまでの仮ビジュアル：青・白・オレンジのグラデーション
const TONES = [
  'radial-gradient(70% 60% at 30% 25%, #ffb38a 0%, #ff6a2b 30%, transparent 62%), linear-gradient(160deg, #3c5bff 0%, #1d3cf0 55%, #0b1640 100%)',
  'radial-gradient(80% 70% at 75% 20%, #ffffff 0%, #cfd9ff 35%, transparent 70%), linear-gradient(200deg, #e4eaff 0%, #6f86ff 55%, #1d3cf0 100%)',
  'radial-gradient(60% 55% at 70% 75%, #1d3cf0 0%, transparent 65%), linear-gradient(150deg, #ffd9c4 0%, #ff8a55 45%, #ff6a2b 100%)',
  'radial-gradient(90% 70% at 50% 100%, #ff6a2b 0%, #ff9b6b 25%, transparent 60%), linear-gradient(180deg, #0b1640 0%, #1d3cf0 70%, #5a76ff 100%)',
] as const

export function Frame({
  src,
  alt = '',
  caption,
  tone = 0,
  className = '',
  ratio = 'aspect-[3/4]',
}: {
  src?: string
  alt?: string
  caption?: string
  tone?: number
  className?: string
  ratio?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.6,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: ref.current, start: 'top 85%' },
        }
      )
      gsap.fromTo(
        innerRef.current,
        // scale 1.2 → 10% overscan each side, so ±7% travel never shows an edge
        { scale: 1.2, yPercent: -7 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className={`relative overflow-hidden rounded-2xl bg-cobalt ${ratio} ${className}`}>
      <div
        ref={innerRef}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: src ? `url(${src})` : TONES[tone % TONES.length] }}
        role={src ? 'img' : undefined}
        aria-label={src ? alt : undefined}
      />
      {caption && (
        <span className="label absolute left-3 bottom-3 text-white/85">
          {caption}
        </span>
      )}
    </div>
  )
}

// ─── SectionHead: (index) — label — 日本語 ───────────────────────────────────

export function SectionHead({
  index,
  en,
  ja,
  invert = false,
}: {
  index: string
  en: string
  ja: string
  invert?: boolean
}) {
  const rule = invert ? 'border-white/25' : 'border-ink/15'
  const category = CATEGORIES.find((c) => c.items.some((i) => i.index === index))
  return (
    <div className={`label grid grid-cols-12 gap-4 border-t ${rule} pt-3 mb-16 md:mb-24`}>
      <span className="col-span-2 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-tangerine" />
        {index}
      </span>
      <span className="col-span-5 md:col-span-4">{en}</span>
      <span className="col-span-5 md:col-span-4 text-right md:text-left opacity-60">{ja}</span>
      {category && (
        <button onClick={openMenu} className="roll-host hidden md:block col-span-2 text-right">
          <Roll>{`(${category.key}) ${category.en}`}</Roll>
        </button>
      )}
    </div>
  )
}

// ─── Roll: duplicated text that rolls up on hover of `.roll-host` ────────────

export function Roll({ children }: { children: string }) {
  return (
    <span className="roll" aria-label={children}>
      <span aria-hidden>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  )
}

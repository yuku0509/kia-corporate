'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLenis } from './LenisProvider'

gsap.registerPlugin(ScrollTrigger)

const EASE = 'expo.out'

// ─── Lines: each line slides up from behind a mask, sharpening out of a blur ─
// スクロール速度に合わせて見出し全体がわずかに傾く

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
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return
    const skew = gsap.quickTo(ref.current, 'skewY', { duration: 0.6, ease: 'power3' })
    const onScroll = ({ velocity }: { velocity: number }) => skew(gsap.utils.clamp(-4, 4, velocity * 0.12))
    lenis.on('scroll', onScroll)
    return () => lenis.off('scroll', onScroll)
  }, [lenis])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-line]', {
        yPercent: 110,
        filter: 'blur(12px)',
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
        filter: 'blur(8px)',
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

// ─── Frame: image slot (clip reveal + inner parallax) ─────────────────────────
// ホバーで中身がゆっくり寄る
// 写真が用意できたら `src` を渡すだけで差し替わる。写真はカラーのまま表示し、
// 写真の下にグラデーションを敷いておくので、ファイルがまだ無くても枠は崩れない

export const TONES = [
  'radial-gradient(120% 90% at 28% 18%, #9b9a95 0%, #4a4946 38%, #161615 78%)',
  'radial-gradient(100% 80% at 70% 30%, #c9c7c1 0%, #6d6c68 40%, #1b1b1a 85%)',
  'linear-gradient(160deg, #2a2a28 0%, #7c7b77 45%, #1a1a19 100%)',
  'radial-gradient(90% 70% at 50% 100%, #8f8e89 0%, #3a3937 50%, #0f0f0e 90%)',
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
    <div ref={ref} className={`group/frame relative overflow-hidden bg-ink ring-1 ring-paper/10 ${ratio} ${className}`}>
      <div
        ref={innerRef}
        className="absolute inset-0 bg-cover bg-center transition-[filter] duration-700 group-hover/frame:brightness-110"
        style={{ backgroundImage: src ? `url(${src}), ${TONES[tone % TONES.length]}` : TONES[tone % TONES.length] }}
        role={src ? 'img' : undefined}
        aria-label={src ? alt : undefined}
      />
      {caption && (
        <span className="label absolute left-3 bottom-3 text-paper/70 mix-blend-difference">
          {caption}
        </span>
      )}
    </div>
  )
}

// ─── SectionHead: index — 細線 — label — 日本語 ─────────────────────────────
// 細線が左から伸び、文字が下からせり上がる

export function SectionHead({ index, en, ja }: { index: string; en: string; ja: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 90%' } })
      tl.from('[data-sh-rule]', { scaleX: 0, duration: 1.4, ease: 'expo.inOut' }).from(
        '[data-sh-item]',
        { yPercent: 110, duration: 1, ease: EASE, stagger: 0.08 },
        0.3
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="label flex items-center gap-4 md:gap-6 mb-16 md:mb-24">
      <span className="overflow-hidden">
        <span data-sh-item className="block tabular-nums">{index}</span>
      </span>
      <span
        data-sh-rule
        aria-hidden
        className="h-px flex-1 origin-left bg-gradient-to-r from-paper/60 via-paper/20 to-transparent"
      />
      <span className="overflow-hidden">
        <span data-sh-item className="block">{en}</span>
      </span>
      <span className="overflow-hidden">
        <span data-sh-item className="block mincho normal-case tracking-normal opacity-60">{ja}</span>
      </span>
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

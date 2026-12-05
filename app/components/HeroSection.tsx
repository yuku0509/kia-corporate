'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PAINT = ['#ff2d87', '#1f5bff', '#19c8ff', '#ff6a1a', '#ffd23f', '#7b2cff', '#ff3b3b', '#ffffff']

// 1文字ずつマスクの下からせり上がる。各文字は水彩ペイントで塗り、柄の位置を文字ごとにずらす
function Chars({ text, seed = 0, className = '' }: { text: string; seed?: number; className?: string }) {
  return (
    <span className={`inline-block overflow-hidden pr-[0.04em] -mr-[0.04em] pb-[0.04em] ${className}`} aria-label={text}>
      {[...text].map((ch, i) => {
        const n = seed + i
        return (
          <span
            key={i}
            data-char
            aria-hidden
            className="paint inline-block will-change-transform"
            style={{ backgroundPosition: `${(n * 37) % 100}% ${(n * 61) % 100}%` }}
          >
            {ch === ' ' ? ' ' : ch}
          </span>
        )
      })}
    </span>
  )
}

// 決まった乱数で飛沫の位置を作る（SSR と一致させるため seed 固定）
function makeDots(seed: number, count: number) {
  let x = seed * 9301 + 49297
  const rand = () => {
    x = (x * 9301 + 49297) % 233280
    return x / 233280
  }
  const dots = Array.from({ length: count }, () => {
    const edge = rand()
    // 文字の外周に寄せて散らす
    const left = edge < 0.5 ? rand() * 100 : rand() < 0.5 ? -6 + rand() * 10 : 96 + rand() * 10
    const top = edge < 0.5 ? (rand() < 0.5 ? -10 + rand() * 14 : 92 + rand() * 16) : rand() * 100
    const big = rand() < 0.12
    const size = big ? 0.9 + rand() * 1.4 : 0.15 + rand() * 0.55
    return { left, top, size, color: PAINT[Math.floor(rand() * PAINT.length)], blur: big && rand() < 0.5 }
  })
  return dots
}

// 文字のまわりに絵の具の飛沫を散らす
function Splatter({ seed, count = 46 }: { seed: number; count?: number }) {
  const dots = makeDots(seed, count)
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {dots.map((d, i) => (
        <span
          key={i}
          data-splat
          className="absolute rounded-full"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: `${d.size}vw`,
            height: `${d.size}vw`,
            background: d.color,
            filter: d.blur ? 'blur(2px)' : undefined,
            opacity: 0.9,
          }}
        />
      ))}
    </span>
  )
}

// スクロール後に出すステートメント（行ごと）
const STATEMENT = ['確かな答えで', '可能性を加速させる'] as const

/*
 * Hero（ポスター風）
 * - 黒地に、水彩ペイントで塗った極太の英字ロゴだけを置く
 * - 読み込み後：文字が1字ずつ立ち上がり、飛沫が弾ける
 * - スクロール（pin）：ロゴは左右へ割れて飛び、同じ黒地の奥にかすかな光が灯る。
 *   中央から細い線が伸び、ステートメントが1字ずつぼかしの中から浮かび上がる
 */
export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.set('[data-char]', { yPercent: 115, rotate: 8 })
      gsap.set('[data-splat]', { scale: 0 })
      gsap.set(glowRef.current, { opacity: 0, scale: 0.6 })
      gsap.set('[data-st-rule]', { scaleX: 0 })
      gsap.set('[data-st-char]', { opacity: 0, yPercent: 35, filter: 'blur(14px)' })

      // pin はマウント時に作る：後から作ると、先に作られた下のセクションの
      // ScrollTrigger 位置が pin の余白分ずれてセクションが重なる
      const scrollTl = gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: '+=140%',
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            refreshPriority: 2,
          },
        })
        .to('[data-word="kick"]', { xPercent: -130, ease: 'power2.in', duration: 0.8 }, 0)
        // In は幅が狭く自分の幅基準では画面に残るので、画面幅ぶん右へ飛ばす
        .to('[data-word="in"]', { x: () => window.innerWidth, ease: 'power2.in', duration: 0.8 }, 0)
        .to('[data-word="answer"]', { xPercent: 110, yPercent: 40, ease: 'power2.in', duration: 0.8 }, 0.05)
        // 黒地のまま、奥にかすかな光を灯す
        .to(glowRef.current, { opacity: 1, scale: 1, ease: 'power2.out', duration: 0.9 }, 0.35)
        // 中央から細い線が左右へ伸びる
        .to('[data-st-rule]', { scaleX: 1, ease: 'expo.inOut', duration: 0.6 }, 0.5)
        // 1字ずつ、ぼかしの中から浮かび上がる
        .to(
          '[data-st-char]',
          { opacity: 1, yPercent: 0, filter: 'blur(0px)', ease: 'power3.out', duration: 0.45, stagger: 0.035 },
          0.6
        )
        .to({}, { duration: 0.25 })

      // 読み込み演出の終了状態をスクロール演出の起点として取り直す
      const onIntroDone = () => {
        scrollTl.invalidate()
        ScrollTrigger.refresh()
      }

      const play = () => {
        gsap
          .timeline({ onComplete: onIntroDone })
          .to('[data-char]', { yPercent: 0, rotate: 0, duration: 1.4, ease: 'expo.out', stagger: 0.035 })
          .to(
            '[data-splat]',
            { scale: 1, duration: 0.9, ease: 'back.out(3)', stagger: { each: 0.006, from: 'random' } },
            0.5
          )
      }
      window.addEventListener('kia:ready', play, { once: true })
    }, root)

    // マウスパララックス（ポインタ端末のみ）：光と文字がわずかに逆方向へ動く
    const glowX = gsap.quickTo(glowRef.current, 'xPercent', { duration: 1.6, ease: 'power3' })
    const glowY = gsap.quickTo(glowRef.current, 'yPercent', { duration: 1.6, ease: 'power3' })
    const txtX = gsap.quickTo(root.querySelector('[data-hero-type]'), 'x', { duration: 1.4, ease: 'power3' })
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      glowX(nx * -6)
      glowY(ny * -6)
      txtX(nx * 24)
    }
    const fine = window.matchMedia('(pointer: fine)').matches
    if (fine) window.addEventListener('mousemove', onMove)

    return () => {
      window.removeEventListener('mousemove', onMove)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative h-[100svh] bg-ink text-paper flex flex-col justify-end px-4 md:px-8 pb-8 overflow-hidden select-none"
    >
      {/* ─── Statement：同じ黒地の上に、光・細線・明朝の一文 ─── */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          ref={glowRef}
          aria-hidden
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vw] h-[70vh] rounded-[50%] blur-3xl"
          style={{ background: 'radial-gradient(closest-side, rgba(235,233,228,0.09), rgba(235,233,228,0.03) 55%, transparent)' }}
        />

        <div className="relative flex flex-col items-center px-4">
          <span data-st-rule aria-hidden className="block w-[min(56vw,560px)] h-px bg-gradient-to-r from-transparent via-paper/50 to-transparent" />
          <p
            className="mincho text-center text-[clamp(1.9rem,5vw,5.25rem)] leading-[1.5] tracking-[0.14em] font-[500] my-[0.6em]"
            aria-label={STATEMENT.join('')}
          >
            {STATEMENT.map((line) => (
              <span key={line} className="block" aria-hidden>
                {[...line].map((ch, i) => (
                  <span key={i} data-st-char className="inline-block will-change-[transform,filter,opacity]">
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </p>
          <span data-st-rule aria-hidden className="block w-[min(56vw,560px)] h-px bg-gradient-to-r from-transparent via-paper/50 to-transparent" />
        </div>
      </div>

      {/* ─── Display type（水彩ペイントの極太英字ロゴ） ─── */}
      <h1
        data-hero-type
        className="poster relative pointer-events-none"
        style={{ fontSize: 'clamp(4.5rem, 15.5vw, 18rem)' }}
        aria-label="Kick In Answer"
      >
        <span className="flex items-end gap-[0.18em]">
          <span data-word="kick" className="relative block">
            <Splatter seed={3} />
            <Chars text="Kick" seed={0} className="relative" />
          </span>
          <span data-word="in" className="relative block">
            <Splatter seed={11} count={22} />
            <Chars text="In" seed={5} className="relative" />
          </span>
        </span>

        <span data-word="answer" className="relative block w-fit ml-auto">
          <Splatter seed={27} count={60} />
          <Chars text="Answer" seed={9} className="relative" />
        </span>
      </h1>
    </section>
  )
}

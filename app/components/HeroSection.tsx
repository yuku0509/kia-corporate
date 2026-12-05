'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HERO_IMAGE = 'radial-gradient(70% 60% at 42% 30%, #c4c2bc 0%, #5e5d59 38%, #121211 80%)'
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

const tiny = 'text-[9px] md:text-[10px] tracking-[0.32em] uppercase leading-[2.1]'

/*
 * Hero（ポスター風）
 * - 黒地に、水彩ペイントで塗った極太の英字
 * - 小さなラベルや円弧を散らした装飾
 * - 読み込み後：文字が1字ずつ立ち上がり、飛沫が弾ける
 * - スクロール（pin）：写真枠が中心から全画面まで広がり、文字は左右へ割れて飛ぶ
 */
export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const frame = frameRef.current
    if (!root || !frame) return

    // 中心に潰れた状態（スクロール前）
    const closedInset = () => {
      const r = root.getBoundingClientRect()
      return `inset(${r.height / 2}px ${r.width / 2}px ${r.height / 2}px ${r.width / 2}px)`
    }

    const ctx = gsap.context(() => {
      gsap.set('[data-char]', { yPercent: 115, rotate: 8 })
      gsap.set('[data-splat]', { scale: 0 })
      gsap.set(frame, { clipPath: closedInset() })
      gsap.set(imgRef.current, { scale: 1.6 })
      gsap.set('[data-hero-fade]', { opacity: 0, y: 12 })
      gsap.set('[data-hero-statement]', { yPercent: 110 })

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
        // 写真枠は最初は閉じたまま。スクロールで中心から一気に全画面へ広がる
        .fromTo(
          frame,
          { clipPath: closedInset },
          { clipPath: 'inset(0px 0px 0px 0px)', ease: 'expo.out', duration: 0.9, immediateRender: false },
          0.1
        )
        .fromTo(
          imgRef.current,
          { scale: 1.6 },
          { scale: 1, ease: 'power3.out', duration: 1, immediateRender: false },
          0.1
        )
        .to('[data-word="kick"]', { xPercent: -130, ease: 'power2.in', duration: 0.8 }, 0)
        // In は幅が狭く自分の幅基準では画面に残るので、画面幅ぶん右へ飛ばす
        .to('[data-word="in"]', { x: () => window.innerWidth, ease: 'power2.in', duration: 0.8 }, 0)
        .to('[data-word="answer"]', { xPercent: 110, yPercent: 40, ease: 'power2.in', duration: 0.8 }, 0.05)
        .to('[data-hero-fade]', { opacity: 0, duration: 0.3 }, 0)
        .to('[data-hero-statement]', { yPercent: 0, ease: 'expo.out', duration: 0.4, stagger: 0.05 }, 0.75)
        .to({}, { duration: 0.2 })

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
          .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1, ease: 'power2.out', stagger: 0.06 }, 0.7)
      }
      window.addEventListener('kia:ready', play, { once: true })
    }, root)

    // マウスパララックス（ポインタ端末のみ）
    const imgX = gsap.quickTo(imgRef.current, 'xPercent', { duration: 1.2, ease: 'power3' })
    const imgY = gsap.quickTo(imgRef.current, 'yPercent', { duration: 1.2, ease: 'power3' })
    const txtX = gsap.quickTo(root.querySelector('[data-hero-type]'), 'x', { duration: 1.4, ease: 'power3' })
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      imgX(nx * -4)
      imgY(ny * -4)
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
      className="relative h-[100svh] bg-ink text-paper flex flex-col justify-end px-4 md:px-8 pb-6 overflow-hidden select-none"
    >
      {/* ─── Decorations：ラベル・円弧 ─── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* 大きな円弧 */}
        <span data-hero-fade className="absolute -right-[18vw] top-[8%] w-[62vw] h-[62vw] rounded-full border border-paper/15" />
        <span data-hero-fade className="absolute -left-[24vw] bottom-[-30%] w-[70vw] h-[70vw] rounded-full border border-paper/10" />

        {/* 左上ラベル */}
        <p data-hero-fade className={`absolute left-4 md:left-8 top-20 text-paper/60 ${tiny}`}>
          Create
          <br />
          answers
          <br />
          by kicking in
          <span className="block w-4 h-px bg-paper/50 mt-2" />
        </p>

        {/* 右中ラベル */}
        <p data-hero-fade className={`hidden md:block absolute right-8 top-[52%] text-paper/60 ${tiny}`}>
          Answer
          <br />
          bridges
          <br />
          people
          <br />
          and business
          <span className="block w-4 h-px bg-paper/50 mt-2" />
        </p>

        {/* 十字・点線グリッド */}
        <span data-hero-fade className="absolute left-[46%] top-16 text-paper/50 text-xl font-thin">+</span>
        <span data-hero-fade className="hidden md:block absolute right-[30%] top-[44%] text-paper/50 text-xl font-thin">+</span>
        <span data-hero-fade className="hidden md:block absolute right-8 top-[14%] w-24 h-8 dot-grid text-paper/30" />
        <span data-hero-fade className="hidden md:block absolute left-8 bottom-12 w-28 h-6 dot-grid text-paper/30" />
      </div>

      {/* Photo — full-bleed layer, shown through a clip-path window */}
      <div ref={frameRef} className="absolute inset-0 bg-ink overflow-hidden" style={{ clipPath: 'inset(50% 50% 50% 50%)' }}>
        <div ref={imgRef} className="absolute -inset-[4%]" style={{ background: HERO_IMAGE }} />
        {/* Statement — appears once the photo fills the screen */}
        <div className="absolute inset-x-4 md:inset-x-8 bottom-10 md:bottom-14 text-paper grid grid-cols-12 gap-4 items-end">
          <p className="label col-span-12 md:col-span-3 overflow-hidden mb-4 md:mb-0">
            <span data-hero-statement className="block">(Statement)</span>
          </p>
          <p className="mincho col-span-12 md:col-span-9 text-[clamp(1.9rem,4.6vw,4.75rem)] leading-[1.3] tracking-[0.03em]">
            <span className="block overflow-hidden">
              <span data-hero-statement className="block">答えは、</span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-statement className="block">蹴り込んだ先にある。</span>
            </span>
          </p>
        </div>
      </div>

      {/* ─── Display type（水彩ペイントの極太英字） ─── */}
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

      {/* Meta row */}
      <div data-hero-fade className="label relative grid grid-cols-2 md:grid-cols-12 gap-4 mt-6 border-t border-paper/20 pt-3">
        <span data-hero-fade className="md:col-span-2">(Est.) Tokyo, JP</span>
        <span data-hero-fade className="md:col-span-4 opacity-60">Kick In Answer ✺ Shinagawa</span>
        <span data-hero-fade className="hidden md:block md:col-span-4 opacity-60">
          Real Estate, Recruitment Ads,
          <br />
          Kitchen Car, Hair Salon
        </span>
        <span data-hero-fade className="md:col-span-2 text-right">Scroll ↓</span>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HERO_IMAGE =
  'radial-gradient(45% 55% at 72% 28%, #ffc29e 0%, #ff6a2b 35%, transparent 70%), radial-gradient(60% 60% at 18% 85%, #7a8cff 0%, transparent 70%), linear-gradient(165deg, #2b4bff 0%, #1d3cf0 45%, #0b1640 100%)'

// 1文字ずつマスクの下からせり上がる
function Chars({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`inline-block overflow-hidden pr-[0.06em] -mr-[0.06em] ${className}`} aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} data-char aria-hidden className="inline-block will-change-transform">
          {ch}
        </span>
      ))}
    </span>
  )
}

/*
 * Hero
 * - 読み込み後：文字が1字ずつ立ち上がり、中央の写真枠が開く
 * - マウス：写真の中身と文字がわずかに逆方向へ動く
 * - スクロール（pin）：写真枠が全画面まで広がり、文字は左右へ割れて飛ぶ。
 * - 全画面になったところでステートメントが出る
 */
export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)
  const kickRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const frame = frameRef.current
    const kick = kickRef.current
    if (!root || !frame || !kick) return

    // 写真枠の「小さい状態」の矩形（section 基準）：デスクトップは Kick と In の間、モバイルは文字の上
    const smallRect = () => {
      const r = root.getBoundingClientRect()
      const k = kick.getBoundingClientRect()
      const mobile = window.innerWidth < 640
      const w = mobile ? r.width * 0.46 : r.width * 0.16
      const h = w * (4 / 3)
      const bottom = mobile ? k.top - r.top - 24 : k.bottom - r.top - k.height * 0.1
      const left = (r.width - w) / 2
      return { t: bottom - h, r: r.width - left - w, b: r.height - bottom, l: left, W: r.width, H: r.height }
    }
    // 中心に潰れた状態（読み込み前）
    const closedInset = () => {
      const s = smallRect()
      const cy = (s.t + (s.H - s.b)) / 2
      const cx = (s.l + (s.W - s.r)) / 2
      return `inset(${cy}px ${s.W - cx}px ${s.H - cy}px ${cx}px)`
    }

    let introDone = false
    const ctx = gsap.context(() => {
      gsap.set('[data-char]', { yPercent: 115, rotate: 8 })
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
        .to('[data-word="in"]', { xPercent: 160, ease: 'power2.in', duration: 0.8 }, 0)
        .to('[data-word="answer"]', { xPercent: 110, yPercent: 40, ease: 'power2.in', duration: 0.8 }, 0.05)
        .to('[data-hero-fade]', { opacity: 0, duration: 0.3 }, 0)
        .to('[data-hero-statement]', { yPercent: 0, ease: 'expo.out', duration: 0.4, stagger: 0.05 }, 0.75)
        .to({}, { duration: 0.2 })

      // 読み込み演出の終了状態をスクロール演出の起点として取り直す
      const onIntroDone = () => {
        introDone = true
        scrollTl.invalidate()
        ScrollTrigger.refresh()
      }

      const play = () => {
        gsap
          .timeline({ onComplete: onIntroDone })
          .to('[data-char]', { yPercent: 0, rotate: 0, duration: 1.4, ease: 'expo.out', stagger: 0.035 })
          .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1, ease: 'power2.out', stagger: 0.06 }, 0.9)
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

    const onResize = () => {
      if (!introDone) gsap.set(frame, { clipPath: closedInset() })
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative h-[100svh] bg-paper flex flex-col justify-end px-4 md:px-8 pb-6 overflow-hidden select-none"
    >
      {/* Photo — full-bleed layer, shown through a clip-path window */}
      <div ref={frameRef} className="absolute inset-0 bg-cobalt overflow-hidden" style={{ clipPath: 'inset(50% 50% 50% 50%)' }}>
        <div ref={imgRef} className="absolute -inset-[4%]" style={{ background: HERO_IMAGE }} />
        {/* Statement — appears once the photo fills the screen */}
        <div className="absolute inset-x-4 md:inset-x-8 bottom-10 md:bottom-14 text-white grid grid-cols-12 gap-4 items-end">
          <p className="label col-span-12 md:col-span-3 overflow-hidden mb-4 md:mb-0">
            <span data-hero-statement className="block">(Statement)</span>
          </p>
          <p className="mincho col-span-12 md:col-span-9 text-[clamp(1.9rem,4.6vw,4.75rem)] leading-[1.3] tracking-[0.03em]">
            <span className="block overflow-hidden">
              <span data-hero-statement className="block">答えは、</span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-statement className="block">
                蹴り込んだ<span className="text-tangerine">先</span>にある。
              </span>
            </span>
          </p>
        </div>
      </div>

      {/* Display type */}
      <h1
        data-hero-type
        className="display relative text-cobalt pointer-events-none"
        style={{ fontSize: 'clamp(5rem, 21vw, 24rem)' }}
        aria-label="Kick In Answer"
      >
        <span className="flex items-end justify-between">
          <span ref={kickRef} data-word="kick" className="block">
            <Chars text="Kick" />
          </span>
          <span data-word="in" className="block">
            <Chars text="In" />
          </span>
        </span>
        <span data-word="answer" className="block text-right">
          <Chars text="Answer" className="italic text-tangerine" />
        </span>
      </h1>

      {/* Spinning badge */}
      <div data-hero-fade className="hidden md:block absolute left-8 bottom-[24%] w-36 h-36 text-tangerine" aria-hidden>
        <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_18s_linear_infinite]">
          <defs>
            <path id="hero-badge" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
          </defs>
          <text style={{ fontSize: 9.6, letterSpacing: '0.16em', fontFamily: 'var(--font-inter-tight)' }} fill="currentColor">
            <textPath href="#hero-badge">KICK IN ANSWER ✺ SCROLL TO EXPLORE ✺</textPath>
          </text>
        </svg>
        <span className="absolute inset-[30%] rounded-full bg-tangerine text-white flex items-center justify-center display italic text-3xl">↓</span>
      </div>

      {/* Meta row */}
      <div className="label relative grid grid-cols-2 md:grid-cols-12 gap-4 mt-6 border-t border-ink/15 pt-3">
        <span data-hero-fade className="md:col-span-2">(Est.) Tokyo, JP</span>
        <span data-hero-fade className="md:col-span-4 mincho normal-case text-[15px] tracking-normal">
          答えは、蹴り込んだ先にある。
        </span>
        <span data-hero-fade className="hidden md:block md:col-span-4 opacity-60">
          Real Estate, Recruitment Ads,
          <br />
          Kitchen Car, Hair Salon
        </span>
        <span data-hero-fade className="md:col-span-2 text-right text-tangerine">Scroll ↓</span>
      </div>
    </section>
  )
}

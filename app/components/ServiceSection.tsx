'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { FadeUp, Roll, SectionHead, TONES } from './ui'

const SERVICES = [
  {
    index: '01',
    en: 'Real Estate',
    photo: '/images/service/real-estate.jpg',
    ja: '不動産営業代行業',
    desc: '居住用・事業用の賃貸仲介',
  },
  {
    index: '02',
    en: 'Recruitment Ads',
    photo: '/images/service/recruitment-ads.jpg',
    ja: '人材広告代理業',
    desc: '正社員・SES・フリーランス営業の方向け',
  },
  {
    index: '03',
    en: 'Kitchen Car',
    photo: '/images/service/kitchen-car.jpg',
    ja: 'キッチンカー事業',
    desc: '全国の農家様から仕入れた食材を使用',
  },
  {
    index: '04',
    en: 'Hair Salon',
    photo: '/images/service/hair-salon.jpg',
    ja: '美容室',
    desc: '非日常的空間、最新のヘアースタイル、オーガニック、リラクゼーション、サービスなどにこだわり、美と健康をコンセプトにトータルビューティサロンの展開を行って参ります',
    // サロンのサイト（予約フォーム）
    reserve: 'https://gotanda-salon.jp/',
  },
] as const

const AUTOPLAY = 6 // 秒

const ARROW =
  'w-14 h-14 rounded-full border border-paper/30 flex items-center justify-center text-lg transition-[background-color,color,border-color] duration-500 hover:bg-paper hover:text-ink hover:border-paper'

// 4事業を1枚ずつ見せるスライド。矢印・番号・スワイプで切り替え、一定時間で自動送り（ホバー中・画面外は止める）
export function ServiceSection() {
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [inView, setInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const dirRef = useRef(1)
  const prevRef = useRef(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const startX = useRef<number | null>(null)

  const go = useCallback((next: number, dir: number) => {
    dirRef.current = dir
    setActive((next + SERVICES.length) % SERVICES.length)
  }, [])
  const next = useCallback(() => go(active + 1, 1), [active, go])
  const prev = useCallback(() => go(active - 1, -1), [active, go])

  // 写真の切り替え：新しい写真が進行方向から幕のように開き、少し寄った状態から引いていく
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const layers = gsap.utils.toArray<HTMLElement>('[data-slide-img]', stage)
    const from = prevRef.current
    prevRef.current = active
    layers.forEach((el, i) => {
      gsap.set(el, { zIndex: i === active ? 2 : i === from ? 1 : 0, autoAlpha: i === active || i === from ? 1 : 0 })
    })
    if (from === active) {
      gsap.set(layers[active], { clipPath: 'inset(0% 0% 0% 0%)' })
      return
    }
    const d = dirRef.current
    gsap.fromTo(
      layers[active],
      { clipPath: d > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut' }
    )
    gsap.fromTo(
      layers[active].firstElementChild,
      { scale: 1.25, xPercent: d * 6 },
      { scale: 1, xPercent: 0, duration: 1.8, ease: 'expo.out' }
    )
    gsap.to(layers[from].firstElementChild, { xPercent: -d * 10, duration: 1.2, ease: 'expo.inOut' })
  }, [active])

  // 文字の切り替え：1行ずつ下からせり上がり、ぼかしから浮かぶ
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-slide-line]',
        { yPercent: 110, filter: 'blur(10px)' },
        { yPercent: 0, filter: 'blur(0px)', duration: 1.1, ease: 'expo.out', stagger: 0.07, delay: 0.25 }
      )
    }, textRef)
    return () => ctx.revert()
  }, [active])

  // 画面に見えている間だけ自動送りする
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    if (sectionRef.current) io.observe(sectionRef.current)
    return () => io.disconnect()
  }, [])

  // 自動送り：細い線が伸びきったら次へ（ホバー中・画面外では止める）
  const paused = hovered || !inView
  useEffect(() => {
    const tween = gsap.fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: AUTOPLAY, ease: 'none', onComplete: next })
    if (paused) tween.pause()
    return () => {
      tween.kill()
    }
  }, [active, paused, next])

  const s = SERVICES[active]

  return (
    <section ref={sectionRef} id="service" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="04" en="Service" ja="事業内容" />

      <FadeUp>
        <div
          className="grid grid-cols-12 gap-4 md:gap-8 items-end select-none"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return
            const dx = e.clientX - startX.current
            startX.current = null
            if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
          }}
        >
          {/* Photo */}
          <div
            ref={stageRef}
            className="col-span-12 md:col-span-7 relative overflow-hidden bg-ink ring-1 ring-paper/10 aspect-[4/3] md:aspect-auto md:h-[min(68vh,720px)] touch-pan-y"
          >
            {SERVICES.map((item, i) => (
              <div key={item.index} data-slide-img className="absolute inset-0 overflow-hidden" style={{ zIndex: i === 0 ? 2 : 0 }}>
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.photo}), ${TONES[i % TONES.length]}` }}
                  role="img"
                  aria-label={item.ja}
                />
              </div>
            ))}
            <span className="label absolute left-3 bottom-3 z-10 text-paper/70 mix-blend-difference tabular-nums">
              {s.index} / {String(SERVICES.length).padStart(2, '0')}
            </span>
          </div>

          {/* Text */}
          <div ref={textRef} key={active} className="col-span-12 md:col-span-5 flex flex-col md:min-h-[min(68vh,720px)]" aria-live="polite">
            <span className="block overflow-hidden">
              <span data-slide-line className="block display text-paper/15 text-[clamp(5rem,11vw,10rem)] leading-[0.8]">
                {s.index}
              </span>
            </span>
            <div className="mt-auto pt-10">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-slide-line className="block display text-[clamp(2.75rem,5vw,5rem)]">
                  {s.en}
                </span>
              </span>
              <span className="block overflow-hidden mt-4">
                <span data-slide-line className="block mincho text-xl md:text-2xl tracking-[0.06em]">
                  {s.ja}
                </span>
              </span>
              <span className="block overflow-hidden mt-4">
                <span data-slide-line className="block mincho text-[15px] leading-[2] opacity-70 max-w-md">
                  {s.desc}
                </span>
              </span>
              {'reserve' in s && (
                <span className="block overflow-hidden mt-8 pb-1">
                  <a
                    data-slide-line
                    href={s.reserve}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="roll-host inline-flex items-center gap-4 rounded-full bg-paper text-ink px-7 py-3.5 label hover:scale-[1.03] transition-transform duration-500"
                  >
                    <Roll>Reserve — ご予約はこちら</Roll>
                    <span aria-hidden>↗</span>
                  </a>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-12 gap-4 md:gap-8 items-center mt-8">
          <div className="col-span-12 md:col-span-7 flex items-center gap-6">
            {/* 番号から直接選べる */}
            <div className="label flex gap-4 tabular-nums">
              {SERVICES.map((item, i) => (
                <button
                  key={item.index}
                  onClick={() => i !== active && go(i, i > active ? 1 : -1)}
                  aria-label={`${item.ja}を表示`}
                  aria-current={i === active}
                  className={`transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-35 hover:opacity-70'}`}
                >
                  {item.index}
                </button>
              ))}
            </div>
            <span className="relative h-px flex-1 bg-paper/15 overflow-hidden">
              <span ref={barRef} className="absolute inset-0 bg-paper origin-left" style={{ transform: 'scaleX(0)' }} />
            </span>
          </div>
          <div className="col-span-12 md:col-span-5 flex gap-3 justify-end">
            <button onClick={prev} aria-label="前の事業" className={ARROW}>
              ←
            </button>
            <button onClick={next} aria-label="次の事業" className={ARROW}>
              →
            </button>
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

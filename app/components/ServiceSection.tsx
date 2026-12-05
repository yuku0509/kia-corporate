'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Frame, SectionHead } from './ui'

gsap.registerPlugin(ScrollTrigger)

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
  },
] as const

// 縦スクロールに合わせて4事業が横に流れる（md 以上で pin、モバイルは縦積み）
export function ServiceSection() {
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current
      const pin = pinRef.current
      if (!track || !pin) return
      // 最後のカードの右端 + 余白 が画面右端に来るまで流す
      const distance = () => {
        const last = track.querySelector('article:last-of-type')
        if (!last) return 0
        const right = last.getBoundingClientRect().right - track.getBoundingClientRect().left
        return right + window.innerWidth * 0.06 - window.innerWidth
      }
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          refreshPriority: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`
          },
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="service">
      {/* 見出しも pin の画面内に入れて、pin の前後に空白が出ないようにする */}
      <div ref={pinRef} className="md:h-[100svh] flex flex-col pt-24 md:pt-20 md:pb-6 overflow-hidden">
        <div className="px-4 md:px-8">
          <SectionHead index="04" en="Service" ja="事業内容" />
        </div>

        <div ref={trackRef} className="flex flex-col md:flex-row md:flex-1 md:min-h-0 md:items-end gap-16 md:gap-[4vw] px-4 md:px-8">
          {/* Intro card */}
          <div className="md:w-[34vw] shrink-0">
            <h2 className="display text-[clamp(3.5rem,9vw,10rem)]">
              Four
              <br />
              <span className="italic">fields</span>
              <sup className="label align-top ml-2">(04)</sup>
            </h2>
            <p className="mincho text-base leading-[2.1] opacity-70 mt-8 max-w-sm">
              不動産、人材、食、美容。KIAは暮らしと働き方に寄り添う4つの事業を展開しています。
            </p>
          </div>

          {SERVICES.map((s, i) => (
            <article key={s.index} className="group md:w-[26vw] shrink-0">
              {/* デスクトップは画面の高さに合わせて写真の高さを決める（文字が画面外に出ないように） */}
              <Frame
                src={s.photo}
                alt={s.ja}
                tone={i}
                ratio={
                  i % 2 === 0
                    ? 'aspect-[4/5] md:aspect-auto md:h-[calc(100svh_-_33rem)]'
                    : 'aspect-[1/1] md:aspect-auto md:h-[calc(100svh_-_38rem)]'
                }
                caption={`(Fig. ${s.index})`}
                className="transition-[filter] duration-700 group-hover:brightness-125"
              />
              <div className="grid grid-cols-[auto_1fr] gap-x-4 mt-3 border-t border-paper/15 pt-3">
                <span className="label">({s.index})</span>
                <div>
                  <h3 className="display text-[clamp(2.5rem,3.6vw,3.75rem)] transition-transform duration-700 group-hover:translate-x-2">
                    {s.en}
                  </h3>
                  <p className="mincho text-lg tracking-[0.06em] mt-2">{s.ja}</p>
                  <p className="mincho text-[15px] leading-[2] opacity-70 mt-3">{s.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Progress */}
        <div className="hidden md:block mx-8 mt-8 h-px bg-paper/15 relative shrink-0">
          <span ref={progressRef} className="absolute inset-0 bg-paper origin-left" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
    </section>
  )
}

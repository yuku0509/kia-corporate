'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLenis } from './LenisProvider'

const ITEMS = ['Kick In Answer', '答えは、蹴り込んだ先にある', 'Real Estate', 'Recruitment Ads', 'Kitchen Car', 'Hair Salon']

// スクロール速度で加速し、スクロール方向に合わせて流れる向きも反転する
export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null)
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return
    const tween = gsap.to(trackRef.current, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })
    let dir = 1
    const onScroll = ({ velocity, direction }: { velocity: number; direction: number }) => {
      if (direction) dir = direction
      gsap.to(tween, {
        timeScale: dir * (1 + Math.min(Math.abs(velocity), 60) * 0.25),
        duration: 0.2,
        overwrite: true,
        // 止まったら通常速度へゆっくり戻す
        onComplete: () => { gsap.to(tween, { timeScale: dir, duration: 1.2, ease: 'power2.out' }) },
      })
    }
    lenis.on('scroll', onScroll)
    return () => {
      lenis.off('scroll', onScroll)
      tween.kill()
    }
  }, [lenis])

  const row = (
    <div className="flex items-center shrink-0">
      {ITEMS.map((t, i) => (
        <span key={t} className="flex items-center">
          {/* 英字は水彩ペイントと中抜きを交互に、日本語は明朝 */}
          <span
            className={
              /[^\x00-\x7F]/.test(t)
                ? 'mincho text-[0.62em] tracking-[0.06em]'
                : i % 2 === 0
                  ? 'display italic'
                  : 'display outline-text'
            }
          >
            {t}
          </span>
          <span className="mx-[0.5em] text-[0.4em]">✺</span>
        </span>
      ))}
    </div>
  )

  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-paper/15 py-6 whitespace-nowrap"
      style={{ fontSize: 'clamp(3rem, 9vw, 9rem)', lineHeight: 1 }}
    >
      <div ref={trackRef} className="flex w-max">
        {row}
        {row}
      </div>
    </div>
  )
}

'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLenis } from './LenisProvider'

// 「Kick In Answer」だけを、細身の明朝体（イタリック）と細いサンセリフで交互に流す
const REPEAT = 4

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
      {Array.from({ length: REPEAT }, (_, i) => (
        <span key={i} className="flex items-center">
          {i % 2 === 0 ? (
            <span className="font-serif italic tracking-[-0.01em]">Kick In Answer</span>
          ) : (
            <span className="font-sans font-extralight uppercase tracking-[0.22em] text-[0.72em] text-paper/55">
              Kick In Answer
            </span>
          )}
          {/* 区切りは細い線 */}
          <span className="mx-[0.6em] block w-[1.2em] h-px bg-paper/35" />
        </span>
      ))}
    </div>
  )

  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-paper/15 py-8 md:py-10 whitespace-nowrap text-paper/90"
      style={{ fontSize: 'clamp(2.5rem, 7vw, 7rem)', lineHeight: 1 }}
    >
      <div ref={trackRef} className="flex w-max">
        {row}
        {row}
      </div>
    </div>
  )
}

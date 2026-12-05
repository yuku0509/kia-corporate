'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLenis } from './LenisProvider'

// 0 → 100 のカウンター後に幕が上がり、`kia:ready` を発火する
export function Loader() {
  const rootRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const readyRef = useRef(false)
  const lenis = useLenis()

  // 読み込み演出中はスクロールさせない（Lenis は Provider の effect 後に渡ってくる）
  useEffect(() => {
    if (!lenis) return
    if (!readyRef.current) lenis.stop()
    const onReady = () => {
      readyRef.current = true
      lenis.start()
    }
    window.addEventListener('kia:ready', onReady, { once: true })
    return () => window.removeEventListener('kia:ready', onReady)
  }, [lenis])

  useEffect(() => {
    const counter = { v: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        if (rootRef.current) rootRef.current.style.display = 'none'
      },
    })
    tl.to(counter, {
      v: 100,
      duration: 1.8,
      ease: 'power3.inOut',
      onUpdate: () => {
        if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0')
      },
    })
      .to('[data-loader-text]', { yPercent: -110, duration: 0.8, ease: 'expo.in' })
      .to(rootRef.current, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 1.2,
        ease: 'expo.inOut',
      })
      .call(() => window.dispatchEvent(new Event('kia:ready')), [], '-=0.7')

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9980] bg-cobalt text-white flex items-end justify-between px-4 md:px-8 pb-6"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <span className="overflow-hidden label">
        <span data-loader-text className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-tangerine" />
          KIA — Kick In Answer
        </span>
      </span>
      <span className="overflow-hidden">
        <span
          data-loader-text
          ref={countRef}
          className="block display tabular-nums"
          style={{ fontSize: 'clamp(5rem, 18vw, 16rem)' }}
        >
          000
        </span>
      </span>
    </div>
  )
}

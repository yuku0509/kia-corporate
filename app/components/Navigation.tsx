'use client'

import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Header } from './Header'
import { MenuOverlay } from './MenuOverlay'
import { ALL_SECTIONS } from './sections'

gsap.registerPlugin(ScrollTrigger)

// 画面中央にあるセクションの id（ヒーロー/目次では null）
function useCurrentSection() {
  const [current, setCurrent] = useState<string | null>(null)
  useEffect(() => {
    const triggers = ALL_SECTIONS.map(({ id }) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: (self) => setCurrent((c) => (self.isActive ? id : c === id ? null : c)),
      })
    )
    return () => triggers.forEach((t) => t.kill())
  }, [])
  return current
}

export function Navigation() {
  const current = useCurrentSection()
  return (
    <>
      <Header current={current} />
      <MenuOverlay current={current} />
    </>
  )
}

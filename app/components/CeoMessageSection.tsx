'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SOCIALS } from './socials'
import { FadeUp, Frame, Lines, Roll, SectionHead } from './ui'

gsap.registerPlugin(ScrollTrigger)

// 見出しの「Kick In Answer ── 答えをきっかけに、未来を動かす。」以外の本文
const MESSAGE_PARAGRAPHS = [
  '何かに新しく挑むとき、立ち止まる瞬間は誰にでもあります。私たちが大切にしているのは、ただ共感するだけでなく、現状を動かすための「確かな答え」を一緒に見つけ出すこと。',
  'KIAは、この決意から生まれました。',
  'ひとつの確かな答えが、あなたの眠っていた可能性を引き出し、新しい挑戦への歩みを力強く推進していく。',
  'KIAはともに考え、ともに行動するパートナーであり続けます。',
] as const

export function CeoMessageSection() {
  return (
    <section id="message" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="02" en="Message" ja="代表メッセージ" />

      <div className="grid grid-cols-12 gap-4">
        {/* Portrait */}
        <div className="col-span-12 md:col-span-4 md:sticky md:top-24 self-start mb-16 md:mb-0">
          <Frame src="/images/ceo/portrait.jpg" alt="代表取締役 谷口純也" tone={1} className="w-full max-w-sm" />
        </div>

        {/* Text */}
        <div className="col-span-12 md:col-start-6 md:col-span-7">
          <Lines
            className="display text-[clamp(3rem,7.5vw,7.5rem)] mb-6"
            lines={['Kick In', <span key="i" className="italic">Answer.</span>]}
          />
          <Lines
            className="mincho text-[clamp(1.25rem,2.2vw,2rem)] tracking-[0.04em] mb-20"
            lines={['答えをきっかけに、未来を動かす。']}
          />

          <div className="flex flex-col gap-8 max-w-xl">
            {MESSAGE_PARAGRAPHS.map((para, i) => (
              <FadeUp key={i}>
                <p className="mincho text-[17px] leading-[2.2] opacity-80">{para}</p>
              </FadeUp>
            ))}
          </div>

          <Signature />

          {/* 代表の発信（Instagram・note） */}
          <FadeUp className="mt-12 max-w-xl flex justify-end gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="roll-host label inline-flex items-center gap-3 rounded-full border border-paper/30 px-5 py-2.5 transition-[background-color,color,border-color] duration-500 hover:bg-paper hover:text-ink hover:border-paper"
              >
                <Roll>{s.label}</Roll>
                <span aria-hidden>↗</span>
              </a>
            ))}
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

// 代表のサイン画像（黒地に白の筆文字）。黒い部分は screen 合成で背景に溶かす
const SIGNATURE_SRC = '/images/ceo/signature.png'

// 手書きのサイン：スクロールで、筆で書いていくように左から現れる。
// 画像が無いあいだは毛筆体の文字で代わりに表示する
function Signature() {
  const ref = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<'loading' | 'image' | 'text'>('loading')

  // 画像があるかを先に確かめる
  useEffect(() => {
    const img = new Image()
    img.onload = () => setMode('image')
    img.onerror = () => setMode('text')
    img.src = SIGNATURE_SRC
  }, [])

  useEffect(() => {
    if (mode === 'loading') return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 85%' } })
      tl.from('[data-sig-title]', { opacity: 0, y: 10, duration: 0.8, ease: 'power2.out' })
        .fromTo(
          '[data-sig-name]',
          { clipPath: 'inset(-20% 100% -20% 0%)' },
          { clipPath: 'inset(-20% 0% -20% 0%)', duration: 1.8, ease: 'power2.inOut' },
          0.2
        )
        .from('[data-sig-stroke]', { scaleX: 0, duration: 1, ease: 'expo.out' }, 1.4)
    }, ref)
    return () => ctx.revert()
  }, [mode])

  return (
    <div ref={ref} className="mt-20 max-w-xl min-h-24 flex flex-col items-end" aria-label="代表取締役 谷口純也">
      {mode === 'image' && (
        // eslint-disable-next-line @next/next/no-img-element -- 縦横比の決まっていないサイン画像をそのままの比率で出す
        <img data-sig-name src={SIGNATURE_SRC} alt="" aria-hidden className="block w-[min(100%,460px)] h-auto mix-blend-screen" />
      )}
      {mode === 'text' && (
        <>
          <span data-sig-title className="mincho text-sm tracking-[0.2em] opacity-60 mb-2" aria-hidden>
            代表取締役
          </span>
          <span
            data-sig-name
            aria-hidden
            className="signature block text-[clamp(2.75rem,5vw,4.25rem)] leading-none -rotate-6 pr-[0.1em]"
          >
            谷口純也
          </span>
          {/* 筆の払いのような細い線 */}
          <span
            data-sig-stroke
            aria-hidden
            className="block h-px w-40 mt-5 -rotate-6 origin-left bg-gradient-to-r from-transparent via-paper/70 to-paper/0"
          />
        </>
      )}
    </div>
  )
}

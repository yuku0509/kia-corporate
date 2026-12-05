'use client'

import { useState } from 'react'
import { useLenis } from './LenisProvider'
import { FadeUp, Lines, Roll, SectionHead } from './ui'

const POSITIONS = [
  {
    title: '事業開発マネージャー',
    en: 'Business Development',
    type: '正社員 / 業務委託',
    desc: '新規事業の立案から実行までを担うポジション。小売・人材・地方創生のいずれかの領域で、クライアントの課題解決をリードする。',
    requirements: ['事業会社・コンサル等での事業開発経験3年以上', '主体的に動き、結果を出せる方', 'KIAのフィロソフィーに共感できる方'],
  },
  {
    title: '人材コンサルタント',
    en: 'HR Consultant',
    type: '正社員 / 業務委託',
    desc: '企業の採用支援から個人のキャリア支援まで幅広く担当。人と組織の可能性を最大化するための戦略立案と実行支援を行う。',
    requirements: ['人材業界・HR領域での経験2年以上', 'コーチング・カウンセリングスキルのある方', '人の成長に本気で向き合える方'],
  },
  {
    title: '地方創生プロデューサー',
    en: 'Regional Producer',
    type: '正社員 / 業務委託 / 副業可',
    desc: '地方自治体・地域企業・生産者と連携し、持続可能な地域活性化プロジェクトを推進する。現地への出張・常駐も含む。',
    requirements: ['地域コミュニティとの関係構築ができる方', 'プロジェクトマネジメント経験のある方', '地方創生・まちづくりへの情熱がある方'],
  },
] as const

export function RecruitSection() {
  const [open, setOpen] = useState<number | null>(0)
  const lenis = useLenis()

  return (
    <section id="recruit" className="relative overflow-hidden bg-cobalt text-white px-4 md:px-8 py-24 md:py-28">
      {/* 右上に差すオレンジの光 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[20vw] -right-[15vw] w-[60vw] h-[60vw] rounded-full opacity-70 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ff6a2b 0%, transparent 65%)' }}
      />
      <div className="relative">
        <SectionHead index="05" en="Recruit" ja="採用情報" invert />

        <Lines
          className="display text-[clamp(4rem,14vw,15rem)] mb-20 md:mb-28"
          lines={['Don’t settle.', <span key="i" className="italic pl-[0.8em] text-tangerine">Burn.</span>]}
        />

        <div className="grid grid-cols-12 gap-4 mb-28 md:mb-40">
          <p className="label col-span-12 md:col-span-2 opacity-60 mb-6 md:mb-0">(Culture)</p>
          <FadeUp className="col-span-12 md:col-span-6">
            <p className="mincho text-xl md:text-2xl leading-[1.9] tracking-[0.03em]">
              「安定を求めるな、熱狂を求めろ」。失敗は歓迎、言い訳は不要。自分の頭で考え、自分の足で動き、自分の言葉で仲間を動かす——そんな人間が集まる場所です。
            </p>
          </FadeUp>
          <FadeUp className="col-span-12 md:col-start-10 md:col-span-3 self-end mt-8 md:mt-0">
            <p className="mincho text-[15px] leading-[2.1] opacity-80">
              副業・複業・フルリモートなど、働き方の多様性を尊重します。大切なのは「結果」と「姿勢」。時間と場所の制約より、成果と情熱を重視します。
            </p>
          </FadeUp>
        </div>

        {/* Positions */}
        <div className="border-b border-white/25">
          {POSITIONS.map((p, i) => {
            const isOpen = open === i
            return (
              <div key={i} className="border-t border-white/25">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full grid grid-cols-12 gap-4 items-baseline py-6 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="label col-span-2 md:col-span-1">({String(i + 1).padStart(2, '0')})</span>
                  <span className="mincho col-span-8 md:col-span-5 text-2xl md:text-4xl tracking-[0.04em] transition-transform duration-500 group-hover:translate-x-3">
                    {p.title}
                  </span>
                  <span className="hidden md:block display italic col-span-4 text-3xl opacity-60">{p.en}</span>
                  <span className="label col-span-2 text-right">{isOpen ? '−' : '+'}</span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)]"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-12 gap-4 pb-12">
                      <span className="label col-span-12 md:col-start-2 md:col-span-3 opacity-60">{p.type}</span>
                      <p className="mincho col-span-12 md:col-span-4 text-base leading-[2.1] opacity-80">{p.desc}</p>
                      <ul className="col-span-12 md:col-start-10 md:col-span-3 border-t border-white/25">
                        {p.requirements.map((r) => (
                          <li key={r} className="mincho text-[15px] py-2 border-b border-white/25 opacity-80">
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mt-16">
          <p className="mincho text-base opacity-60">まずは話を聞きたいという方も歓迎します。</p>
          <button
            onClick={() => {
              const el = document.getElementById('contact')
              if (!el) return
              if (lenis) lenis.scrollTo(el, { duration: 1.8 })
              else el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="roll-host label inline-flex items-center gap-3 rounded-full bg-tangerine text-white px-7 py-3.5 self-start hover:bg-white hover:text-cobalt transition-colors duration-500"
          >
            <Roll>Get in touch</Roll>
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  )
}

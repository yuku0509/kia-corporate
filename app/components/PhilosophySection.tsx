'use client'

import { FadeUp, Lines, SectionHead } from './ui'

const PILLARS = [
  {
    index: '01',
    en: 'Courage',
    title: '挑戦する勇気',
    body:
      '「現状維持」は緩やかな後退だ。安定という名の檻から飛び出し、未知の領域へ踏み込む勇気こそがKIAの原点。',
  },
  {
    index: '02',
    en: 'Action',
    title: '行動で証明する',
    body:
      '思考は地図に過ぎない。答えは行動した者だけが手にできる。頭の中の完璧な計画より、一歩の不完全な実行を選ぶ。',
  },
  {
    index: '03',
    en: 'Together',
    title: '共に熱狂する',
    body:
      '一人の熱量には限界がある。仲間と共鳴し、互いの情熱を増幅させる。KIAは「大人の青春」を共に生きる場所だ。',
  },
] as const

// 白・青・オレンジの3枚で並べる
const PILLAR_STYLES = [
  'bg-mist text-ink',
  'bg-cobalt text-white',
  'bg-tangerine text-white',
] as const

export function PhilosophySection() {
  return (
    <section id="philosophy" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="01" en="Philosophy" ja="企業理念" />

      <div className="grid grid-cols-12 gap-4">
        <p className="label col-span-12 md:col-span-2 mb-8 md:mb-0 opacity-60">
          No comfort.
          <br />
          No excuses.
        </p>

        <Lines
          className="mincho col-span-12 md:col-span-10 text-[clamp(1.75rem,4.6vw,4.5rem)] leading-[1.35] tracking-[0.02em]"
          lines={[
            <>
              <span className="inline-block w-[2em]" />
              答えは探すものではない。
            </>,
            '蹴り込んだ先にだけ、',
            <>
              答えは<span className="display italic text-gradient text-[1.15em] px-[0.1em]">kick in</span>する。
            </>,
          ]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-20 md:mt-28">
        {PILLARS.map((p, i) => (
          <FadeUp key={p.index} delay={i * 0.1} className={`rounded-3xl p-6 md:p-8 pb-12 ${PILLAR_STYLES[i]}`}>
            <div className="label flex justify-between mb-10">
              <span>({p.index})</span>
              <span className="display italic normal-case tracking-normal text-3xl">{p.en}</span>
            </div>
            <h3 className="mincho text-2xl md:text-3xl mb-6 tracking-[0.04em]">{p.title}</h3>
            <p className="mincho text-base leading-[2.1] opacity-80 max-w-sm">{p.body}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

'use client'

import { FadeUp, Lines, SectionHead } from './ui'

// 本文は仮。確定した文言が来たら差し替える
const PILLARS = [
  {
    en: 'Human Capital',
    title: '人的資本',
    body:
      '事業の源泉は人にある。一人ひとりが本気で挑み、成長し続けられる環境をつくることが、KIAのすべての出発点。',
  },
  {
    en: 'Social Capital',
    title: '社会資本',
    body:
      '信頼でつながる関係こそが価値を生む。お客様・地域・仲間との結びつきを育て、社会に還元できる力へと変えていく。',
  },
  {
    en: 'Financial Capital',
    title: '金融資本',
    body:
      '確かな収益は、次の挑戦を支える土台になる。生み出した利益を人と社会へ再投資し、可能性をさらに加速させる。',
  },
] as const

export function PhilosophySection() {
  return (
    <section id="philosophy" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="01" en="Philosophy" ja="企業理念" />

      <div className="grid grid-cols-12 gap-4">
        <p className="label col-span-12 md:col-span-2 mb-8 md:mb-0 opacity-60">Our belief</p>

        <div className="col-span-12 md:col-span-10 mincho">
          <FadeUp>
            <p className="text-[clamp(1.05rem,1.6vw,1.5rem)] leading-[2.2] tracking-[0.04em] opacity-80">
              何かに新しく挑むとき、立ち止まる瞬間は誰にでもあります。
              <br className="hidden md:block" />
              私たちが大切にしているのは、ただ共感するだけでなく、
              <br className="hidden md:block" />
              現状を動かすための「確かな答え」を一緒に見つけ出すこと。
            </p>
          </FadeUp>

          {/* 社名の由来：ここだけ大きく */}
          <div className="my-16 md:my-24">
            <Lines
              lines={[
                <span key="en" className="display italic text-[clamp(3rem,8vw,8.5rem)]">
                  Kick In Answer
                </span>,
                <span key="ja" className="block mt-4 text-[clamp(1.3rem,3.4vw,3.25rem)] leading-[1.4] tracking-[0.04em] md:tracking-[0.06em]">
                  答えをきっかけに、未来を動かす。
                </span>,
              ]}
            />
            <FadeUp delay={0.2}>
              <p className="text-[clamp(1.05rem,1.6vw,1.5rem)] leading-[2.2] tracking-[0.04em] opacity-80 mt-6">
                KIAは、この決意から生まれました。
              </p>
            </FadeUp>
          </div>

          <FadeUp>
            <p className="text-[clamp(1.05rem,1.6vw,1.5rem)] leading-[2.2] tracking-[0.04em] opacity-80">
              ひとつの確かな答えが、あなたの眠っていた可能性を引き出し、
              <br className="hidden md:block" />
              新しい挑戦への歩みを力強く推進していく。
            </p>
          </FadeUp>
          <FadeUp>
            <p className="text-[clamp(1.25rem,2.2vw,2rem)] leading-[1.9] tracking-[0.05em] mt-12 md:mt-16 pt-8 border-t border-paper/15">
              KIAはともに考え、ともに行動するパートナーであり続けます。
            </p>
          </FadeUp>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 mt-20 md:mt-28">
        {PILLARS.map((p, i) => (
          <FadeUp key={p.en} delay={i * 0.1} className="border-t border-paper/15 pt-4 pb-12">
            <div className="label mb-10 opacity-60">{p.en}</div>
            <h3 className="mincho text-2xl md:text-3xl mb-6 tracking-[0.04em]">{p.title}</h3>
            <p className="mincho text-base leading-[2.1] opacity-75 max-w-sm">{p.body}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

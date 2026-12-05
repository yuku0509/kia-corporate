'use client'

import { FadeUp, Frame, Lines, SectionHead } from './ui'

const MESSAGE_PARAGRAPHS = [
  '大手企業での安定したキャリアを歩みながら、どこか心が空洞だった。会議室で数字を積み上げる日々の中で、ある夜ふと気づいた。——「俺は何のために働いているのか」と。',
  '29歳。全てを手放し、KIAを立ち上げた。Kick In Answer——答えは、行動の先にしかない。小売、人材、地方創生。どのフィールドでも変わらぬ信念がある。「本気でやれば、人生は必ず面白くなる」',
  'KIAが目指すのは、事業規模の拡大だけではない。ここに関わる全員が、時間と場所の自由を手に入れ、本気で熱狂できる「大人の青春」を送れる環境を創ることだ。',
] as const

export function CeoMessageSection() {
  return (
    <section id="message" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="02" en="Message" ja="代表メッセージ" />

      <div className="grid grid-cols-12 gap-4">
        {/* Portrait */}
        <div className="col-span-12 md:col-span-4 md:sticky md:top-24 self-start mb-16 md:mb-0">
          <Frame tone={1} caption="(Portrait)" className="w-full max-w-sm" />
          <div className="label grid grid-cols-2 gap-4 mt-3">
            <span>Junya Taniguchi</span>
            <span className="opacity-60">(Representative Director)</span>
          </div>
        </div>

        {/* Text */}
        <div className="col-span-12 md:col-start-6 md:col-span-7">
          <Lines
            className="display text-[clamp(3rem,7.5vw,7.5rem)] mb-6"
            lines={['Stop searching.', <span key="i" className="italic text-gradient">Kick in.</span>]}
          />
          <Lines
            className="mincho text-[clamp(1.25rem,2.2vw,2rem)] tracking-[0.04em] mb-20"
            lines={['答えを探すのをやめた。蹴り込むことにした。']}
          />

          <div className="flex flex-col gap-8 max-w-xl">
            {MESSAGE_PARAGRAPHS.map((para, i) => (
              <FadeUp key={i}>
                <p className="mincho text-[17px] leading-[2.2] opacity-80">{para}</p>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="mt-16 max-w-xl">
            <p className="label text-right text-cobalt">代表取締役 谷口純也</p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

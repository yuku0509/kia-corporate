'use client'

import { FadeUp, Frame, Lines, SectionHead } from './ui'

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
          <Frame src="/images/ceo/portrait.jpg" alt="代表取締役 谷口純也" tone={1} caption="(Portrait)" className="w-full max-w-sm" />
          <div className="label grid grid-cols-2 gap-4 mt-3">
            <span>Junya Taniguchi</span>
            <span className="opacity-60">(Representative Director)</span>
          </div>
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

          <FadeUp className="mt-16 max-w-xl">
            <p className="label text-right opacity-60">代表取締役 谷口純也</p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

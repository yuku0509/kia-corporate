'use client'

import { Lines, Roll, SectionHead } from './ui'

const FIELDS = [
  { id: 'name', label: 'Name', ja: 'お名前', type: 'text', placeholder: '山田 太郎' },
  { id: 'email', label: 'Email', ja: 'メールアドレス', type: 'email', placeholder: 'example@email.com' },
] as const

const input =
  'mincho w-full bg-transparent border-b border-ink/20 py-4 text-lg placeholder:text-ink/30 outline-none focus:border-tangerine transition-colors duration-500'

export function ContactSection() {
  return (
    <section id="contact" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="07" en="Contact" ja="お問い合わせ" />

      <Lines
        className="display text-[clamp(4.5rem,17vw,19rem)] mb-20 md:mb-32"
        lines={['Let’s', <span key="i" className="italic pl-[1em]"><span className="text-gradient pr-[0.08em]">kick in.</span></span>]}
      />

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-4 mb-12 md:mb-0">
          <p className="mincho text-base leading-[2.1] opacity-70 max-w-xs">
            事業に関するご相談、取材・メディアのご依頼、採用に関するお問い合わせはこちらからお気軽にご連絡ください。
          </p>
        </div>

        <form className="col-span-12 md:col-start-6 md:col-span-7 flex flex-col gap-10" onSubmit={(e) => e.preventDefault()}>
          {FIELDS.map((f) => (
            <label key={f.id} className="block">
              <span className="label flex justify-between">
                <span>{f.label}:</span>
                <span className="opacity-50 mincho normal-case tracking-normal">{f.ja}</span>
              </span>
              <input type={f.type} name={f.id} placeholder={f.placeholder} className={input} />
            </label>
          ))}
          <label className="block">
            <span className="label flex justify-between">
              <span>Message:</span>
              <span className="opacity-50 mincho normal-case tracking-normal">メッセージ</span>
            </span>
            <textarea name="message" rows={4} placeholder="お問い合わせ内容をご記入ください" className={`${input} resize-none`} />
          </label>

          <button
            type="submit"
            className="roll-host self-start flex items-center gap-4 bg-tangerine text-white rounded-full px-8 py-4 label shadow-[0_12px_30px_-10px_rgba(255,106,43,0.7)] hover:bg-cobalt hover:shadow-[0_12px_30px_-10px_rgba(29,60,240,0.7)] hover:scale-[1.03] transition-[transform,background-color,box-shadow] duration-500"
          >
            <Roll>Send — 送信する</Roll>
            <span>→</span>
          </button>
        </form>
      </div>
    </section>
  )
}

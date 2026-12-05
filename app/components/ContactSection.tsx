'use client'

import { useState } from 'react'
import { Lines, Roll, SectionHead } from './ui'

const FIELDS = [
  { id: 'name', label: 'Name', ja: 'お名前', type: 'text', placeholder: '山田 太郎' },
  { id: 'email', label: 'Email', ja: 'メールアドレス', type: 'email', placeholder: 'example@email.com' },
] as const

const input =
  'mincho w-full bg-transparent border-b border-paper/25 py-4 text-lg placeholder:text-paper/30 outline-none focus:border-paper transition-colors duration-500'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function ContactSection() {
  const [status, setStatus] = useState<Status>('idle')

  // 入力内容を /api/contact に送り、そこから kia-corp@kickinanswer.com へメールで届ける
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="06" en="Contact" ja="お問い合わせ" />

      <Lines
        className="display text-[clamp(3.5rem,12vw,13rem)] mb-20 md:mb-32"
        lines={['Let’s', <span key="i" className="italic pl-[1em]">kick in.</span>]}
      />

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-4 mb-12 md:mb-0">
          <p className="mincho text-base leading-[2.1] opacity-70 max-w-xs">
            事業に関するご相談、取材・メディアのご依頼はこちらからお気軽にご連絡ください。
          </p>
        </div>

        <form className="col-span-12 md:col-start-6 md:col-span-7 flex flex-col gap-10" onSubmit={onSubmit}>
          {/* ボット除けの隠し項目（人には見えない） */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          {FIELDS.map((f) => (
            <label key={f.id} className="block">
              <span className="label flex justify-between">
                <span>{f.label}:</span>
                <span className="opacity-50 mincho normal-case tracking-normal">{f.ja}</span>
              </span>
              <input type={f.type} name={f.id} placeholder={f.placeholder} required maxLength={f.id === 'name' ? 100 : 200} className={input} />
            </label>
          ))}
          <label className="block">
            <span className="label flex justify-between">
              <span>Message:</span>
              <span className="opacity-50 mincho normal-case tracking-normal">メッセージ</span>
            </span>
            <textarea
              name="message"
              rows={4}
              placeholder="お問い合わせ内容をご記入ください"
              required
              maxLength={5000}
              className={`${input} resize-none`}
            />
          </label>

          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="roll-host self-start flex items-center gap-4 bg-paper text-ink rounded-full px-8 py-4 label hover:scale-[1.03] transition-[transform,opacity] duration-500 disabled:opacity-50 disabled:hover:scale-100"
            >
              <Roll>{status === 'sending' ? 'Sending — 送信中' : 'Send — 送信する'}</Roll>
              <span>→</span>
            </button>
            <p role="status" className="mincho text-[15px] leading-[1.9]">
              {status === 'sent' && 'お問い合わせを送信しました。内容を確認のうえ、担当者よりご連絡いたします。'}
              {status === 'error' && (
                <span className="opacity-80">
                  送信できませんでした。時間をおいて再度お試しください。
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

import { NextResponse } from 'next/server'

// お問い合わせフォームの送信先
const CONTACT_TO = 'kia-corp@kickinanswer.com'

// 差出人は Resend で認証済みのドメインのアドレスにする（未設定なら Resend のテスト用アドレス）
const CONTACT_FROM = process.env.CONTACT_FROM ?? 'KIA Website <onboarding@resend.dev>'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set')
    return NextResponse.json({ error: 'not_configured' }, { status: 500 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid' }, { status: 400 })
  }

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const message = String(body.message ?? '').trim()
  const website = String(body.website ?? '') // ボット除けの隠し項目。人は入力しない

  if (website) return NextResponse.json({ ok: true })
  if (!name || !EMAIL_RE.test(email) || !message || name.length > 100 || email.length > 200 || message.length > 5000) {
    return NextResponse.json({ error: 'invalid' }, { status: 400 })
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      // 受信したメールに「返信」すると、そのままお問い合わせした人に届く
      reply_to: email,
      subject: `【お問い合わせ】${name} 様`,
      text: [
        'コーポレートサイトのお問い合わせフォームから送信されました。',
        '',
        `お名前：${name}`,
        `メールアドレス：${email}`,
        '',
        '―― メッセージ ――',
        message,
      ].join('\n'),
    }),
  })

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text())
    return NextResponse.json({ error: 'send_failed' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}

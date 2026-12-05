'use client'

import Link from 'next/link'
import { FadeUp, Frame, Lines, Roll, SectionHead } from './ui'

const MEMBERS = [
  {
    name: '谷口純也',
    nameEn: 'Junya Taniguchi',
    role: '代表取締役 CEO',
    bio: '29歳で大手企業を退職し株式会社KIAを設立。小売・人材・地方創生の3領域で事業を展開。「本気でやれば、人生は必ず面白くなる」を信条に、日本中で熱狂できる大人を増やすべく奔走中。',
    link: '/about-ceo',
    photo: '/images/members/member-01.jpg',
  },
  {
    name: '——',
    nameEn: 'COO / Business Director',
    role: '事業統括責任者',
    bio: '小売・人材両事業の統括を担当。各プロジェクトの品質管理と顧客対応をリードし、KIAの事業成長を牽引する。',
    link: null,
    photo: '/images/members/member-02.jpg',
  },
  {
    name: '——',
    nameEn: 'Regional Lead',
    role: '地方創生事業責任者',
    bio: '地方創生プロジェクトの最前線で活動。地域の生産者・行政・企業をつなぎ、持続可能な地域経済モデルの構築を推進する。',
    link: null,
    photo: '/images/members/member-03.jpg',
  },
] as const

export function MembersSection() {
  return (
    <section id="members" className="px-4 md:px-8 py-24 md:py-28">
      <SectionHead index="03" en="Members" ja="メンバー紹介" />

      <div className="grid grid-cols-12 gap-4 mb-24 md:mb-32">
        <Lines
          className="display col-span-12 md:col-span-8 text-[clamp(3.5rem,9vw,9rem)]"
          lines={['People who', <span key="i" className="italic">chose fire.</span>]}
        />
        <FadeUp className="col-span-12 md:col-span-4 self-end">
          <p className="mincho text-base leading-[2.1] opacity-70 max-w-sm">
            KIAには、自らの意志で「大人の青春」を生きることを選んだメンバーが集まっています。
          </p>
        </FadeUp>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-20">
        {MEMBERS.map((m, i) => (
          <article key={i} className={i === 1 ? 'md:mt-32' : i === 2 ? 'md:mt-16' : ''}>
            <Frame src={m.photo} alt={m.name === '——' ? m.nameEn : m.name} tone={i + 2} caption={m.link ? '(Photo)' : '(TBD)'} />
            <div className="label flex justify-between mt-3 border-t border-paper/15 pt-3">
              <span>({String(i + 1).padStart(2, '0')})</span>
              <span className="opacity-60">({m.role})</span>
            </div>
            <h3 className="mincho text-2xl mt-6">{m.name}</h3>
            <p className="display italic text-3xl mt-1">{m.nameEn}</p>
            <p className="mincho text-[15px] leading-[2.1] opacity-70 mt-6 max-w-sm">{m.bio}</p>
            {m.link && (
              <Link href={m.link} className="roll-host label inline-flex items-center gap-3 mt-6 border-b border-paper pb-1">
                <Roll>Profile</Roll>
                <span>→</span>
              </Link>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

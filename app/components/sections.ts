// サイト全体の目次。ヘッダーのドロップダウン / Menu / 現在地インジケーター がここを参照する

export type SectionItem = { id: string; index: string; en: string; ja: string }
export type Category = { key: string; en: string; ja: string; tone: number; items: SectionItem[] }

export const CATEGORIES: Category[] = [
  {
    key: 'A',
    en: 'About Us',
    ja: '私たちについて',
    tone: 0,
    items: [
      { id: 'philosophy', index: '01', en: 'Philosophy', ja: '企業理念' },
      { id: 'message', index: '02', en: 'Message', ja: '代表メッセージ' },
      { id: 'members', index: '03', en: 'Members', ja: 'メンバー紹介' },
      { id: 'company', index: '04', en: 'Company', ja: '会社概要' },
    ],
  },
  {
    key: 'B',
    en: 'Business',
    ja: '事業内容',
    tone: 1,
    items: [
      { id: 'service', index: '05', en: 'Service', ja: '事業内容' },
    ],
  },
  {
    key: 'C',
    en: 'News',
    ja: '最新情報',
    tone: 2,
    items: [
      { id: 'news', index: '06', en: 'News', ja: '最新情報' },
    ],
  },
  {
    key: 'D',
    en: 'Contact',
    ja: 'お問い合わせ',
    tone: 3,
    items: [
      { id: 'recruit', index: '07', en: 'Recruit', ja: '採用情報' },
      { id: 'contact', index: '08', en: 'Contact', ja: 'お問い合わせ' },
    ],
  },
]

export const ALL_SECTIONS = CATEGORIES.flatMap((c) => c.items.map((item) => ({ ...item, category: c })))

// Menu の開閉は Header / インジケーター から呼ぶのでイベントで疎結合にする
export const openMenu = () => window.dispatchEvent(new Event('kia:menu-open'))

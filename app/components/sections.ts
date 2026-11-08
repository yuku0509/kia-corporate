// サイト全体の目次。Index / Menu / 現在地インジケーター がここを参照する

export type SectionItem = { id: string; index: string; en: string; ja: string }
export type Category = { key: string; en: string; ja: string; tone: number; items: SectionItem[] }

export const CATEGORIES: Category[] = [
  {
    key: 'A',
    en: 'About',
    ja: 'KIAについて',
    tone: 0,
    items: [
      { id: 'philosophy', index: '01', en: 'Philosophy', ja: '企業理念' },
      { id: 'message', index: '02', en: 'Message', ja: '代表メッセージ' },
    ],
  },
  {
    key: 'B',
    en: 'Business',
    ja: '事業',
    tone: 1,
    items: [
      { id: 'service', index: '03', en: 'Service', ja: '事業内容' },
    ],
  },
  {
    key: 'C',
    en: 'People',
    ja: '人',
    tone: 2,
    items: [
      { id: 'members', index: '04', en: 'Members', ja: 'メンバー紹介' },
      { id: 'recruit', index: '05', en: 'Recruit', ja: '採用情報' },
    ],
  },
  {
    key: 'D',
    en: 'Info',
    ja: '会社情報',
    tone: 3,
    items: [
      { id: 'company', index: '06', en: 'Company', ja: '会社概要' },
      { id: 'contact', index: '07', en: 'Contact', ja: 'お問い合わせ' },
    ],
  },
]

export const ALL_SECTIONS = CATEGORIES.flatMap((c) => c.items.map((item) => ({ ...item, category: c })))

// Menu の開閉は Header / インジケーター / Index から呼ぶのでイベントで疎結合にする
export const openMenu = () => window.dispatchEvent(new Event('kia:menu-open'))

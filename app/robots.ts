import type { MetadataRoute } from 'next'

// /robots.txt として配信される。API は検索対象から外し、サイトマップの場所を伝える
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    sitemap: 'https://www.kickinanswer.com/sitemap.xml',
  }
}

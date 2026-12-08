import type { MetadataRoute } from 'next'

const SITE_URL = 'https://www.kickinanswer.com'

// /sitemap.xml として配信される。ページを増やしたらここに追記する
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}

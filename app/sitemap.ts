import type { MetadataRoute } from 'next'
import { getPublishedPosts } from '@/lib/blog'
import { SITE } from '@/lib/site'
import { TEAM } from '@/lib/team'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: [string, number][] = [
    ['', 1],
    ['/services/revenue-growth', 0.9],
    ['/services/cost-reduction', 0.9],
    ['/services/brand-marketing', 0.6],
    ['/about', 0.8],
    ['/team', 0.8],
    ...TEAM.map((p): [string, number] => [`/team/${p.slug}`, 0.7]),
    ['/book-call', 0.8],
    ['/blog', 0.6],
    ['/privacy', 0.2],
    ['/terms', 0.2],
  ]

  const posts = (await getPublishedPosts()).map((p) => ({
    url: `${SITE.url}/blog/${p.slug}`,
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }))

  return [
    ...pages.map(([path, priority]) => ({ url: `${SITE.url}${path}`, changeFrequency: 'monthly' as const, priority })),
    ...posts,
  ]
}

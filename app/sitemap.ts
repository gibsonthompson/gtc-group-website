import type { MetadataRoute } from 'next'
import { getPublishedPosts } from '@/lib/blog'

const SITE = 'https://www.globaltransportconsultinggroup.com'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    '',
    '/services/revenue-growth',
    '/services/cost-reduction',
    '/services/brand-marketing',
    '/team',
    '/book-call',
    '/blog',
    '/author/jacob-brewer',
    '/privacy',
    '/terms',
  ].map((path) => ({ url: `${SITE}${path}`, changeFrequency: 'monthly' as const, priority: path === '' ? 1 : 0.7 }))

  const posts = (await getPublishedPosts()).map((p) => ({
    url: `${SITE}/blog/${p.slug}`,
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }))

  return [...pages, ...posts]
}

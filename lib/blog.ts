import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// Posts come from the blog farm database. The client is created lazily so a missing
// env var never breaks the build; every reader just returns nothing in that case.
const BUSINESS_SLUG = 'gtc-group'

let client: SupabaseClient | null = null
function db() {
  const url = process.env.BLOG_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.BLOG_SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  if (!client) client = createClient(url, key)
  return client
}

export type PostSummary = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
}

export type Post = PostSummary & {
  html: string
  metaDescription: string
  keywords: string[]
  publishDate: string | null
  wordCount: number | null
}

const CATEGORY: Record<string, string> = {
  'cost-reduction': 'Operating Costs',
  'revenue-growth': 'Rates and Revenue',
  'brand-marketing': 'Carrier Websites',
  'industry-analysis': 'Industry Analysis',
  strategy: 'Strategy',
  guide: 'Guide',
}

export const categoryLabel = (c: string | null) => (c && CATEGORY[c]) || 'Insights'

const monthYear = (d: string | null) =>
  d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : ''

const readTime = (rt: string | null, words: number | null) => rt || `${Math.max(1, Math.ceil((words || 1500) / 220))} min read`

async function businessId() {
  const c = db()
  if (!c) return null
  const { data } = await c.from('blog_businesses').select('id').eq('slug', BUSINESS_SLUG).single()
  return (data?.id as string) || null
}

export async function getPublishedPosts(): Promise<PostSummary[]> {
  try {
    const c = db()
    const id = await businessId()
    if (!c || !id) return []
    const { data } = await c
      .from('blog_generated_posts')
      .select('slug, title, meta_description, excerpt, category, publish_date, read_time, word_count')
      .eq('business_id', id)
      .eq('status', 'published')
      .order('publish_date', { ascending: false })
    return (data || []).map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt || p.meta_description || '',
      category: categoryLabel(p.category),
      date: monthYear(p.publish_date),
      readTime: readTime(p.read_time, p.word_count),
    }))
  } catch {
    return []
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  try {
    const c = db()
    const id = await businessId()
    if (!c || !id) return null
    const { data: p } = await c
      .from('blog_generated_posts')
      .select('slug, title, html_content, meta_description, excerpt, primary_keyword, secondary_keywords, category, publish_date, read_time, word_count')
      .eq('business_id', id)
      .eq('slug', slug)
      .eq('status', 'published')
      .single()
    if (!p || !p.html_content) return null
    return {
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt || '',
      category: categoryLabel(p.category),
      date: monthYear(p.publish_date),
      readTime: readTime(p.read_time, p.word_count),
      html: p.html_content,
      metaDescription: p.meta_description || p.title,
      keywords: [p.primary_keyword, ...(p.secondary_keywords || [])].filter(Boolean),
      publishDate: p.publish_date,
      wordCount: p.word_count,
    }
  } catch {
    return null
  }
}

import Link from 'next/link'
import { permanentRedirect } from 'next/navigation'
import { getPost, getPublishedPosts } from '@/lib/blog'
import './generated-post.css'

export const revalidate = 3600
export const dynamicParams = true

const SITE = 'https://www.globaltransportconsultinggroup.com'

export async function generateStaticParams() {
  const posts = await getPublishedPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  if (!post) return {}
  return {
    title: `${post.title} | The GTC Group`,
    description: post.metaDescription,
    keywords: post.keywords.length ? post.keywords : undefined,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: 'article',
      publishedTime: post.publishDate || undefined,
      authors: ['Jacob Brewer'],
      siteName: 'The GTC Group',
    },
  }
}

// Pull FAQ pairs out of the generated HTML for FAQ structured data
function faqsFrom(html: string) {
  const strip = (s: string) => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const out: { question: string; answer: string }[] = []
  const patterns = [
    /<(?:h3|h4|p)[^>]*class="faq-question"[^>]*>([\s\S]*?)<\/(?:h3|h4|p)>\s*<p[^>]*class="faq-answer"[^>]*>([\s\S]*?)<\/p>/gi,
    /<button[^>]*class="faq-question"[^>]*>([\s\S]*?)<\/button>\s*<div[^>]*class="faq-answer"[^>]*><div[^>]*class="faq-answer-inner"[^>]*>([\s\S]*?)<\/div><\/div>/gi,
  ]
  for (const re of patterns) {
    let m: RegExpExecArray | null
    while ((m = re.exec(html)) !== null) out.push({ question: strip(m[1]), answer: strip(m[2]) })
    if (out.length) break
  }
  return out
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)

  // Retired or unknown posts send readers (and search engines) to the Insights index
  if (!post) permanentRedirect('/blog')

  const faqs = faqsFrom(post.html)
  const today = new Date().toISOString().split('T')[0]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const graph: any[] = [
    {
      '@type': 'Article',
      headline: post.title,
      description: post.metaDescription,
      datePublished: post.publishDate || today,
      dateModified: post.publishDate || today,
      author: {
        '@type': 'Person',
        name: 'Jacob Brewer',
        jobTitle: 'President & CEO',
        url: `${SITE}/author/jacob-brewer`,
        worksFor: { '@type': 'Organization', name: 'The GTC Group' },
      },
      publisher: { '@id': `${SITE}/#organization` },
      mainEntityOfPage: `${SITE}/blog/${post.slug}`,
      wordCount: post.wordCount || undefined,
    },
    { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'The GTC Group', url: SITE },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title },
      ],
    },
  ]
  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    })
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />

      <section className="bg-navy-900 text-white">
        <div className="wrap max-w-[860px] py-14 md:py-20">
          <Link href="/blog" className="text-[14px] text-gold-400 hover:text-gold-300">{post.category}</Link>
          <h1 className="mt-3 text-[36px] text-white sm:text-[46px]">{post.title}</h1>
          {post.excerpt && <p className="mt-5 text-[18px] leading-relaxed text-white/70">{post.excerpt}</p>}
          <p className="mt-6 text-[14px] text-white/50">
            By{' '}
            <Link href="/author/jacob-brewer" className="text-white/80 hover:text-white">Jacob Brewer</Link>
            , {post.date}, {post.readTime}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="wrap max-w-[860px]">
          <article className="generated-article rounded-md border border-navy-900/10 bg-white px-5 py-8 sm:px-10 sm:py-12">
            <div className="article-content" dangerouslySetInnerHTML={{ __html: post.html }} />
          </article>

          <div className="mt-10 rounded-md bg-navy-900 p-8 text-white md:p-10">
            <h2 className="text-[30px] text-white">See What This Means for Your Fleet</h2>
            <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-white/70">
              A 30-minute call with your lane sheet and current policies. You leave with specific numbers whether you hire us or not.
            </p>
            <Link href="/book-call" className="btn btn-primary mt-6">Book a Consultation</Link>
          </div>
        </div>
      </section>
    </>
  )
}

import Link from 'next/link'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import { getPublishedPosts } from '@/lib/blog'

export const revalidate = 3600

export const metadata = {
  title: 'Insights | The GTC Group',
  description: 'Lane pricing, fleet operating costs and the freight market, written for owners and operators of established trucking fleets.',
  alternates: { canonical: '/blog' },
}

export default async function BlogIndexPage() {
  const posts = await getPublishedPosts()

  return (
    <>
      <PageHero
        title="Insights"
        intro="Lane pricing, fleet operating costs and the freight market, written for the people running established fleets."
      />

      <section className="py-20 md:py-28">
        <div className="wrap">
          {posts.length === 0 ? (
            <div className="rounded-md border border-navy-900/10 bg-white p-8 md:p-12">
              <h2 className="max-w-[22ch] text-[32px] md:text-[40px]">New Articles Are Being Written Now</h2>
              <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-steel-500">
                In the meantime, the fastest way to see what we&apos;d find in your operation is a 30-minute call with your lane sheet in hand.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/book-call" className="btn btn-primary">Request a Savings Review</Link>
                <Link href="/#services" className="btn btn-outline">See Our Services</Link>
              </div>
            </div>
          ) : (
            <ul className="grid gap-px overflow-hidden rounded-md border border-navy-900/10 bg-navy-900/10 md:grid-cols-2">
              {posts.map((p, i) => (
                <li key={p.slug} className={`bg-white ${posts.length % 2 === 1 && i === posts.length - 1 ? 'md:col-span-2' : ''}`}>
                  <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-cream-50 md:p-9">
                    <span className="text-[14px] text-gold-600">{p.category}</span>
                    <h2 className="mt-2 text-[28px] leading-tight group-hover:text-gold-600">{p.title}</h2>
                    {p.excerpt && <p className="mt-3 text-[16px] leading-relaxed text-steel-500">{p.excerpt}</p>}
                    <span className="mt-auto pt-6 text-[14px] text-steel-400">
                      {p.date}, {p.readTime}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  )
}

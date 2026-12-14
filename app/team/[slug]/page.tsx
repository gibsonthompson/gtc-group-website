import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import CtaBand from '@/components/CtaBand'
import Avatar from '@/components/Avatar'
import JsonLd from '@/components/JsonLd'
import { RouteLine } from '@/components/PageHero'
import { TEAM, personBySlug } from '@/lib/team'
import { SITE, absolute, breadcrumbSchema, personSchema } from '@/lib/site'

// One profile page per leader, built at deploy time. These are the pages that rank for a search of each name.
export const dynamicParams = false

export function generateStaticParams() {
  return TEAM.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = personBySlug(params.slug)
  if (!p) return {}
  const title = `${p.name}, ${p.role} of The GTC Group`
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/team/${p.slug}` },
    openGraph: {
      title,
      description: p.summary,
      type: 'profile',
      url: absolute(`/team/${p.slug}`),
      firstName: p.name.split(' ')[0],
      lastName: p.name.split(' ').slice(1).join(' '),
      images: [{ url: p.img || '/opengraph-image.png', alt: p.img ? p.name : SITE.name }],
    },
  }
}

export default function PersonPage({ params }: { params: { slug: string } }) {
  const p = personBySlug(params.slug)
  if (!p) notFound()
  const first = p.name.split(' ')[0]
  const others = TEAM.filter((t) => t.slug !== p.slug)

  const facts = [
    ['Title', p.role],
    ['Company', SITE.name],
    ['Based in', `${SITE.city}, ${SITE.regionName}`],
    ['Works with', 'Trucking fleets on U.S. and international routes'],
  ]

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Team', path: '/team' },
            { name: p.name, path: `/team/${p.slug}` },
          ]),
          {
            '@type': 'ProfilePage',
            url: absolute(`/team/${p.slug}`),
            name: `${p.name}, ${p.role} of ${SITE.name}`,
            mainEntity: personSchema(p),
          },
        ]}
      />

      <section className="relative overflow-hidden bg-navy-900 text-white">
        <RouteLine className="pointer-events-none absolute -right-24 bottom-0 hidden h-[220px] w-[720px] opacity-60 md:block" />
        <div className="wrap relative grid gap-8 py-16 md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:py-24">
          <Avatar name={p.name} img={p.img} size={208} className="h-36 w-36 ring-1 ring-gold-500/40 md:h-52 md:w-52" />
          <div>
            <h1 className="text-[44px] text-white md:text-[60px]">{p.name}</h1>
            <p className="mt-1 text-[17px] text-gold-400">{p.role}, {SITE.name}</p>
            <p className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-white/70 md:text-[19px]">{p.summary}</p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-[34px] md:text-[42px]">About {p.name}</h2>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-steel-500">
              {p.bio.map((b) => <p key={b}>{b}</p>)}
            </div>

            <h2 className="mt-14 text-[28px] md:text-[32px]">Areas of Expertise</h2>
            <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {p.expertise.map((e) => (
                <li key={e} className="rounded-full border border-navy-900/15 bg-white px-3 py-2 text-center text-[14px] text-navy-900">{e}</li>
              ))}
            </ul>
          </div>

          <aside className="self-start rounded-md border border-navy-900/10 bg-white">
            <dl className="divide-y divide-navy-900/10">
              {facts.map(([k, v]) => (
                <div key={k} className="px-6 py-4">
                  <dt className="text-[13px] text-steel-500">{k}</dt>
                  <dd className="mt-0.5 text-[16px] text-navy-900">{v}</dd>
                </div>
              ))}
              {(p.email || p.tel) && (
                <div className="px-6 py-4">
                  <dt className="text-[13px] text-steel-500">Contact</dt>
                  <dd className="mt-0.5 space-y-1 text-[16px]">
                    {p.email && <a href={`mailto:${p.email}`} className="link block break-all">{p.email}</a>}
                    {p.tel && <a href={`tel:${p.tel}`} className="link num block">{p.phone}</a>}
                  </dd>
                </div>
              )}
            </dl>
            {p.slug === 'jacob-brewer' && (
              <div className="border-t border-navy-900/10 px-6 py-5">
                <Link href="/blog" className="text-[15px] font-medium text-gold-600 hover:text-navy-900">Read {first}&apos;s articles in Insights</Link>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="border-t border-navy-900/10 bg-white py-16 md:py-20">
        <div className="wrap">
          <h2 className="text-[28px] md:text-[32px]">Also on the GTC Leadership Team</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/team/${o.slug}`} className="group flex items-center gap-4 rounded-md border border-navy-900/10 p-5 transition-colors hover:border-gold-500">
                  <Avatar name={o.name} img={o.img} size={64} className="h-16 w-16" />
                  <span>
                    <span className="block font-display text-[22px] leading-tight group-hover:text-gold-600">{o.name}</span>
                    <span className="block text-[14px] text-steel-500">{o.role}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

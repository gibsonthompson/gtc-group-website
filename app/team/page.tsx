import Link from 'next/link'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Avatar from '@/components/Avatar'
import JsonLd from '@/components/JsonLd'
import { TEAM } from '@/lib/team'
import { SITE, absolute, breadcrumbSchema, orgId, personSchema } from '@/lib/site'

export const metadata = {
  title: 'Leadership Team: Jacob Brewer, Christian Rivera and Gibson Thompson | The GTC Group',
  description:
    'Meet the leadership of The GTC Group in Gainesville, Georgia: Jacob Brewer, President & CEO; Christian Rivera, Chief Operating Officer; and Gibson Thompson, Chief Technology Officer.',
  alternates: { canonical: '/team' },
}

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'Team', path: '/team' }]),
          {
            '@type': 'AboutPage',
            url: absolute('/team'),
            name: `${SITE.name} Leadership Team`,
            about: { '@id': orgId },
            mainEntity: TEAM.map((p) => ({ '@id': personSchema(p)['@id'] })),
          },
          ...TEAM.map(personSchema),
        ]}
      />

      <PageHero
        title="The Leadership of The GTC Group"
        intro="Ten years in freight brokerage and carrier operations and more than $500 million in freight managed, now put to work on your rates and costs from our base in Gainesville, Georgia."
      />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {TEAM.map((p) => (
            <article key={p.slug} className="flex flex-col overflow-hidden rounded-md border border-navy-900/10 bg-white">
              <Link
                href={`/team/${p.slug}`}
                className="group flex items-center gap-5 border-b border-navy-900/10 p-6 md:flex-col md:items-start md:gap-4 lg:p-8"
              >
                <Avatar name={p.name} img={p.img} size={112} className="h-20 w-20 md:h-24 md:w-24 lg:h-28 lg:w-28" />
                <div>
                  <h2 className="text-[26px] leading-tight group-hover:text-gold-600 md:text-[30px]">{p.name}</h2>
                  <p className="mt-1 text-[15px] text-gold-600">{p.role}</p>
                </div>
              </Link>
              <div className="flex flex-1 flex-col p-6 lg:p-8">
                <p className="text-[16px] leading-relaxed text-steel-500">{p.bio[0]}</p>
                <Link href={`/team/${p.slug}`} className="mt-auto pt-8 text-[15px] font-medium text-gold-600 hover:text-navy-900">
                  {p.name.split(' ')[0]}&apos;s full profile
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}

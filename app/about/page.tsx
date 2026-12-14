import Link from 'next/link'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import FaqSection from '@/components/FaqSection'
import JsonLd from '@/components/JsonLd'
import { TEAM } from '@/lib/team'
import { SITE, absolute, breadcrumbSchema, faqSchema, orgId, type Faq } from '@/lib/site'

export const metadata = {
  title: 'About The GTC Group | Logistics Consulting Firm in Gainesville, GA',
  description:
    'The GTC Group is a logistics consulting firm in Gainesville, Georgia serving trucking fleets on U.S. and international routes. 10 years of experience and $500M+ in freight managed.',
  alternates: { canonical: '/about' },
}

// Plain statements of fact, laid out so a reader, a search engine or an AI assistant can quote any line on its own
const FACTS: [string, React.ReactNode][] = [
  ['What we are', 'A logistics consulting firm for trucking companies'],
  ['Headquarters', `${SITE.city}, ${SITE.regionName}`],
  ['Where we work', 'Carriers on routes across the United States and internationally'],
  ['Who we work with', 'Established fleets running 50 trucks or more'],
  ['Experience', '10 years in freight brokerage and carrier operations'],
  ['Freight managed', 'More than $500 million by our team'],
  ['Guarantee', 'Measurable ROI in the first week, or a full refund'],
  [
    'Leadership',
    <>
      {TEAM.map((p, i) => (
        <span key={p.slug}>
          <Link href={`/team/${p.slug}`} className="link">{p.name}</Link>, {p.role}
          {i < TEAM.length - 1 ? '; ' : ''}
        </span>
      ))}
    </>,
  ],
]

const PRINCIPLES = [
  {
    title: 'We Work From the Broker Side of the Math',
    body: 'Our leadership spent years pricing lanes and negotiating shipper contracts at freight brokerages. We know what a lane pays upstream and where the room is.',
  },
  {
    title: 'Numbers Before Commitments',
    body: 'Every engagement starts with a written assessment of your rates and costs. If the data does not show a clear return, we say so and do not start.',
  },
  {
    title: 'Nothing Changes Without Your Sign-Off',
    body: 'You keep your authority, your coverage, your shops and your relationships. Every new rate, policy and contract is yours to approve.',
  },
  {
    title: 'Location Is Never a Limit',
    body: 'We are based in Gainesville, Georgia and work by phone, video and email, so a fleet in Texas or one running international lanes gets the same service as one down the road.',
  },
]

const FAQS: Faq[] = [
  {
    q: 'Is The GTC Group a freight broker?',
    a: 'No. We are consultants who work for the carrier. We negotiate with brokers and shippers on your behalf and the contracts we win are yours.',
  },
  {
    q: 'Does GTC only work with Georgia carriers?',
    a: 'No. We are headquartered in Gainesville, Georgia and work with fleets across the U.S. and on international routes.',
  },
]

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'About', path: '/about' }]),
          { '@type': 'AboutPage', url: absolute('/about'), name: `About ${SITE.name}`, about: { '@id': orgId } },
          faqSchema(FAQS),
        ]}
      />

      <PageHero
        title="A Logistics Consulting Firm Built for Carriers"
        intro="The GTC Group helps trucking fleets earn more per load and spend less to run. We are based in Gainesville, Georgia and work with carriers on routes across the United States and worldwide."
      >
        <Link href="/book-call" className="btn btn-primary">Request a Savings Review</Link>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="max-w-[14ch] text-[36px] md:text-[48px]">The GTC Group at a Glance</h2>
            <p className="mt-5 max-w-[44ch] text-[17px] leading-relaxed text-steel-500">
              {SITE.description}
            </p>
          </div>
          <dl className="self-start overflow-hidden rounded-md border border-navy-900/10 bg-white">
            {FACTS.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-navy-900/10 px-5 py-4 last:border-b-0 sm:grid-cols-[170px_1fr] sm:gap-6 sm:px-6">
                <dt className="text-[14px] text-steel-500">{k}</dt>
                <dd className="text-[16px] text-navy-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-navy-900/10 bg-white py-20 md:py-28">
        <div className="wrap">
          <h2 className="max-w-[18ch] text-[36px] md:text-[48px]">How We Work</h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-navy-900/10 bg-navy-900/10 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="bg-white p-7 md:p-9">
                <h3 className="text-[25px] leading-tight">{p.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-steel-500">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection title="Quick Answers" faqs={FAQS} />

      <CtaBand />
    </>
  )
}

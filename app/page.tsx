import Link from 'next/link'
import FleetEstimator from '@/components/FleetEstimator'
import CtaBand from '@/components/CtaBand'
import FaqSection from '@/components/FaqSection'
import JsonLd from '@/components/JsonLd'
import { RouteLine } from '@/components/PageHero'
import Avatar from '@/components/Avatar'
import { TEAM } from '@/lib/team'
import { faqSchema, type Faq } from '@/lib/site'

export const metadata = {
  alternates: { canonical: '/' },
}

const CREDENTIALS = [
  { value: '$500M+', label: 'Freight managed by our team' },
  { value: '10 Years', label: 'In freight brokerage and carrier operations' },
  { value: '$3K to $8K', label: 'Typical savings per truck, per year' },
  { value: 'Week One', label: 'Measurable ROI, or a full refund' },
]

// Each service is stated as the outcome first, then how we get it
const SERVICES = [
  {
    outcome: 'Higher Rates on Your Current Lanes',
    service: 'Lane rate renegotiation',
    href: '/services/revenue-growth',
    how: 'Send us your lane sheet. We renegotiate every lane with the broker or shipper on it, using current market rates and the margin we know they are making. You approve each new rate.',
    result: '15 to 25%',
    resultLabel: 'More revenue on renegotiated lanes',
  },
  {
    outcome: 'More Freight Without a Broker',
    service: 'Direct shipper contracts',
    href: '/services/revenue-growth#shippers',
    how: 'Our sales team finds shippers on the lanes you already run, negotiates contract rates and hands you the relationship. You approve every deal before a truck moves.',
    result: '50 to 70%',
    resultLabel: 'Less dependence on brokers',
  },
  {
    outcome: 'Lower Insurance, Fuel and Maintenance',
    service: 'Pooled purchasing',
    href: '/services/cost-reduction',
    how: 'We combine the buying volume of every carrier we work with and negotiate as one buyer, so your fleet gets the pricing tier of a much larger one. Same coverage, same shops.',
    result: '$3K to $8K',
    resultLabel: 'Saved per truck, per year',
  },
]

const PROCESS = [
  { when: 'Day 1', title: 'Savings Review Call', body: 'Thirty minutes on your fleet, your lanes, your broker and shipper mix and what is costing you the most.' },
  { when: 'Within 24 Hours', title: 'Written Assessment', body: 'We go through your rate sheets, policies, fuel spend and contracts and send the gaps, in dollars.' },
  { when: 'By Day 7', title: 'First Changes in Place', body: 'Renegotiations and cost changes start, and the week-one guarantee clock starts with them.' },
  { when: 'Ongoing', title: 'Advisory', body: 'New lanes, new shipper contracts and policy renewals handled as your fleet grows.' },
]

const FAQS: Faq[] = [
  {
    q: 'What does The GTC Group do?',
    a: 'The GTC Group is a logistics consulting firm that helps trucking companies earn more per load and spend less to run. We renegotiate lane rates with brokers and shippers, win direct shipper contracts, and lower insurance, fuel and maintenance costs through pooled purchasing.',
  },
  {
    q: 'Where is The GTC Group located?',
    a: 'We are based in Gainesville, Georgia, and work with carriers across the United States and on international routes. Engagements run by phone, video and email, so where your trucks are based is never a limit.',
  },
  {
    q: 'What size fleets do you work with?',
    a: 'Our work is built for established fleets running 50 trucks or more. At that size, a few points on lane rates and a lower per-truck cost on insurance, fuel and maintenance add up to six or seven figures a year.',
  },
  {
    q: 'How much can a fleet save?',
    a: 'Typical savings are $3,000 to $8,000 per truck per year on insurance, fuel and maintenance. Renegotiated lanes typically pay 15 to 25% more. For a 60-truck fleet, the cost side alone comes to $180,000 to $480,000 a year.',
  },
  {
    q: 'How does lane rate renegotiation work?',
    a: 'You send your current lane sheet. We call the broker or shipper on each lane and negotiate against current market data and the margin we know they are making. Nothing changes without your sign-off, and your freight and relationships stay as they are.',
  },
  {
    q: 'Do I have to join a co-op or give up my authority?',
    a: 'No. You keep your own authority, your own policies and your own shops. We negotiate with combined volume on your behalf, and the contracts and shipper relationships we build are yours.',
  },
  {
    q: 'How much does GTC cost?',
    a: 'Fees are set per fleet after the assessment, based on fleet size and the work involved. You see the fee and the projected return before you agree, and if the first week does not return at least the fee, you get a full refund.',
  },
  {
    q: 'How do I get started?',
    a: 'Request a savings review on this site or call (770) 533-2544. We call you within one business day, and you get a written assessment of your rates and costs within 24 hours of the call.',
  },
]

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />

      {/* Hero: the outcome in the headline, the entity statement in the first paragraph */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <RouteLine className="pointer-events-none absolute -left-10 bottom-0 h-[260px] w-[860px] opacity-50" />
        <div className="wrap relative grid gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:py-24">
          <div>
            <h1 className="max-w-[15ch] text-[42px] text-white sm:text-[56px] lg:text-[64px]">
              Higher Lane Rates and Lower Costs for Trucking Fleets
            </h1>
            <p className="mt-6 max-w-[54ch] text-[17px] leading-relaxed text-white/70 md:text-[19px]">
              The GTC Group is a logistics consulting firm in Gainesville, Georgia. We renegotiate your lane rates, win you direct shipper contracts and cut your insurance, fuel and maintenance costs. For fleets of 50 trucks and up, on routes across the U.S. and worldwide.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book-call" className="btn btn-primary">Request a Savings Review</Link>
              <Link href="#process" className="btn btn-secondary bg-navy-900">How It Works</Link>
            </div>
          </div>
          <FleetEstimator />
        </div>
      </section>

      {/* Credentials */}
      <section className="border-b border-navy-900/10 bg-cream-50">
        <div className="wrap">
          <dl className="grid grid-cols-2 gap-px bg-navy-900/10 lg:grid-cols-4">
            {CREDENTIALS.map((c) => (
              <div key={c.label} className="bg-cream-50 px-4 py-8 sm:px-8 md:py-10">
                <dt className="sr-only">{c.label}</dt>
                <dd>
                  <span className="num block font-display text-[32px] leading-none text-navy-900 sm:text-[40px]">{c.value}</span>
                  <span className="mt-2 block text-[14px] text-steel-500">{c.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Outcomes as a rate sheet */}
      <section id="services" className="py-20 md:py-28">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <h2 className="max-w-[16ch] text-[38px] md:text-[50px]">Three Places Fleets Leave Money</h2>
            <p className="max-w-[48ch] text-[17px] leading-relaxed text-steel-500 md:justify-self-end">
              Rates set years ago, freight that runs through a broker it doesn&apos;t need to, and costs priced for a smaller operation. We fix all three without changing how you run.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-md border border-navy-900/10 bg-white">
            <div className="hidden grid-cols-[1.1fr_2fr_1fr] gap-8 border-b border-navy-900/10 bg-cream-50 px-8 py-3 text-[13px] text-steel-500 md:grid">
              <span>Outcome</span>
              <span>How we get it</span>
              <span className="text-right">Typical result</span>
            </div>
            {SERVICES.map((s) => (
              <Link
                key={s.outcome}
                href={s.href}
                className="group grid gap-3 border-b border-navy-900/10 px-5 py-7 transition-colors last:border-b-0 hover:bg-cream-50 sm:px-8 md:grid-cols-[1.1fr_2fr_1fr] md:gap-8"
              >
                <div>
                  <h3 className="text-[26px] leading-tight group-hover:text-gold-600">{s.outcome}</h3>
                  <p className="mt-1.5 text-[14px] text-steel-500">{s.service}</p>
                </div>
                <p className="text-[16px] leading-relaxed text-steel-500">{s.how}</p>
                <div className="md:text-right">
                  <span className="num block font-display text-[30px] leading-none text-gold-600">{s.result}</span>
                  <span className="mt-1.5 block text-[13px] text-steel-500">{s.resultLabel}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process: a real sequence, so it gets day markers on a route */}
      <section id="process" className="border-y border-navy-900/10 bg-white py-20 md:py-28">
        <div className="wrap">
          <h2 className="max-w-[18ch] text-[38px] md:text-[50px]">From First Call to First Savings in a Week</h2>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
            <span aria-hidden="true" className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-gold-500/40 md:left-0 md:top-[7px] md:h-px md:w-full" />
            {PROCESS.map((p) => (
              <li key={p.when} className="relative pl-9 md:pl-0 md:pt-10">
                <span aria-hidden="true" className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-[1.5px] border-gold-500 bg-white md:top-0" />
                <span className="text-[14px] font-medium text-gold-600">{p.when}</span>
                <h3 className="mt-1 text-[26px]">{p.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-steel-500">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Guarantee and leadership side by side */}
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-md bg-navy-900 p-8 text-white md:p-12">
            <h2 className="text-[34px] text-white md:text-[42px]">Measurable ROI in Week One, or a Full Refund</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-white/70">
              We review your numbers before we take an engagement. If the data doesn&apos;t show a clear return, we say so and don&apos;t start. When we do start, a return equal to our fee within the first week is guaranteed.
            </p>
            <div className="mt-auto pt-10">
              <Link href="/book-call" className="btn btn-primary">Request a Savings Review</Link>
            </div>
          </div>

          <div className="flex flex-col rounded-md border border-navy-900/10 bg-white p-8 md:p-12">
            <h2 className="text-[34px] md:text-[42px]">Who You&apos;ll Work With</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-steel-500">
              Senior freight brokerage experience leading the negotiations, with operations and technology behind every engagement.
            </p>
            <ul className="mt-8 space-y-5">
              {TEAM.map((p) => (
                <li key={p.slug}>
                  <Link href={`/team/${p.slug}`} className="group flex items-center gap-4">
                    <Avatar name={p.name} img={p.img} size={64} className="h-16 w-16" />
                    <span>
                      <span className="block font-display text-[21px] leading-tight group-hover:text-gold-600">{p.name}</span>
                      <span className="block text-[14px] text-steel-500">{p.role}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/team" className="mt-auto pt-10 text-[15px] font-medium text-gold-600 hover:text-navy-900">
              Meet the team
            </Link>
          </div>
        </div>
      </section>

      <FaqSection title="Questions Fleet Owners Ask Us" faqs={FAQS} tone="white" />

      <CtaBand />
    </>
  )
}

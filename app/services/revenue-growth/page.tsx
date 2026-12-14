import Link from 'next/link'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import FaqSection from '@/components/FaqSection'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema, faqSchema, serviceSchema, type Faq } from '@/lib/site'

export const metadata = {
  title: 'Freight Rate Negotiation and Direct Shipper Contracts for Carriers | The GTC Group',
  description:
    'The GTC Group renegotiates trucking lane rates with brokers and shippers and wins direct shipper contracts for fleets of 50+ trucks. Typical result: 15 to 25% more revenue on renegotiated lanes.',
  alternates: { canonical: '/services/revenue-growth' },
}

const DESCRIPTION =
  'Freight lane rate renegotiation with brokers and shippers, and direct shipper contract acquisition, for trucking fleets running U.S. and international routes.'

const FAQS: Faq[] = [
  {
    q: 'How much can renegotiating lane rates add?',
    a: 'Renegotiated lanes typically pay 15 to 25% more. Most fleets have lanes priced for a market that has since moved, and nobody on the other side calls to raise them.',
  },
  {
    q: 'Will renegotiating rates cost me loads or relationships?',
    a: 'No new rate goes in without your approval, and we negotiate using market data the broker or shipper recognizes. The freight, the trucks and the relationships stay as they are.',
  },
  {
    q: 'What is a direct shipper contract?',
    a: 'A contract to haul freight for a shipper with no broker in between, so the 15 to 25% broker spread stays with your fleet. We find the shippers on your lanes and negotiate the terms. You approve every deal.',
  },
  {
    q: 'What do you need from me to start?',
    a: 'Your current lane sheet: routes, rates, equipment and who you haul for on each lane. The spreadsheet you already keep is enough.',
  },
]

const LANE_STEPS = [
  { when: 'You send', title: 'Your Current Lane Sheet', body: 'Routes, rates, equipment and the broker or shipper on each lane. The spreadsheet you already keep is enough.' },
  { when: 'We call', title: 'Every Broker and Shipper on It', body: 'We negotiate each lane against current market rates and the margin we know the other side is making.' },
  { when: 'You approve', title: 'Each New Rate', body: 'Nothing changes without your sign-off. The freight, the trucks and the relationships stay exactly as they are.' },
]

const SHIPPER_STEPS = [
  { title: 'We Learn Your Network', body: 'Lanes, equipment, capacity and the rate floor you need. We only pursue freight that fits how you already run.' },
  { title: 'We Prospect and Negotiate', body: 'Our sales team contacts shippers on those lanes, negotiates contract rates and handles the back and forth.' },
  { title: 'You Own the Relationship', body: 'The contract and the shipper are yours. You approve every deal before a truck is dispatched.' },
]

const RESULTS = [
  { value: '15 to 25%', label: 'More revenue on renegotiated lanes' },
  { value: '3 to 5', label: 'New dedicated lanes in the first 90 days' },
  { value: '50 to 70%', label: 'Less dependence on brokers' },
  { value: '30 to 40%', label: 'Fewer deadhead miles' },
]

export default function RevenueGrowthPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'Lane Rates and Direct Shipper Contracts', path: '/services/revenue-growth' }]),
          serviceSchema('Freight lane rate renegotiation and direct shipper contracts', DESCRIPTION, '/services/revenue-growth'),
          faqSchema(FAQS),
        ]}
      />
      <PageHero
        title="Better Rates on Your Lanes, and More Freight Without a Broker"
        intro="The GTC Group grows revenue on the trucks you already run in two ways: we renegotiate the rates on your current lanes with brokers and shippers, and we win direct shipper contracts that keep the broker's margin in your business."
      >
        <Link href="/book-call" className="btn btn-primary">Request a Savings Review</Link>
      </PageHero>

      {/* Lane renegotiation */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="max-w-[20ch] text-[36px] md:text-[48px]">Lane Rate Renegotiation</h2>
          <p className="mt-5 max-w-[62ch] text-[17px] leading-relaxed text-steel-500">
            Rates drift. A lane priced two years ago is usually priced for a different market, and nobody on the other side is going to call you about it. Our team has spent years on the brokerage side setting these rates, so we know where the room is.
          </p>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-md border border-navy-900/10 bg-navy-900/10 md:grid-cols-3">
            {LANE_STEPS.map((s) => (
              <li key={s.title} className="bg-white p-7 md:p-8">
                <span className="text-[14px] font-medium text-gold-600">{s.when}</span>
                <h3 className="mt-1 text-[26px] leading-tight">{s.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-steel-500">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The broker math */}
      <section className="border-y border-navy-900/10 bg-white py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="max-w-[18ch] text-[36px] md:text-[48px]">What Broker Margin Costs a 60-Truck Fleet</h2>
            <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-steel-500">
              The spread between what a shipper pays and what you receive never shows up on an invoice, so it rarely gets counted. Here is the math for a typical fleet that moves half its freight through brokers.
            </p>
          </div>
          <div className="overflow-hidden rounded-md border border-navy-900/10">
            <dl className="divide-y divide-navy-900/10 text-[16px]">
              {[
                ['Trucks', '60'],
                ['Revenue per truck, per year', '$200,000'],
                ['Total freight revenue', '$12,000,000'],
                ['Share moving through brokers', '50%'],
                ['Typical broker spread', '15 to 25%'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 px-5 py-3.5 sm:px-6">
                  <dt className="text-steel-500">{k}</dt>
                  <dd className="num text-navy-900">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-1 bg-navy-900 px-5 py-5 text-white sm:flex-row sm:items-baseline sm:justify-between sm:px-6">
              <span className="text-[15px] text-white/70">Margin that never reaches you</span>
              <span className="num font-display text-[30px] text-gold-400">$900,000 to $1.5M a year</span>
            </div>
          </div>
        </div>
      </section>

      {/* Direct shipper contracts */}
      <section id="shippers" className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="max-w-[20ch] text-[36px] md:text-[48px]">Direct Shipper Contracts</h2>
          <p className="mt-5 max-w-[62ch] text-[17px] leading-relaxed text-steel-500">
            We act as your sales team. You keep running freight while we build contract relationships on the lanes you already serve.
          </p>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            <span aria-hidden="true" className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-gold-500/40 md:left-0 md:top-[7px] md:h-px md:w-full" />
            {SHIPPER_STEPS.map((s) => (
              <li key={s.title} className="relative pl-9 md:pl-0 md:pt-10">
                <span aria-hidden="true" className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-[1.5px] border-gold-500 bg-cream-100 md:top-0" />
                <h3 className="text-[26px] leading-tight">{s.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-steel-500">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Results */}
      <section className="pb-20 md:pb-28">
        <div className="wrap">
          <h2 className="text-[30px] md:text-[36px]">Typical Engagement Results</h2>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-navy-900/10 bg-navy-900/10 lg:grid-cols-4">
            {RESULTS.map((r) => (
              <div key={r.label} className="bg-white px-5 py-7 sm:px-7">
                <dt className="sr-only">{r.label}</dt>
                <dd>
                  <span className="num block font-display text-[32px] leading-none text-gold-600 sm:text-[38px]">{r.value}</span>
                  <span className="mt-2 block text-[14px] text-steel-500">{r.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FaqSection title="Lane Rate Questions" faqs={FAQS} tone="white" />

      <CtaBand title="Send Us Your Lane Sheet" body="Bring your current lanes to a 30-minute call. We show you which ones are underpriced and what direct contracts could replace." />
    </>
  )
}

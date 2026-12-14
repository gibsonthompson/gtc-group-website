import Link from 'next/link'
import FleetEstimator from '@/components/FleetEstimator'
import CtaBand from '@/components/CtaBand'
import { RouteLine } from '@/components/PageHero'
import Avatar from '@/components/Avatar'
import { TEAM } from '@/lib/team'

const CREDENTIALS = [
  { value: '$500M+', label: 'Freight managed by our team' },
  { value: '10 Years', label: 'Of industry experience' },
  { value: '$3K to $8K', label: 'Saved per truck, per year' },
  { value: 'Week One', label: 'ROI, or a full refund' },
]

const SERVICES = [
  {
    name: 'Lane Rate Renegotiation',
    href: '/services/revenue-growth',
    what: 'You send us your current lane sheet. We call every broker and shipper on it and renegotiate each rate using current market data. No new lanes and no disruption to your operation.',
    result: '15 to 25%',
    resultLabel: 'More revenue on renegotiated lanes',
  },
  {
    name: 'Direct Shipper Contracts',
    href: '/services/revenue-growth#shippers',
    what: 'Our sales team finds shippers on the lanes you already run, negotiates contract rates and hands you the relationship. You approve every deal before freight moves.',
    result: '50 to 70%',
    resultLabel: 'Less dependence on brokers',
  },
  {
    name: 'Insurance, Fuel and Maintenance',
    href: '/services/cost-reduction',
    what: 'We pool purchasing volume across our carriers and negotiate as one buyer, so your trucks get the pricing tier of a much larger fleet. Same coverage, lower cost.',
    result: '$3K to $8K',
    resultLabel: 'Saved per truck, per year',
  },
]

const PROCESS = [
  { when: 'Day 1', title: 'Consultation', body: 'A 30-minute call on your fleet, lanes, broker and shipper mix, and current costs.' },
  { when: 'Within 24 Hours', title: 'Assessment', body: 'We review your rate sheets, insurance policies, fuel spend and contracts, and send you the gaps in writing.' },
  { when: 'By Day 7', title: 'First Changes in Place', body: 'Renegotiations and cost changes start. This is when the week-one guarantee clock begins.' },
  { when: 'Ongoing', title: 'Advisory', body: 'Continued lane work, new shipper contracts and renewals handled as your fleet grows.' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero: the estimator is the centerpiece */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <RouteLine className="pointer-events-none absolute -left-10 bottom-0 h-[260px] w-[860px] opacity-50" />
        <div className="wrap relative grid gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:py-24">
          <div>
            <h1 className="max-w-[14ch] text-[44px] text-white sm:text-[58px] lg:text-[68px]">
              Better Rates on the Freight You Already Haul
            </h1>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-white/70 md:text-[19px]">
              The GTC Group renegotiates your lane rates with brokers and shippers, lowers insurance, fuel and maintenance costs through pooled purchasing, and builds direct shipper contracts. Built for fleets of 50 trucks and up.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book-call" className="btn btn-primary">Book a Consultation</Link>
              <Link href="#process" className="btn btn-secondary bg-navy-900">How an Engagement Works</Link>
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

      {/* Services as a rate sheet */}
      <section id="services" className="py-20 md:py-28">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <h2 className="max-w-[16ch] text-[38px] md:text-[50px]">Where We Find the Money in Your Operation</h2>
            <p className="max-w-[48ch] text-[17px] leading-relaxed text-steel-500 md:justify-self-end">
              Most fleets leave margin in three places: rates set years ago, freight that runs through brokers it doesn&apos;t need to, and costs priced for a smaller operation.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-md border border-navy-900/10 bg-white">
            <div className="hidden grid-cols-[1.1fr_2fr_1fr] gap-8 border-b border-navy-900/10 bg-cream-50 px-8 py-3 text-[13px] text-steel-500 md:grid">
              <span>Service</span>
              <span>What we do</span>
              <span className="text-right">Typical result</span>
            </div>
            {SERVICES.map((s) => (
              <Link
                key={s.name}
                href={s.href}
                className="group grid gap-3 border-b border-navy-900/10 px-5 py-7 transition-colors last:border-b-0 hover:bg-cream-50 sm:px-8 md:grid-cols-[1.1fr_2fr_1fr] md:gap-8"
              >
                <h3 className="text-[26px] leading-tight group-hover:text-gold-600">{s.name}</h3>
                <p className="text-[16px] leading-relaxed text-steel-500">{s.what}</p>
                <div className="md:text-right">
                  <span className="num block font-display text-[30px] leading-none text-gold-600">{s.result}</span>
                  <span className="mt-1.5 block text-[13px] text-steel-500">{s.resultLabel}</span>
                </div>
              </Link>
            ))}
          </div>

          <Link
            href="/services/brand-marketing"
            className="mt-4 flex flex-col gap-1 rounded-md border border-dashed border-navy-900/20 px-5 py-5 transition-colors hover:border-gold-500 sm:flex-row sm:items-center sm:justify-between sm:px-8"
          >
            <span>
              <span className="font-medium text-navy-900">Also included: carrier websites and Google Business Profiles.</span>{' '}
              <span className="text-steel-500">Shippers and brokers check you online before they award freight.</span>
            </span>
            <span className="shrink-0 text-[15px] font-medium text-gold-600">See what we build</span>
          </Link>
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
              We review your numbers before we take an engagement. If the data doesn&apos;t show a clear return, we tell you so and don&apos;t start. When we do start, a return equal to our fee within the first week is guaranteed.
            </p>
            <div className="mt-auto pt-10">
              <Link href="/book-call" className="btn btn-primary">Book a Consultation</Link>
            </div>
          </div>

          <div className="flex flex-col rounded-md border border-navy-900/10 bg-white p-8 md:p-12">
            <h2 className="text-[34px] md:text-[42px]">Who You&apos;ll Work With</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-steel-500">
              Senior brokerage experience leading the advisory work, with operations and technology behind every engagement.
            </p>
            <ul className="mt-8 space-y-5">
              {TEAM.map((p) => (
                <li key={p.name} className="flex items-center gap-4">
                  <Avatar name={p.name} img={p.img} size={64} className="h-16 w-16" />
                  <span>
                    <span className="block font-display text-[21px] leading-tight">{p.name}</span>
                    <span className="block text-[14px] text-steel-500">{p.role}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/team" className="mt-auto pt-10 text-[15px] font-medium text-gold-600 hover:text-navy-900">
              Meet the team
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

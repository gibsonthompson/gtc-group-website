import Link from 'next/link'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'

export const metadata = {
  title: 'Insurance, Fuel and Maintenance Cost Reduction | The GTC Group',
  description:
    'Pooled purchasing across our carrier network gets your fleet the pricing tier of a much larger operation on insurance, fuel and maintenance.',
}

const ROWS = [
  {
    name: 'Insurance',
    detail: 'Liability, cargo and physical damage placed at fleet-tier rates through underwriters, not a local agent. Same limits and deductibles.',
    basis: '15 to 25% off a $14,000 premium',
    low: 2100,
    high: 3500,
  },
  {
    name: 'Fuel',
    detail: 'Discounted fuel cards accepted at thousands of locations nationwide, priced on the network’s combined volume.',
    basis: '$0.10 to $0.15 a gallon on 15,400 gallons',
    low: 1540,
    high: 2310,
  },
  {
    name: 'Maintenance',
    detail: 'Preferred labor and parts pricing at repair shops and tire dealers in the network, with fleet-account scheduling.',
    basis: '5 to 12% off $12,000 a year',
    low: 600,
    high: 1440,
  },
]

const usd = (n: number) => '$' + n.toLocaleString('en-US')
const LOW = ROWS.reduce((a, r) => a + r.low, 0)
const HIGH = ROWS.reduce((a, r) => a + r.high, 0)
const FLEET = 60

export default function CostReductionPage() {
  return (
    <>
      <PageHero
        title="Large-Fleet Pricing on Insurance, Fuel and Maintenance"
        intro="Vendors price by volume. We combine the purchasing of every carrier we work with and negotiate as one buyer, so your trucks get the tier a much larger fleet would. You keep your authority, your coverage and your shops."
      >
        <Link href="/book-call" className="btn btn-primary">Request a Cost Review</Link>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <h2 className="max-w-[18ch] text-[36px] md:text-[48px]">Where the Savings Come From</h2>
            <p className="max-w-[50ch] text-[17px] leading-relaxed text-steel-500 md:justify-self-end">
              Per-truck figures, with the assumptions shown. Your real numbers come from your current policies, fuel reports and shop invoices.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-md border border-navy-900/10 bg-white">
            <div className="hidden grid-cols-[1fr_2fr_1.3fr_1fr] gap-6 border-b border-navy-900/10 bg-cream-50 px-8 py-3 text-[13px] text-steel-500 md:grid">
              <span>Category</span>
              <span>What we negotiate</span>
              <span>Basis</span>
              <span className="text-right">Saved per truck</span>
            </div>
            {ROWS.map((r) => (
              <div key={r.name} className="grid gap-2 border-b border-navy-900/10 px-5 py-6 sm:px-8 md:grid-cols-[1fr_2fr_1.3fr_1fr] md:gap-6">
                <h3 className="text-[26px] leading-tight">{r.name}</h3>
                <p className="text-[16px] leading-relaxed text-steel-500">{r.detail}</p>
                <p className="text-[14px] text-steel-500 md:text-[15px]">{r.basis}</p>
                <p className="num font-display text-[24px] text-gold-600 md:text-right">
                  {usd(r.low)} to {usd(r.high)}
                </p>
              </div>
            ))}
            <div className="grid gap-4 bg-navy-900 px-5 py-6 text-white sm:px-8 md:grid-cols-2 md:items-baseline">
              <div className="flex items-baseline justify-between gap-4 md:block">
                <span className="text-[15px] text-white/65">Per truck, per year</span>
                <span className="num block font-display text-[28px] text-white md:mt-1">{usd(LOW)} to {usd(HIGH)}</span>
              </div>
              <div className="flex items-baseline justify-between gap-4 md:block md:text-right">
                <span className="text-[15px] text-white/65">For a {FLEET}-truck fleet</span>
                <span className="num block font-display text-[28px] text-gold-400 md:mt-1">{usd(LOW * FLEET)} to {usd(HIGH * FLEET)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-navy-900/10 bg-white py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="max-w-[16ch] text-[36px] md:text-[48px]">Why Size Sets the Price</h2>
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-steel-500">
            <p>
              Underwriters, fuel networks and repair chains all run tiered pricing. The safety record and the coverage can be identical, and a 60-truck fleet still pays more than a 600-truck fleet because it brings less volume to the table.
            </p>
            <p>
              Our carriers negotiate together. The vendor sees the combined volume, and each carrier gets the pricing that volume earns. There is no co-op to join and nothing changes about how you run your trucks.
            </p>
          </div>
        </div>
      </section>

      <CtaBand title="See What Your Fleet Should Be Paying" body="Bring your current policy, a recent fuel report and a few shop invoices. We show you the gap on the call." />
    </>
  )
}

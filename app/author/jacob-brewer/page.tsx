import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata = {
  title: 'Jacob Brewer, President & CEO | The GTC Group',
  description: 'Jacob Brewer leads The GTC Group, a carrier advisory firm for established trucking fleets. Background in senior freight brokerage roles.',
  openGraph: {
    title: 'Jacob Brewer, President & CEO | The GTC Group',
    description: 'Carrier advisory: lane rate negotiation, pooled purchasing and direct shipper contracts.',
    type: 'profile',
    url: 'https://www.globaltransportconsultinggroup.com/author/jacob-brewer',
  },
}

const EXPERTISE = [
  'Lane rate negotiation',
  'Freight brokerage pricing',
  'Direct shipper contracts',
  'Trucking insurance',
  'Fleet fuel programs',
  'Fleet cost structure',
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Jacob Brewer',
  jobTitle: 'President & CEO',
  worksFor: { '@type': 'Organization', name: 'The GTC Group', url: 'https://www.globaltransportconsultinggroup.com' },
  url: 'https://www.globaltransportconsultinggroup.com/author/jacob-brewer',
  image: 'https://www.globaltransportconsultinggroup.com/team/team-1.png',
  description: 'President & CEO of The GTC Group, a carrier advisory firm. Background in senior freight brokerage roles.',
  knowsAbout: EXPERTISE,
}

export default function JacobBrewerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-navy-900 text-white">
        <div className="wrap grid gap-10 py-16 md:grid-cols-[auto_1fr] md:items-center md:py-24">
          <Image src="/team/team-1.png" alt="Jacob Brewer" width={320} height={320} priority className="h-40 w-40 rounded-full object-cover md:h-52 md:w-52" />
          <div>
            <h1 className="text-[44px] text-white md:text-[60px]">Jacob Brewer</h1>
            <p className="mt-1 text-[17px] text-gold-400">President & CEO, The GTC Group</p>
            <p className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-white/70">
              Jacob comes from senior roles at nationally ranked freight brokerages. He leads GTC&apos;s advisory practice and the sales team that builds direct shipper contracts for our carriers, and writes about fleet economics, lane pricing and operating costs.
            </p>
            <div className="mt-6 grid max-w-[560px] grid-cols-2 gap-2 sm:grid-cols-3">
              {EXPERTISE.map((e) => (
                <span key={e} className="rounded-full border border-white/15 px-3 py-1.5 text-center text-[14px] text-white/80">{e}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[52ch] text-[17px] text-steel-500">Jacob&apos;s articles are published in Insights.</p>
          <Link href="/blog" className="btn btn-outline">Read Insights</Link>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

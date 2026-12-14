import Link from 'next/link'
import Logo from '@/components/Logo'

const COLUMNS = [
  {
    title: 'Services',
    links: [
      { href: '/services/revenue-growth', label: 'Lane Rates' },
      { href: '/services/cost-reduction', label: 'Operating Costs' },
      { href: '/services/brand-marketing', label: 'Carrier Websites' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/team', label: 'Team' },
      { href: '/blog', label: 'Insights' },
      { href: '/book-call', label: 'Request a Savings Review' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:py-20">
        <div className="col-span-2 max-w-[320px] md:col-span-1">
          <Logo size="lg" />
          <p className="mt-6 text-[15px] leading-relaxed text-white/55">
            Logistics consulting for trucking fleets: lane rate negotiation, direct shipper contracts and lower insurance, fuel and maintenance costs.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 className="font-body text-[14px] font-medium text-gold-400">{col.title}</h2>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] text-white/65 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="col-span-2 md:col-span-1">
          <h2 className="font-body text-[14px] font-medium text-gold-400">Contact</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li className="text-white/65">
              Gainesville, Georgia
              <span className="block text-white/45">Serving routes across the U.S. and worldwide</span>
            </li>
            <li>
              <a href="tel:7705332544" className="num text-white/65 transition-colors hover:text-white">(770) 533-2544</a>
            </li>
            <li>
              <a href="mailto:jbrewer@gtcadvisers.com" className="break-all text-white/65 transition-colors hover:text-white">
                jbrewer@gtcadvisers.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.07]">
        <div className="wrap flex flex-col gap-3 py-6 text-[13px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} The GTC Group. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

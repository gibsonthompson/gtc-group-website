'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Logo from '@/components/Logo'

const NAV = [
  { href: '/services/revenue-growth', label: 'Lane Rates' },
  { href: '/services/cost-reduction', label: 'Operating Costs' },
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
  { href: '/blog', label: 'Insights' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Close the menu whenever the route changes
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-navy-900/95 backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between md:h-[80px]">
        <Link href="/" aria-label="The GTC Group home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Main">
          {NAV.map((item) => {
            const active = pathname?.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] transition-colors ${active ? 'text-gold-400' : 'text-white/70 hover:text-white'}`}
              >
                {item.label}
              </Link>
            )
          })}
          <Link href="/book-call" className="btn btn-primary !min-h-[44px] !px-5 !text-[14px]">
            Request a Savings Review
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 top-0 h-[1.5px] w-6 bg-white transition-transform duration-200 ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
            <span className={`absolute bottom-0 left-0 h-[1.5px] w-6 bg-white transition-transform duration-200 ${open ? '-translate-y-[5.5px] -rotate-45' : ''}`} />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 bottom-0 top-[72px] bg-navy-900 transition-opacity duration-200 lg:hidden ${
          open ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <nav className="wrap flex h-full flex-col pb-10 pt-4" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-white/[0.08] py-5 font-display text-[28px] text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/services/brand-marketing" className="border-b border-white/[0.08] py-5 font-display text-[28px] text-white">
            Carrier Websites
          </Link>
          <div className="mt-auto space-y-3">
            <Link href="/book-call" className="btn btn-primary w-full">
              Request a Savings Review
            </Link>
            <a href="tel:7705332544" className="btn btn-secondary w-full">
              Call (770) 533-2544
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

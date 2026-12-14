'use client'

import Link from 'next/link'
import { useId, useState } from 'react'

const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US')
const digits = (s: string) => s.replace(/[^\d]/g, '').slice(0, 9)

// Rounds a dollar figure to something readable: $184,000 instead of $183,650
function roundish(n: number) {
  if (n >= 1_000_000) return Math.round(n / 10_000) * 10_000
  if (n >= 100_000) return Math.round(n / 1_000) * 1_000
  return Math.round(n / 100) * 100
}

export default function FleetEstimator() {
  const id = useId()
  const [trucks, setTrucks] = useState('60')
  const [revenue, setRevenue] = useState('200000')

  const t = Number(trucks) || 0
  const r = Number(revenue) || 0
  const total = t * r
  const perPoint = total * 0.01
  const costLow = t * 3000
  const costHigh = t * 8000
  const ready = t > 0 && r > 0

  const bookHref = t > 0 ? `/book-call?trucks=${t}` : '/book-call'

  return (
    <div className="rounded-md border border-white/10 bg-navy-800/80 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur-sm">
      <div className="flex items-baseline justify-between border-b border-white/10 px-5 py-4 sm:px-6">
        <h2 className="font-display text-[22px] text-white">Your Fleet, Priced Out</h2>
        <span className="text-[13px] text-white/45">Annual estimate</span>
      </div>

      <div className="grid grid-cols-2 gap-3 px-5 pt-5 sm:px-6">
        <label htmlFor={`${id}-t`} className="block">
          <span className="mb-1.5 block text-[13px] text-white/60">Trucks in your fleet</span>
          <input
            id={`${id}-t`}
            inputMode="numeric"
            autoComplete="off"
            value={trucks}
            onChange={(e) => setTrucks(digits(e.target.value).slice(0, 5))}
            className="num h-12 w-full rounded-[3px] border border-white/15 bg-navy-950/60 px-3 text-[20px] text-white outline-none focus:border-gold-500"
          />
        </label>
        <label htmlFor={`${id}-r`} className="block">
          <span className="mb-1.5 block text-[13px] text-white/60">Revenue per truck</span>
          <span className="relative block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-white/40">$</span>
            <input
              id={`${id}-r`}
              inputMode="numeric"
              autoComplete="off"
              value={r ? r.toLocaleString('en-US') : ''}
              onChange={(e) => setRevenue(digits(e.target.value))}
              className="num h-12 w-full rounded-[3px] border border-white/15 bg-navy-950/60 pl-7 pr-3 text-[20px] text-white outline-none focus:border-gold-500"
            />
          </span>
        </label>
      </div>

      <dl className="mt-5 divide-y divide-white/[0.08] border-t border-white/10" aria-live="polite">
        <div className="flex items-baseline justify-between gap-4 px-5 py-3.5 sm:px-6">
          <dt className="text-[14px] text-white/60">Freight revenue</dt>
          <dd className="num text-[17px] text-white">{ready ? usd(total) : '-'}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 px-5 py-3.5 sm:px-6">
          <dt className="text-[14px] text-white/60">Each 1% we add to your rates</dt>
          <dd className="num text-[17px] text-white">{ready ? `+${usd(roundish(perPoint))}` : '-'}</dd>
        </div>
        <div className="px-5 py-4 sm:px-6">
          <dt className="text-[14px] text-white/60">Insurance, fuel and maintenance savings</dt>
          <dd className="num mt-1.5 font-display text-[30px] leading-tight text-gold-400 sm:text-[34px]">
            {t > 0 ? `${usd(roundish(costLow))} to ${usd(roundish(costHigh))}` : '-'}
          </dd>
        </div>
      </dl>

      <div className="border-t border-white/10 px-5 py-5 sm:px-6">
        <Link href={bookHref} className="btn btn-primary w-full">
          Review These Numbers With Us
        </Link>
        <p className="mt-3 text-[12.5px] leading-snug text-white/45">
          Savings use the $3,000 to $8,000 per truck our carriers typically see. Your actual figures come from your own policies and rate sheets.
        </p>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { FLEET_SIZES } from '@/lib/fleet'

// What the fleet owner wants out of the call. Multi-select, shown as chips.
const GOALS = ['Higher Lane Rates', 'Lower Insurance', 'Lower Fuel Costs', 'Lower Maintenance', 'Direct Shipper Freight', 'A Carrier Website']
const CALL_TIMES = ['Morning', 'Afternoon', 'Anytime']

const chip = (on: boolean, dark = true) =>
  `min-h-[44px] rounded-[3px] border px-3 py-2 text-[14px] leading-tight transition-colors ${
    on
      ? dark
        ? 'border-navy-900 bg-navy-900 text-white'
        : 'border-gold-500 bg-gold-500 text-navy-950'
      : 'border-navy-900/15 text-navy-900 hover:border-navy-900/40'
  }`

export default function BookingForm({ initialFleetSize = '' }: { initialFleetSize?: string }) {
  const [goals, setGoals] = useState<string[]>([])
  const [fleetSize, setFleetSize] = useState(initialFleetSize)
  const [callTime, setCallTime] = useState('Anytime')
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const toggleGoal = (g: string) => setGoals((cur) => (cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g]))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!goals.length) return setError('Pick at least one thing you want to improve.')
    if (!fleetSize) return setError('Pick your fleet size.')
    setSending(true)
    setError('')
    try {
      const res = await fetch('/api/book-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, goals, fleetSize, preferredTime: callTime }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Your request did not go through.')
      setSent(true)
    } catch (err) {
      setError(`${err instanceof Error ? err.message : 'Your request did not go through.'} Try again, or call (770) 533-2544.`)
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <div className="rounded-md border border-navy-900/10 bg-white p-8 md:p-10">
        <h2 className="text-[34px]">Savings Review Requested</h2>
        <p className="mt-3 text-[17px] leading-relaxed text-steel-500">
          We&apos;ll call {form.phone} {callTime === 'Anytime' ? 'within one business day' : `in the ${callTime.toLowerCase()}, within one business day`} to go over {goals.length === 1 ? goals[0].toLowerCase() : 'your goals'} for {form.company}.
        </p>
        <p className="mt-4 text-[15px] text-steel-500">
          To get specific numbers on the call, have your current lane sheet, insurance declarations page and a recent fuel report handy.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="min-w-0 rounded-md border border-navy-900/10 bg-white p-5 sm:p-8">
      <fieldset className="min-w-0">
        <legend className="field-label">What do you want to improve? <span className="font-normal text-steel-400">(pick any)</span></legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {GOALS.map((g) => {
            const on = goals.includes(g)
            return (
              <button key={g} type="button" onClick={() => toggleGoal(g)} aria-pressed={on} className={chip(on, false)}>
                {g}
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="mt-6 min-w-0">
        <legend className="field-label">Fleet size</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {FLEET_SIZES.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => setFleetSize(s)}
              aria-pressed={s === fleetSize}
              className={`${chip(s === fleetSize)} ${i === FLEET_SIZES.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">Your name</span>
          <input required value={form.name} onChange={set('name')} className="field" autoComplete="name" />
        </label>
        <label className="block">
          <span className="field-label">Company</span>
          <input required value={form.company} onChange={set('company')} className="field" autoComplete="organization" />
        </label>
        <label className="block">
          <span className="field-label">Phone</span>
          <input required type="tel" value={form.phone} onChange={set('phone')} className="field" autoComplete="tel" />
        </label>
        <label className="block">
          <span className="field-label">Email</span>
          <input required type="email" value={form.email} onChange={set('email')} className="field" autoComplete="email" />
        </label>
      </div>

      <fieldset className="mt-6 min-w-0">
        <legend className="field-label">Best time to call <span className="font-normal text-steel-400">(Eastern)</span></legend>
        <div className="grid grid-cols-3 gap-2">
          {CALL_TIMES.map((t) => (
            <button key={t} type="button" onClick={() => setCallTime(t)} aria-pressed={t === callTime} className={chip(t === callTime)}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      {error && <p className="mt-5 rounded-[3px] bg-red-50 px-4 py-3 text-[15px] text-red-800">{error}</p>}

      <button type="submit" disabled={sending} className="btn btn-primary mt-6 w-full disabled:opacity-50">
        {sending ? 'Sending Your Request' : 'Request My Savings Review'}
      </button>
      <p className="mt-3 text-center text-[14px] text-steel-500">We call within one business day. No obligation.</p>
    </form>
  )
}

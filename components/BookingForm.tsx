'use client'

import { useMemo, useState } from 'react'
import { FLEET_SIZES } from '@/lib/fleet'

const TIMES = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM']

// Office closed: New Year's Day, July 4th, Thanksgiving and the day after, Christmas Eve and Day
function isHoliday(d: Date) {
  const m = d.getMonth() + 1
  const day = d.getDate()
  if ((m === 1 && day === 1) || (m === 7 && day === 4) || (m === 12 && (day === 24 || day === 25))) return true
  if (m === 11) {
    const first = new Date(d.getFullYear(), 10, 1).getDay()
    const thanksgiving = 1 + ((4 - first + 7) % 7) + 21
    if (day === thanksgiving || day === thanksgiving + 1) return true
  }
  return false
}

// Next 10 business days, starting tomorrow
function upcomingDays() {
  const days: Date[] = []
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  while (days.length < 10) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0 && d.getDay() !== 6 && !isHoliday(d)) days.push(new Date(d))
  }
  return days
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export default function BookingForm({ initialFleetSize = '' }: { initialFleetSize?: string }) {
  const days = useMemo(upcomingDays, [])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [fleetSize, setFleetSize] = useState(initialFleetSize)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const chosenDay = days.find((d) => iso(d) === date)
  const missing = !date ? 'Pick a day' : !time ? 'Pick a time' : !fleetSize ? 'Pick your fleet size' : ''

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (missing) {
      setError(`${missing} to schedule your call.`)
      return
    }
    setSending(true)
    setError('')
    try {
      const res = await fetch('/api/book-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, fleetSize, preferredDate: date, preferredTime: time }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'The booking did not go through.')
      setSent(true)
    } catch (err) {
      setError(`${err instanceof Error ? err.message : 'The booking did not go through.'} Try again, or call (770) 533-2544.`)
    } finally {
      setSending(false)
    }
  }

  if (sent && chosenDay) {
    return (
      <div className="rounded-md border border-navy-900/10 bg-white p-8 md:p-10">
        <h2 className="text-[34px]">Your Call Is Scheduled</h2>
        <p className="mt-3 text-[17px] leading-relaxed text-steel-500">
          {chosenDay.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {time} Eastern. We&apos;ll call {form.phone}. A confirmation is on its way to {form.email}.
        </p>
        <p className="mt-4 text-[15px] text-steel-500">
          If you can, have your current lane sheet and insurance declarations page handy.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="min-w-0 rounded-md border border-navy-900/10 bg-white p-5 sm:p-8">
      <fieldset className="min-w-0">
        <legend className="field-label">Day</legend>
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
          {days.map((d) => {
            const value = iso(d)
            const on = value === date
            return (
              <button
                key={value}
                type="button"
                onClick={() => setDate(value)}
                aria-pressed={on}
                className={`flex min-w-0 flex-col items-center rounded-[3px] border py-2 transition-colors sm:py-2.5 ${
                  on ? 'border-navy-900 bg-navy-900 text-white' : 'border-navy-900/15 text-navy-900 hover:border-navy-900/40'
                }`}
              >
                <span className={`text-[12px] ${on ? 'text-white/70' : 'text-steel-500'}`}>
                  {d.toLocaleDateString('en-US', { weekday: 'short' })}
                </span>
                <span className="num font-display text-[22px] leading-tight">{d.getDate()}</span>
                <span className={`text-[12px] ${on ? 'text-white/70' : 'text-steel-500'}`}>
                  {d.toLocaleDateString('en-US', { month: 'short' })}
                </span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="mt-6 min-w-0">
        <legend className="field-label">Time <span className="font-normal text-steel-400">(Eastern)</span></legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-7">
          {TIMES.map((t) => {
            const on = t === time
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTime(t)}
                aria-pressed={on}
                className={`num h-11 rounded-[3px] border text-[14px] transition-colors ${
                  on ? 'border-gold-500 bg-gold-500 text-navy-950' : 'border-navy-900/15 hover:border-navy-900/40'
                }`}
              >
                {t}
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="mt-6 min-w-0">
        <legend className="field-label">Fleet size</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {FLEET_SIZES.map((s, i) => {
            const on = s === fleetSize
            return (
              <button
                key={s}
                type="button"
                onClick={() => setFleetSize(s)}
                aria-pressed={on}
                className={`h-11 rounded-[3px] border text-[14px] transition-colors ${i === FLEET_SIZES.length - 1 ? 'col-span-2 sm:col-span-1' : ''} ${
                  on ? 'border-navy-900 bg-navy-900 text-white' : 'border-navy-900/15 hover:border-navy-900/40'
                }`}
              >
                {s}
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <label className="block">
          <span className="field-label">Name</span>
          <input required value={form.name} onChange={set('name')} className="field" autoComplete="name" />
        </label>
        <label className="block">
          <span className="field-label">Email</span>
          <input required type="email" value={form.email} onChange={set('email')} className="field" autoComplete="email" />
        </label>
        <label className="block">
          <span className="field-label">Phone</span>
          <input required type="tel" value={form.phone} onChange={set('phone')} className="field" autoComplete="tel" />
        </label>
        <label className="block sm:col-span-3">
          <span className="field-label">What should we look at first? <span className="font-normal text-steel-400">(optional)</span></span>
          <textarea rows={3} value={form.message} onChange={set('message')} className="field py-3" placeholder="Lanes you think are underpriced, an insurance renewal coming up, a shipper you want direct" />
        </label>
      </div>

      {error && <p className="mt-5 rounded-[3px] bg-red-50 px-4 py-3 text-[15px] text-red-800">{error}</p>}

      <button type="submit" disabled={sending} className="btn btn-primary mt-6 w-full disabled:opacity-50">
        {sending
          ? 'Scheduling Your Call'
          : chosenDay && time
            ? `Schedule for ${chosenDay.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at ${time}`
            : 'Schedule My Call'}
      </button>
    </form>
  )
}

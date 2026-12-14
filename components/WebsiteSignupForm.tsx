'use client'

import { useState } from 'react'

const EMPTY = { companyName: '', contactName: '', email: '', phone: '', currentWebsite: '', notes: '' }

export default function WebsiteSignupForm() {
  const [form, setForm] = useState(EMPTY)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      const res = await fetch('/api/website-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'The request did not go through.')
      setSent(true)
    } catch (err) {
      setError(`${err instanceof Error ? err.message : 'The request did not go through.'} Try again, or call (770) 533-2544.`)
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <div className="rounded-md border border-navy-900/10 bg-cream-50 p-8">
        <h3 className="text-[30px]">Request Received</h3>
        <p className="mt-3 text-[17px] text-steel-500">
          We&apos;ll reach out to {form.contactName.split(' ')[0] || 'you'} at {form.email} within one business day.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className="block">
        <span className="field-label">Company name</span>
        <input required value={form.companyName} onChange={set('companyName')} className="field" autoComplete="organization" />
      </label>
      <label className="block">
        <span className="field-label">Your name</span>
        <input required value={form.contactName} onChange={set('contactName')} className="field" autoComplete="name" />
      </label>
      <label className="block">
        <span className="field-label">Email</span>
        <input required type="email" value={form.email} onChange={set('email')} className="field" autoComplete="email" />
      </label>
      <label className="block">
        <span className="field-label">Phone</span>
        <input required type="tel" value={form.phone} onChange={set('phone')} className="field" autoComplete="tel" />
      </label>
      <label className="block sm:col-span-2">
        <span className="field-label">Current website <span className="font-normal text-steel-400">(if you have one)</span></span>
        <input value={form.currentWebsite} onChange={set('currentWebsite')} className="field" placeholder="www.yourcompany.com" inputMode="url" />
      </label>
      <label className="block sm:col-span-2">
        <span className="field-label">Anything we should know <span className="font-normal text-steel-400">(optional)</span></span>
        <textarea rows={4} value={form.notes} onChange={set('notes')} className="field py-3" />
      </label>

      {error && <p className="rounded-[3px] bg-red-50 px-4 py-3 text-[15px] text-red-800 sm:col-span-2">{error}</p>}

      <button type="submit" disabled={sending} className="btn btn-primary sm:col-span-2 disabled:opacity-50">
        {sending ? 'Sending Request' : 'Request a Website'}
      </button>
    </form>
  )
}

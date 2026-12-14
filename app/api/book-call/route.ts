import { NextRequest, NextResponse } from 'next/server'
import { supabase, BookingSubmission } from '@/lib/supabase'
import { sendSMS, formatPhoneForTelnyx } from '@/lib/sms'

const clean = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const name = clean(body.name)
    const company = clean(body.company)
    const email = clean(body.email)
    const phone = clean(body.phone, 40)
    const fleetSize = clean(body.fleetSize, 40)
    const preferredTime = clean(body.preferredTime, 40) || 'Anytime'
    const preferredDate = clean(body.preferredDate, 20) || null
    const message = clean(body.message, 2000) || null
    const goals: string[] = Array.isArray(body.goals) ? body.goals.map((g: unknown) => clean(g, 60)).filter(Boolean).slice(0, 10) : []

    if (!name || !email || !phone || !fleetSize) {
      return NextResponse.json({ error: 'Name, email, phone and fleet size are required.' }, { status: 400 })
    }

    const submission: BookingSubmission = {
      name,
      company: company || null,
      email,
      phone,
      fleet_size: fleetSize,
      goals,
      preferred_date: preferredDate,
      preferred_time: preferredTime,
      message,
    }

    const { data, error: dbError } = await supabase.from('gtc_bookings').insert([submission]).select().single()

    if (dbError) {
      console.error('Supabase error:', dbError)
      // Continue anyway: the SMS still alerts the team
    }

    const notificationPhone = process.env.NOTIFICATION_PHONE
    if (notificationPhone) {
      const lines = [
        'New GTC Savings Review Request',
        '',
        `Name: ${name}`,
        company && `Company: ${company}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Fleet: ${fleetSize}`,
        goals.length && `Wants: ${goals.join(', ')}`,
        `Best time: ${preferredTime}`,
        message && `Note: ${message}`,
      ].filter(Boolean)

      await sendSMS({ to: formatPhoneForTelnyx(notificationPhone), message: lines.join('\n') })
    }

    return NextResponse.json({ success: true, message: 'Request received', id: data?.id })
  } catch (error) {
    console.error('Booking API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

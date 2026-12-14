import BookingForm from '@/components/BookingForm'
import { fleetSizeFor } from '@/lib/fleet'

export const metadata = {
  title: 'Book a Consultation | The GTC Group',
  description: 'Schedule a 30-minute call with The GTC Group. We review your lanes, rates and operating costs and show you where the money is.',
}

const AGENDA = [
  { title: 'Your Operation', body: 'Fleet size, lanes, broker and shipper mix, and what is costing you the most right now.' },
  { title: 'Rates and Costs', body: 'A first look at where your lane rates and your insurance, fuel and maintenance spend sit against the market.' },
  { title: 'Specific Next Steps', body: 'Dollar figures and a plan, whether you work with us or not.' },
]

export default function BookCallPage({ searchParams }: { searchParams: { trucks?: string } }) {
  const trucks = Number(searchParams?.trucks) || 0
  const initialFleetSize = fleetSizeFor(trucks)

  return (
    <section className="bg-cream-100">
      <div className="bg-navy-900 text-white">
        <div className="wrap pb-28 pt-14 md:pb-32 md:pt-20">
          <h1 className="max-w-[18ch] text-[40px] text-white sm:text-[52px]">Book a 30-Minute Consultation</h1>
          <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-white/70 md:text-[19px]">
            Pick a time and we&apos;ll call you. No prep required, though a lane sheet or an insurance declarations page makes the call more useful.
          </p>
        </div>
      </div>

      <div className="wrap -mt-20 grid grid-cols-1 gap-10 pb-20 md:-mt-24 md:pb-28 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <BookingForm initialFleetSize={initialFleetSize} />

        <aside className="lg:pt-28">
          <h2 className="text-[28px]">What We Cover</h2>
          <ol className="mt-6 space-y-6">
            {AGENDA.map((a, i) => (
              <li key={a.title} className="flex gap-4">
                <span className="num flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold-500 text-[13px] text-gold-600">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-display text-[21px] leading-tight">{a.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-steel-500">{a.body}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-8 border-t border-navy-900/10 pt-6 text-[15px] text-steel-500">
            Rather talk now? Call <a href="tel:7705332544" className="link num">(770) 533-2544</a>.
          </p>
        </aside>
      </div>
    </section>
  )
}

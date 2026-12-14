import BookingForm from '@/components/BookingForm'
import JsonLd from '@/components/JsonLd'
import { fleetSizeFor } from '@/lib/fleet'
import { breadcrumbSchema } from '@/lib/site'

export const metadata = {
  title: 'Request a Savings Review for Your Fleet | The GTC Group',
  description:
    'Tell us what you want to improve: lane rates, insurance, fuel, maintenance or direct shipper freight. The GTC Group calls within one business day and sends a written assessment within 24 hours of the call.',
  alternates: { canonical: '/book-call' },
}

// A real sequence, so it is numbered
const NEXT = [
  { title: 'We Call You', body: 'Within one business day, at the time you pick. Thirty minutes on your fleet, lanes and costs.' },
  { title: 'You Get a Written Assessment', body: 'Within 24 hours of the call: where your rates and costs sit against the market, in dollars.' },
  { title: 'You Decide', body: 'If the numbers show a clear return, we start. If they do not, we tell you, and you keep the assessment.' },
]

export default function BookCallPage({ searchParams }: { searchParams: { trucks?: string } }) {
  const trucks = Number(searchParams?.trucks) || 0
  const initialFleetSize = fleetSizeFor(trucks)

  return (
    <section className="bg-cream-100">
      <JsonLd data={breadcrumbSchema([{ name: 'Request a Savings Review', path: '/book-call' }])} />

      <div className="bg-navy-900 text-white">
        <div className="wrap pb-28 pt-14 md:pb-32 md:pt-20">
          <h1 className="max-w-[18ch] text-[40px] text-white sm:text-[52px]">Request a Savings Review</h1>
          <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-white/70 md:text-[19px]">
            Tell us what you want to improve and how big your fleet is. We call you back and show you what it is worth in dollars.
          </p>
        </div>
      </div>

      <div className="wrap -mt-20 grid grid-cols-1 gap-10 pb-20 md:-mt-24 md:pb-28 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <BookingForm initialFleetSize={initialFleetSize} />

        <aside className="lg:pt-28">
          <h2 className="text-[28px]">What Happens Next</h2>
          <ol className="mt-6 space-y-6">
            {NEXT.map((a, i) => (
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

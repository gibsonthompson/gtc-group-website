import Link from 'next/link'

export default function CtaBand({
  title = 'Bring Your Lane Sheet to a 30-Minute Call',
  body = 'We go through your current lanes, rates and policies with you and show where the money is. You leave with specific numbers whether you hire us or not.',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="bg-navy-900 text-white">
      <div className="wrap grid gap-8 py-16 md:grid-cols-[1.4fr_1fr] md:items-end md:py-20">
        <div>
          <h2 className="max-w-[20ch] text-[34px] text-white md:text-[44px]">{title}</h2>
          <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-white/65">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
          <Link href="/book-call" className="btn btn-primary">Book a Consultation</Link>
          <a href="tel:7705332544" className="btn btn-secondary num">Call (770) 533-2544</a>
        </div>
      </div>
    </section>
  )
}

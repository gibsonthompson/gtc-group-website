import Link from 'next/link'

export default function CtaBand({
  title = 'Find Out What Your Fleet Is Leaving on the Table',
  body = 'A 30-minute call on your lanes, rates and policies, then a written assessment within 24 hours. You get specific dollar figures whether you hire us or not.',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="bg-navy-900 text-white">
      <div className="wrap grid gap-8 py-16 md:grid-cols-[1.4fr_1fr] md:items-end md:py-20">
        <div>
          <h2 className="max-w-[24ch] text-[34px] text-white md:text-[44px]">{title}</h2>
          <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-white/65">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
          <Link href="/book-call" className="btn btn-primary">Request a Savings Review</Link>
          <a href="tel:7705332544" className="btn btn-secondary num">Call (770) 533-2544</a>
        </div>
      </div>
    </section>
  )
}

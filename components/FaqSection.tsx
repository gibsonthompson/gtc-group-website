import type { Faq } from '@/lib/site'

// Answers are always visible (not collapsed) so readers, search engines and AI assistants all see the full text
export default function FaqSection({ title = 'Common Questions', faqs, tone = 'light' }: { title?: string; faqs: Faq[]; tone?: 'light' | 'white' }) {
  return (
    <section className={`${tone === 'white' ? 'border-y border-navy-900/10 bg-white' : ''} py-20 md:py-28`}>
      <div className="wrap">
        <h2 className="max-w-[18ch] text-[36px] md:text-[48px]">{title}</h2>
        <dl className="mt-12 grid gap-px overflow-hidden rounded-md border border-navy-900/10 bg-navy-900/10 md:grid-cols-2">
          {faqs.map((f, i) => (
            <div
              key={f.q}
              className={`bg-white p-6 sm:p-8 ${faqs.length % 2 === 1 && i === faqs.length - 1 ? 'md:col-span-2' : ''}`}
            >
              <dt className="font-display text-[23px] leading-snug text-navy-900">{f.q}</dt>
              <dd className="mt-3 text-[16px] leading-relaxed text-steel-500">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

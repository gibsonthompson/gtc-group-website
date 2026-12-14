import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Avatar from '@/components/Avatar'
import { TEAM } from '@/lib/team'

export const metadata = {
  title: 'Team | The GTC Group',
  description: 'The leadership of The GTC Group: senior freight brokerage experience, operations and the technology that supports them.',
}

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="The Team Behind Your Numbers"
        intro="Ten years of industry experience and more than $500 million in freight managed, put to work on your rates and costs."
      />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {TEAM.map((p) => (
            <article key={p.name} className="flex flex-col overflow-hidden rounded-md border border-navy-900/10 bg-white">
              <div className="flex items-center gap-5 border-b border-navy-900/10 p-6 md:flex-col md:items-start md:gap-4 lg:p-8">
                <Avatar name={p.name} img={p.img} size={112} className="h-20 w-20 md:h-24 md:w-24 lg:h-28 lg:w-28" />
                <div>
                  <h2 className="text-[26px] leading-tight md:text-[30px]">{p.name}</h2>
                  <p className="mt-1 text-[15px] text-gold-600">{p.role}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 lg:p-8">
                <div className="space-y-4 text-[16px] leading-relaxed text-steel-500">
                  {p.bio.map((b) => <p key={b}>{b}</p>)}
                </div>
                {(p.email || p.tel) && (
                  <div className="mt-auto flex flex-wrap gap-2 pt-8">
                    {p.email && (
                      <a href={`mailto:${p.email}`} className="rounded-full border border-navy-900/15 px-4 py-2 text-[14px] transition-colors hover:border-navy-900">
                        {p.email}
                      </a>
                    )}
                    {p.tel && (
                      <a href={`tel:${p.tel}`} className="num rounded-full border border-navy-900/15 px-4 py-2 text-[14px] transition-colors hover:border-navy-900">
                        {p.phone}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}

import PageHero from '@/components/PageHero'
import WebsiteSignupForm from '@/components/WebsiteSignupForm'
import FaqSection from '@/components/FaqSection'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema, faqSchema, serviceSchema, type Faq } from '@/lib/site'

export const metadata = {
  title: 'Trucking Company Websites and Google Business Profiles | The GTC Group',
  description:
    'Websites for trucking fleets that pass shipper and broker vetting, take quote requests and bring in driver applications. Plus Google Business Profile setup and management.',
  alternates: { canonical: '/services/brand-marketing' },
}

const DESCRIPTION =
  'Websites and Google Business Profiles for trucking companies that pass shipper and broker vetting and bring in quote requests and driver applications.'

const FAQS: Faq[] = [
  {
    q: 'Why does a trucking company need a website?',
    a: 'Shippers and brokers look a carrier up before awarding freight, and fraud screening has made that check stricter. A missing or thin site can cost you a load before anyone calls.',
  },
  {
    q: 'What does a GTC carrier website include?',
    a: 'Shipper quote requests, dedicated lane inquiries, MC and DOT verification details, a broker carrier packet on request, driver applications and a managed Google Business Profile.',
  },
  {
    q: 'Do I need to be a GTC advisory client?',
    a: 'No. Websites are a supporting service. Most clients add one alongside rate and cost work, but any carrier can request one.',
  },
  {
    q: 'How do I get a website started?',
    a: 'Fill in the request form on this page. We come back within one business day with a proposal, scope and timeline built around your fleet.',
  },
]

// Every part of the site has a job: freight in, drivers in, or vetting passed
const BUILDS = [
  { group: 'Freight', color: 'bg-gold-500', title: 'Shipper Quote Requests', body: 'Origin, destination, equipment, weight and frequency, sent straight to your inbox and phone.' },
  { group: 'Freight', color: 'bg-gold-500', title: 'Dedicated Lane Inquiries', body: 'A separate path for shippers who want recurring capacity on a lane, the most valuable request you can get.' },
  { group: 'Vetting', color: 'bg-navy-700', title: 'Verification Details', body: 'MC and DOT numbers, insurance certificate and safety rating, laid out the way shippers and brokers check them.' },
  { group: 'Vetting', color: 'bg-navy-700', title: 'Broker Carrier Packet', body: 'W-9, COI and authority available on request, so setup with a new broker takes minutes instead of an email chain.' },
  { group: 'Drivers', color: 'bg-steel-500', title: 'Driver Applications', body: 'CDL class, experience, endorsements and home base collected up front, for the hiring you are always doing.' },
  { group: 'Drivers', color: 'bg-steel-500', title: 'Google Business Profile', body: 'Set up, verified and kept current, so your company shows up correctly when anyone searches for it.' },
]

export default function BrandMarketingPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'Carrier Websites', path: '/services/brand-marketing' }]),
          serviceSchema('Trucking company websites and Google Business Profiles', DESCRIPTION, '/services/brand-marketing'),
          faqSchema(FAQS),
        ]}
      />
      <PageHero
        title="A Website That Passes the Check Before the Call"
        intro="Shippers and brokers look a carrier up before awarding freight, and fraud screening has made that check stricter. We build and run the site and Google profile that clear it, and turn visitors into quote requests and driver applications."
      >
        <a href="#request" className="btn btn-primary">Request a Website</a>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="max-w-[20ch] text-[36px] md:text-[48px]">Every Page Has a Job</h2>
          <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-steel-500">
            A contact page alone leaves freight and drivers on the table. Each site we build brings in work, brings in drivers, or answers the vetting questions before they are asked.
          </p>

          <div className="mt-8 flex flex-wrap gap-2 text-[13px]">
            {[
              ['bg-gold-500', 'Brings in freight'],
              ['bg-navy-700', 'Passes vetting'],
              ['bg-steel-500', 'Brings in drivers and visibility'],
            ].map(([c, l]) => (
              <span key={l} className="inline-flex items-center gap-2 rounded-full border border-navy-900/10 bg-white px-3 py-1.5 text-navy-900">
                <span className={`h-2 w-2 rounded-full ${c}`} />
                {l}
              </span>
            ))}
          </div>

          <ul className="mt-8 grid gap-px overflow-hidden rounded-md border border-navy-900/10 bg-navy-900/10 sm:grid-cols-2 lg:grid-cols-3">
            {BUILDS.map((b) => (
              <li key={b.title} className="bg-white p-7">
                <span className={`block h-1 w-8 rounded-full ${b.color}`} />
                <h3 className="mt-5 text-[24px] leading-tight">{b.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-steel-500">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="request" className="border-t border-navy-900/10 bg-white py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="max-w-[14ch] text-[36px] md:text-[48px]">Request a Website</h2>
            <p className="mt-5 max-w-[44ch] text-[17px] leading-relaxed text-steel-500">
              Tell us about your company and we&apos;ll come back within one business day with a proposal built around your fleet.
            </p>
          </div>
          <WebsiteSignupForm />
        </div>
      </section>

      <FaqSection title="Website Questions" faqs={FAQS} />
    </>
  )
}

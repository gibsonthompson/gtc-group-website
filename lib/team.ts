// Leadership, shared by the team pages, the homepage, blog bylines and structured data.
// Each person gets a profile page at /team/<slug> so a search for their name lands on this site.
// Add LinkedIn and other public profile URLs to sameAs: it is the strongest signal tying the name to the company.
export type Person = {
  slug: string
  name: string
  role: string
  img: string | null
  email?: string
  phone?: string
  tel?: string
  summary: string
  bio: string[]
  expertise: string[]
  sameAs: string[]
}

export const TEAM: Person[] = [
  {
    slug: 'jacob-brewer',
    name: 'Jacob Brewer',
    role: 'President & CEO',
    img: '/team/team-1.png',
    email: 'jbrewer@gtcadvisers.com',
    phone: '(770) 533-2544',
    tel: '7705332544',
    summary:
      'Jacob Brewer is the President and CEO of The GTC Group, a logistics consulting firm in Gainesville, Georgia. He leads the firm’s lane rate negotiation and direct shipper contract work for trucking fleets.',
    bio: [
      'Jacob Brewer came to The GTC Group from senior roles at nationally ranked freight brokerages, where he priced carrier lanes, built margin models and negotiated shipper contracts. That background is the basis of how GTC works: he knows what a broker pays, what a shipper pays and where the spread sits on a given lane.',
      'As President and CEO, Jacob leads the advisory practice. He audits carrier rate sheets, renegotiates lanes directly with brokers and shippers, and runs the sales team that wins direct shipper contracts for GTC’s carriers.',
      'He also writes the Insights published on this site, covering fleet economics, lane pricing and operating costs for trucking companies.',
    ],
    expertise: ['Lane rate negotiation', 'Freight brokerage pricing', 'Direct shipper contracts', 'Trucking insurance', 'Fleet fuel programs', 'Fleet cost structure'],
    sameAs: [],
  },
  {
    slug: 'christian-rivera',
    name: 'Christian Rivera',
    role: 'Chief Operating Officer',
    img: null,
    summary:
      'Christian Rivera is the Chief Operating Officer of The GTC Group, a logistics consulting firm in Gainesville, Georgia. He runs operations and client delivery for every carrier engagement.',
    bio: [
      'Christian Rivera runs operations at The GTC Group. He owns client delivery from the first assessment through ongoing advisory, so each engagement stays on schedule and each carrier knows what is happening on their account.',
      'As Chief Operating Officer, Christian sets the plan and timeline for every new carrier, coordinates the rate, insurance, fuel and maintenance work across the team, and is the person fleet owners call when they need an answer.',
    ],
    expertise: ['Logistics operations', 'Client delivery', 'Carrier onboarding', 'Vendor coordination', 'Engagement planning', 'Process management'],
    sameAs: [],
  },
  {
    slug: 'gibson-thompson',
    name: 'Gibson Thompson',
    role: 'Chief Technology Officer',
    img: '/team/team-2.png',
    email: 'gthompson@gtcadvisers.com',
    summary:
      'Gibson Thompson is the Chief Technology Officer of The GTC Group, a logistics consulting firm in Gainesville, Georgia. He builds the rate tracking, reporting and website systems behind GTC’s carrier work.',
    bio: [
      'Gibson Thompson builds the systems behind The GTC Group’s advisory work: lane and rate tracking, client reporting, and the carrier websites GTC builds and runs.',
      'His focus is turning a carrier’s lane history and cost data into the numbers the team takes into every negotiation, and giving fleet owners a clear view of what changed and what it is worth.',
    ],
    expertise: ['Rate and lane data', 'Client reporting', 'Carrier websites', 'Google Business Profiles', 'Logistics software', 'Search visibility'],
    sameAs: [],
  },
]

export const personBySlug = (slug: string) => TEAM.find((p) => p.slug === slug)

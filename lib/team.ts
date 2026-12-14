// Leadership, shared by the team page and the homepage. Leave img null to show initials.
export type Person = {
  name: string
  role: string
  img: string | null
  email?: string
  phone?: string
  tel?: string
  bio: string[]
}

export const TEAM: Person[] = [
  {
    name: 'Jacob Brewer',
    role: 'President & CEO',
    img: '/team/team-1.png',
    email: 'jbrewer@gtcadvisers.com',
    phone: '(770) 533-2544',
    tel: '7705332544',
    bio: [
      'Jacob comes from senior roles at nationally ranked freight brokerages, where he priced carrier lanes, built margin models and negotiated shipper contracts.',
      'At GTC he leads the advisory practice: auditing carrier rate sheets, renegotiating directly with brokers and shippers, and running the sales team that builds direct shipper contracts for our carriers.',
    ],
  },
  {
    name: 'Christian Rivera',
    role: 'Chief Operating Officer',
    img: null,
    bio: [
      'Christian runs operations at GTC, keeping every engagement on schedule from the first assessment through ongoing advisory.',
      'He makes sure each carrier we work with has a clear plan, a set timeline and one point of contact who knows their account.',
    ],
  },
  {
    name: 'Gibson Thompson',
    role: 'Chief Technology Officer',
    img: '/team/team-2.png',
    email: 'gthompson@gtcadvisers.com',
    bio: [
      'Gibson builds the systems behind the advisory work: lane and rate tracking, client reporting, and the carrier websites GTC builds and runs.',
      'His focus is turning a carrier’s lane history and cost data into the numbers we take into every negotiation.',
    ],
  },
]

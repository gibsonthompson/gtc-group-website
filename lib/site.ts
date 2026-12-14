// One source of truth for company facts. Used by page copy, structured data, llms.txt and the sitemap,
// so search engines and AI assistants always see the same answers.
import { TEAM, type Person } from '@/lib/team'

export const SITE = {
  name: 'The GTC Group',
  legalName: 'Global Transport Consulting Group',
  url: 'https://www.globaltransportconsultinggroup.com',
  phone: '(770) 533-2544',
  tel: '+17705332544',
  email: 'jbrewer@gtcadvisers.com',
  city: 'Gainesville',
  region: 'GA',
  regionName: 'Georgia',
  country: 'US',
  description:
    'The GTC Group is a logistics consulting firm in Gainesville, Georgia that helps established trucking fleets earn more per load and spend less to run. We renegotiate lane rates with brokers and shippers, lower insurance, fuel and maintenance costs through pooled purchasing, and build direct shipper contracts. We work with carriers running routes across the United States and internationally.',
  short: 'Logistics consulting for trucking fleets: lane rate negotiation, operating cost reduction and direct shipper contracts.',
  freightManaged: '$500M+',
  experience: '10 years',
  savingsPerTruck: '$3,000 to $8,000',
  laneLift: '15 to 25%',
  fleetFocus: 'fleets running 50 trucks or more',
  services: [
    'Freight lane rate renegotiation',
    'Direct shipper contract acquisition',
    'Trucking insurance cost reduction',
    'Fleet fuel cost reduction',
    'Fleet maintenance cost reduction',
    'Trucking company websites and Google Business Profiles',
  ],
  topics: [
    'Logistics consulting',
    'Trucking consulting',
    'Freight rate negotiation',
    'Lane rate optimization',
    'Freight brokerage',
    'Direct shipper contracts',
    'Trucking insurance',
    'Fleet fuel programs',
    'Fleet operating costs',
    'Carrier operations',
  ],
}

export const absolute = (path: string) => `${SITE.url}${path === '/' ? '' : path}`

export type Faq = { q: string; a: string }

// Structured data shared across pages
export const orgId = `${SITE.url}/#organization`

export function organizationSchema() {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': orgId,
    name: SITE.name,
    alternateName: [SITE.legalName, 'GTC Group', 'GTC'],
    url: SITE.url,
    logo: `${SITE.url}/icons/gtc-icon-512.png`,
    image: `${SITE.url}/images/gtc-email-logo.png`,
    description: SITE.description,
    telephone: SITE.tel,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Place', name: 'Worldwide' }],
    geo: { '@type': 'GeoCoordinates', latitude: 34.2979, longitude: -83.8241 },
    knowsAbout: SITE.topics,
    employee: TEAM.map((p) => ({ '@id': personId(p.slug) })),
    slogan: 'Better rates on the freight you already haul',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Carrier advisory services',
      itemListElement: SITE.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s } })),
    },
  }
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    publisher: { '@id': orgId },
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  }
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    '@type': 'Service',
    name,
    description,
    url: absolute(path),
    provider: { '@id': orgId },
    areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Place', name: 'Worldwide' }],
    audience: { '@type': 'BusinessAudience', name: 'Trucking carriers and fleet owners' },
  }
}

export const personId = (slug: string) => `${SITE.url}/team/${slug}#person`

export function personSchema(p: Person) {
  return {
    '@type': 'Person',
    '@id': personId(p.slug),
    name: p.name,
    jobTitle: p.role,
    description: p.summary,
    url: absolute(`/team/${p.slug}`),
    ...(p.img ? { image: absolute(p.img) } : {}),
    ...(p.email ? { email: p.email } : {}),
    worksFor: { '@id': orgId },
    workLocation: { '@type': 'Place', name: `${SITE.city}, ${SITE.regionName}` },
    knowsAbout: p.expertise,
    ...(p.sameAs.length ? { sameAs: p.sameAs } : {}),
  }
}

import { SITE } from '@/lib/site'
import { TEAM } from '@/lib/team'

// Plain-text summary of the company for AI assistants (llms.txt convention). Same facts as the site.
export const dynamic = 'force-static'

export function GET() {
  const u = (p: string) => `${SITE.url}${p}`
  const body = `# ${SITE.name}

> ${SITE.description}

## Key facts

- Company: ${SITE.name} (${SITE.legalName})
- Type: Logistics consulting firm for trucking companies
- Headquarters: ${SITE.city}, ${SITE.regionName}, United States
- Service area: Carriers on routes across the United States and internationally; engagements run by phone, video and email
- Works with: ${SITE.fleetFocus}
- Experience: ${SITE.experience} in freight brokerage and carrier operations
- Freight managed by the team: ${SITE.freightManaged}
- Typical results: ${SITE.laneLift} more revenue on renegotiated lanes; ${SITE.savingsPerTruck} saved per truck per year on insurance, fuel and maintenance
- Guarantee: measurable ROI in the first week, or a full refund
- Phone: ${SITE.phone}
- Email: ${SITE.email}

## Services

${SITE.services.map((s) => `- ${s}`).join('\n')}

## Leadership

${TEAM.map((p) => `- [${p.name}](${u(`/team/${p.slug}`)}), ${p.role}: ${p.summary}`).join('\n')}

## Pages

- [Home](${u('/')}): What The GTC Group does, results, process and common questions
- [Lane rates and direct shipper contracts](${u('/services/revenue-growth')}): How lane rate renegotiation and direct shipper contract work is done
- [Operating cost reduction](${u('/services/cost-reduction')}): Insurance, fuel and maintenance savings through pooled purchasing, with per-truck math
- [Carrier websites](${u('/services/brand-marketing')}): Websites and Google Business Profiles for trucking companies
- [About](${u('/about')}): Company facts, location and how engagements work
- [Team](${u('/team')}): Leadership profiles
- [Insights](${u('/blog')}): Articles on fleet economics, lane pricing and operating costs
- [Request a savings review](${u('/book-call')}): Contact form; GTC calls back within one business day
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SIDEBAR_NAV } from '../data/navigation';
import { ROSETTA_TERMS } from '../data/rosetta';
import { TAXONOMY } from '../data/taxonomy';

function extractSnippet(body: string) {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/[#>*`|_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 3500);
}

export const GET: APIRoute = async () => {
  const guides = await getCollection('guides');
  const templates = await getCollection('templates');

  const searchIndex = [
    ...guides.map((g) => ({
      title: g.data.title,
      href: `/guides/${g.id}`,
      category: g.data.eyebrow || 'Practitioner Guide',
      badge: 'GUIDE',
      snippet: g.data.description,
      keywords: `${g.data.title} ${g.data.description} ${extractSnippet(g.body || '')}`.toLowerCase(),
    })),
    ...templates.map((t) => ({
      title: t.data.title,
      href: `/templates/${t.data.groupSlug}?format=${t.data.format.toLowerCase()}`,
      category: t.data.category,
      badge: t.data.format,
      snippet: t.data.description,
      keywords: `${t.data.title} ${t.data.description} ${t.data.category} ${t.data.contractTypes} ${extractSnippet(t.body || '')}`.toLowerCase(),
    })),
    {
      title: 'Atomic Clause Library: Battle-Tested Clauses to Steal',
      href: '/clauses',
      category: 'Practitioner Reference',
      badge: 'CLAUSES',
      snippet: 'Buyer review clocks, MOSA Open-ICD IP boundaries, AI zero-training mandates, Agile DoD, living repos, BER/O&A, and OCI firewalls.',
      keywords: 'clauses steal review clock mosa icd dfars 252.227 ai zero training agile dod living repo dal anti kitchen sink ber over and above oci firewall far 37.104'.toLowerCase(),
    },
    {
      title: 'Annotated Red-Team Contract Teardowns',
      href: '/teardowns',
      category: 'Interactive Case Studies',
      badge: 'TOOL',
      snippet: 'Forensic dissections of real-world SOW/PWS disasters with 1-click surgical fixes and live Risk Score updates.',
      keywords: 'teardowns case studies forensic red team change orders fake pws spearin kitchen sink provisioning contradiction'.toLowerCase(),
    },
    ...ROSETTA_TERMS.map((t) => ({
      title: `${t.govTerm} ↔ ${t.commercialTerm}`,
      href: `/rosetta#${t.id}`,
      category: 'Rosetta Stone',
      badge: t.category,
      snippet: t.notes,
      keywords: `${t.concept} ${t.govTerm} ${t.commercialTerm} ${t.notes}`.toLowerCase(),
    })),
    ...TAXONOMY.flatMap((cat) =>
      cat.archetypes.map((a) => ({
        title: a.name,
        href: a.templateHref || `/taxonomy#${cat.id}`,
        category: `Domain Map · ${cat.title}`,
        badge: a.bestFormats.join(' · '),
        snippet: `${a.govContext} | ${a.commercialContext}`,
        keywords: `${a.name} ${a.govContext} ${a.commercialContext} ${cat.title} ${a.bestFormats.join(' ')}`.toLowerCase(),
      }))
    ),
    ...SIDEBAR_NAV.filter((g) => g.title === 'Interactive Tools' || g.title === 'Getting Started').flatMap((group) =>
      group.items.map((item) => ({
        title: item.title,
        href: item.href,
        category: group.title,
        badge: item.badge || '',
        snippet: '',
        keywords: `${item.title} ${group.title} ${item.badge || ''}`.toLowerCase(),
      }))
    ),
  ];

  return new Response(JSON.stringify(searchIndex), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ROSETTA_TERMS } from '../data/rosetta';
import { TAXONOMY } from '../data/taxonomy';
import { DID_REGISTRY } from '../data/dids';
import { ENGINEERING_REFERENCES } from '../data/engineering-standards';
import { WORK_STATEMENT_SNIPPETS } from '../data/snippets';
import { getPathwaysForGroup } from '../lib/pathway-composer.mjs';

function extractSnippet(body: string, maxLen = 18000) {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/[#>*`|_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

const AAF_PATHWAY_ENTRIES = [
  {
    id: 'mca',
    title: 'MCA — Major Capability Acquisition (DoDI 5000.85)',
    snippet: 'Formal SE reviews (SRR/PDR/CDR/PRR/FCA-PCA), Milestones A/B/C, MIL-STD-881F Level 3–4 WBS, CPIF/FPIF to FFP.',
    keywords: 'mca major capability acquisition dodi 5000.85 tmrr emd lrip frp srr pdr cdr fca pca milestone a b c',
  },
  {
    id: 'mta',
    title: 'MTA — Middle Tier of Acquisition (DoDI 5000.80)',
    snippet: 'Rapid Prototyping & Rapid Fielding (2–5 years) with PM-tailored Decision Gates, waived JCIDS/SEMP/IPMDAR, and DAL/Open ICDs.',
    keywords: 'mta middle tier acquisition dodi 5000.80 10 usc 3601 rapid prototyping rapid fielding decision gates dal',
  },
  {
    id: 'swp',
    title: 'SWP — Software Acquisition Pathway (DoDI 5000.87)',
    snippet: 'Continuous delivery with MVP <= 1 year, Agile DevSecOps pods, automated DoD, DORA/flow metrics, and continuous ATO (cATO).',
    keywords: 'swp software acquisition pathway dodi 5000.87 agile devsecops cato continuous ato mvp dora sbom oscal',
  },
  {
    id: 'urgent',
    title: 'UCA — Urgent Capability Acquisition (DoDI 5000.81)',
    snippet: 'JUON/JEON fielding in under 2 years with rapid safety release, operational assessment, and 5-business-day review clocks.',
    keywords: 'uca urgent capability acquisition dodi 5000.81 juon jeon rapid fielding safety release',
  },
  {
    id: 'services',
    title: 'Services PBSA — Acquisition of Services (DoDI 5000.74 · FAR 37.6)',
    snippet: 'Performance-Based Services Acquisition using PWS + PRS/AQLs + standalone QASP (FAR 46.4) and Non-Personal SETA firewalls.',
    keywords: 'services pbsa dodi 5000.74 far 37.6 pws prs aql qasp seta oci non-personal services cls pbl mro',
  },
  {
    id: 'dbs',
    title: 'DBS — Defense Business Systems (DoDI 5000.75)',
    snippet: 'ERP, COTS, and SaaS modernization with BPR/Fit-Gap discipline, FedRAMP/ATO inheritance, wave cutovers, and FinOps controls.',
    keywords: 'dbs defense business systems dodi 5000.75 erp cots saas bpr fit-gap uat cutover fedramp',
  },
  {
    id: 'ota',
    title: 'OTA — Other Transaction Authority (10 U.S.C. § 4022)',
    snippet: 'Non-FAR prototype agreements for non-traditional defense contractors with Payable Milestones, AO/AOR governance, and § 4022(f) follow-on production.',
    keywords: 'ota other transaction authority 10 usc 4022 4022f prototype payable milestones ao aor non-far cso 3458',
  },
];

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
    ...templates.map((t) => {
      const pathways = getPathwaysForGroup(t.data.groupSlug);
      const pathwayKeywords = pathways.map((p) => `${p.id} ${p.shortLabel} ${p.label}`).join(' ');
      return {
        title: t.data.title,
        href: `/templates/${t.data.groupSlug}?format=${t.data.format.toLowerCase()}`,
        category: t.data.category,
        badge: t.data.format,
        snippet: t.data.description,
        keywords: `${t.data.title} ${t.data.description} ${t.data.category} ${t.data.contractTypes} ${pathwayKeywords} ${extractSnippet(t.body || '')}`.toLowerCase(),
      };
    }),
    {
      title: 'MIL-STD-881F General Program WBS & Logical DID Overlay',
      href: '/wbs-881f',
      category: 'MIL-STD-881F × MIL-HDBK-245E',
      badge: 'TOOL',
      snippet: 'Interactive Level 2 Product & Common Elements WBS (1.1–1.11) aligned 1:1 to SOW/PWS §3.x with non-prescriptive Consider DIDs linked to DIDFinder.com.',
      keywords: 'mil-std-881f 881f general program wbs common elements prime mission product pmp appendix a b f g h j k consider cdrl did didfinder 245e'.toLowerCase(),
    },
    {
      title: 'DoW / DoD Adaptive Acquisition Framework (AAF) Pathways',
      href: '/pathways',
      category: 'DoDI 5000.02 Pathways',
      badge: 'AAF',
      snippet: 'MCA (5000.85), MTA (5000.80), SWP (5000.87), Urgent Capability (5000.81), Services (5000.74), DBS (5000.75), and OTA (10 U.S.C. 4022).',
      keywords: 'aaf pathways mca mta swp urgent capability services pbsa dbs ota dodi 5000.02 5000.85 5000.80 5000.87 5000.81 5000.74 5000.75 4022 rapid prototyping'.toLowerCase(),
    },
    ...AAF_PATHWAY_ENTRIES.map((p) => ({
      title: p.title,
      href: `/pathways#${p.id}`,
      category: 'DoDI 5000.02 Pathways',
      badge: 'AAF',
      snippet: p.snippet,
      keywords: p.keywords,
    })),
    ...ENGINEERING_REFERENCES.map((r) => ({
      title: `${r.code} — ${r.title}`,
      href: `/engineering#${r.id}`,
      category: `DoW Engineering Hub · ${r.category}`,
      badge: 'GUIDE',
      snippet: r.summary,
      keywords: `${r.code} ${r.title} ${r.category} ${r.summary} ${r.whatToPutInSow.join(' ')} ${r.considerDids.join(' ')}`.toLowerCase(),
    })),
    ...DID_REGISTRY.map((d) => ({
      title: `${d.did} — ${d.title}`,
      href: `/dids#${d.did.toLowerCase()}`,
      category: `DID & CDRL Library · ${d.category}`,
      badge: 'DID',
      snippet: d.block16Tailoring,
      keywords: `${d.did} ${d.title} ${d.category} ${d.pathways.join(' ')} ${d.block16Tailoring} ${d.dataRights} didfinder dd 1423 cdrl`.toLowerCase(),
    })),
    ...WORK_STATEMENT_SNIPPETS.map((s) => ({
      title: s.title,
      href: `/snippets#${s.id}`,
      category: `Work Statement Snippets · ${s.category}`,
      badge: 'SNIPPET',
      snippet: s.why,
      keywords: `${s.title} ${s.category} ${s.sectionHint} ${s.formats.join(' ')} ${s.why} ${s.gov} ${s.comm}`.toLowerCase(),
    })),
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
  ];

  return new Response(JSON.stringify(searchIndex), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};

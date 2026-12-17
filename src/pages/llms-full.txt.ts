import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { DID_REGISTRY } from '../data/dids';
import { ROSETTA_TERMS } from '../data/rosetta';
import { TAXONOMY } from '../data/taxonomy';
import { WORK_STATEMENT_SNIPPETS } from '../data/snippets';

export const GET: APIRoute = async () => {
  const guides = (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);
  const templates = (await getCollection('templates')).sort((a, b) => a.data.order - b.data.order);

  const lines: string[] = [
    '# WorkStatement.com — Full AI & Generative Engine Reference Corpus (llms-full.txt)',
    '',
    'Canonical URL: https://workstatement.com/',
    'Index: https://workstatement.com/llms.txt',
    'Sitemap: https://workstatement.com/sitemap-index.xml',
    'License: Free educational & practitioner reference. Sanitized templates may be freely adapted for Government, Defense, and Commercial B2B solicitations and contracts.',
    '',
    '## Core Definitions (SOO vs. SOW vs. PWS)',
    '- **Statement of Objectives (SOO):** A brief (2–5 page) outcome-driven solicitation document defining top-level program objectives and constraints. Competing offerors propose the SOW/PWS, WBS, and schedule. Best for R&D, MTA Rapid Prototyping, OTA prototypes, competitive prototyping, and Agile/AI competitions.',
    '- **Performance Work Statement (PWS):** A metrics-driven contract scope (7–20 pages) defining required outcomes paired with measurable Acceptable Quality Levels (AQLs) in a Performance Requirements Summary (PRS) and a separate unilateral Government Quality Assurance Surveillance Plan (QASP, FAR 37.604). Best for Agile DevSecOps, AI/ML, IT operations, Depot MRO, CLS/PBL, XaaS, Rapid Fielding, and outcome-based milestones.',
    '- **Statement of Work (SOW):** A process- and task-driven contract scope (10–30+ pages) specifying required tasks, technical reviews (SRR/SFR/PDR/CDR/TRR/PRR/FCA/PCA), and tailored standards. Best for clean-sheet MCA engineering development, build-to-print manufacturing, platform modifications (A-Kit/B-Kit), independent V&V, A-E design, and construction.',
    '- **The Golden Thread:** 1:1 bidirectional traceability connecting Section 3.0 scope paragraphs, MIL-STD-881F Product-Oriented WBS codes (Appendix A), Integrated Master Schedule (IMS), and Master Deliverables / CDRLs (Appendix B) with zero orphan CDRLs and zero ghost deliverables.',
    '',
    '## Practitioner Master Guides',
    ...guides.flatMap((g) => [
      `### ${g.data.title}`,
      `URL: https://workstatement.com/guides/${g.id}`,
      `Summary: ${g.data.description}`,
      '',
    ]),
    '## Government (FAR/DoD) ↔ Commercial (B2B/MSA) Rosetta Stone',
    ...ROSETTA_TERMS.map(
      (t) => `- **${t.concept}:** Gov \`${t.govTerm}\` ↔ Commercial \`${t.commercialTerm}\` — ${t.notes}`
    ),
    '',
    '## Project Domain Taxonomy (5 Categories · 28 Archetypes)',
    ...TAXONOMY.flatMap((cat) => [
      `### ${cat.number}. ${cat.title}`,
      ...cat.archetypes.map(
        (a) =>
          `- **${a.code} ${a.name}** (${a.bestFormats.join(' / ')}) — https://workstatement.com${a.templateHref} | Gov: ${a.govContext} | Commercial: ${a.commercialContext}`
      ),
      '',
    ]),
    `## Sanitized Template Catalog (${templates.length} Full Templates)`,
    ...templates.map((t) => {
      const wbs = t.data.hasWbs ? ` | WBS .docx: https://workstatement.com/downloads/${t.id}-wbs.docx` : '';
      return `- **${t.data.title}** (${t.data.format}) — https://workstatement.com/templates/${t.data.groupSlug}?format=${t.data.format.toLowerCase()} | Contract Types: ${t.data.contractTypes} | Gov .docx: https://workstatement.com/downloads/${t.id}.docx | Commercial .docx: https://workstatement.com/downloads/${t.id}-commercial.docx${wbs} — ${t.data.description}`;
    }),
    '',
    `## Active DoD ASSIST DID Tailoring Registry (${DID_REGISTRY.length} DIDs)`,
    ...DID_REGISTRY.map(
      (d) =>
        `- **${d.did} (${d.title})** [${d.category} · ${d.approvalCode} · Bloat Risk: ${d.bloatRisk} · Data Rights: ${d.dataRights}]: ${d.block16Tailoring} (DIDFinder: ${d.didfinderUrl})`
    ),
    '',
    `## Work Statement Snippet Library (${WORK_STATEMENT_SNIPPETS.length} Drop-In Section C Snippets — https://workstatement.com/snippets)`,
    ...WORK_STATEMENT_SNIPPETS.map(
      (s) =>
        `- **${s.title}** [${s.category} · ${s.sectionHint} · ${s.formats.join('/')}] (https://workstatement.com/snippets#${s.id}): ${s.why}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

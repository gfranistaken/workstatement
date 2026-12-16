import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const guides = (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);
  const templates = (await getCollection('templates')).sort((a, b) => a.data.order - b.data.order);

  const lines = [
    '# WorkStatement.com',
    '',
    '> The definitive practitioner handbook, template library, and interactive workbench for writing Statements of Objectives (SOO), Statements of Work (SOW), Performance Work Statements (PWS), Work Breakdown Structures (WBS), and linked Data/IP Requirements (CDRL/SDRL, PRS/QASP, GRID) across Government (FAR/DoD) and Commercial B2B programs.',
    '',
    '## Core Practitioner Guides',
    ...guides.map((g) => `- [${g.data.title}](https://workstatement.com/guides/${g.id}): ${g.data.description}`),
    '',
    '## DoW / DoD Pathways, DIDs & Interactive Tools',
    '- [Adaptive Acquisition Framework (AAF) Pathways](https://workstatement.com/pathways): MCA (DoDI 5000.85), MTA (DoDI 5000.80), SWP (DoDI 5000.87), Urgent (DoDI 5000.81), Services (DoDI 5000.74), DBS (DoDI 5000.75), and OTA (10 U.S.C. 4022) mapped to SOO/PWS/SOW, WBS, and DIDs.',
    '- [MIL-STD-881F General Program WBS & Logical DID Overlay](https://workstatement.com/wbs-881f): Interactive Level 2 Product & Common Elements WBS (1.1–1.11) aligned to SOW/PWS sections with non-prescriptive "Consider..." DIDs linked to DIDFinder.com.',
    '- [DID & DD Form 1423 Tailoring Library (DIDFinder.com)](https://workstatement.com/dids): Top DoD ASSIST DIDs with Block 16 tailoring scripts, DFARS 252.227 data rights, and direct DIDFinder.com lookup.',
    '- [60-Second Format Selector](https://workstatement.com/guides/format-selector): Interactive wizard recommending SOO vs. PWS vs. SOW by maturity, control, and contract pricing.',
    '- [Government ↔ Commercial Rosetta Stone](https://workstatement.com/rosetta): Searchable crosswalk mapping FAR/DoD terms (CDRL, COR, PRS, QASP, CLIN, GRID) to Commercial B2B equivalents (SDRL, TPM, SLA, Stage-Gate, Background/Foreground IP).',
    '- [Project Domain Map](https://workstatement.com/taxonomy): 5-category, 16-archetype catalog of work statement structures.',
    '- [Atomic Clause Library](https://workstatement.com/clauses): Battle-tested clauses for Buyer review clocks, MOSA IP boundaries, AI zero-training mandates, Agile DoD, and OCI firewalls.',
    '- [Annotated Red-Team Teardowns](https://workstatement.com/teardowns): Forensic dissections of real-world SOW/PWS disasters with 1-click surgical fixes.',
    '- [Scope Engineering Studio (Builder, WS-LINT & RFP Shredder)](https://workstatement.com/builder): 100% client-side zero-egress .docx auditor, compliance matrix shredder, and Word/QASP compiler.',
    '',
    '## Sanitized Downloadable Templates (Gov FAR & Commercial B2B Editions)',
    ...templates.map(
      (t) =>
        `- [${t.data.title}](https://workstatement.com/templates/${t.data.groupSlug}?format=${t.data.format.toLowerCase()}) ([Gov .md](https://workstatement.com/downloads/${t.id}.md) | [Commercial .md](https://workstatement.com/downloads/${t.id}-commercial.md)): ${t.data.description}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const guides = (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);
  const templates = (await getCollection('templates')).sort((a, b) => a.data.order - b.data.order);
  const uniqueGroups = new Set(templates.map((t) => t.data.groupSlug)).size;

  const lines = [
    '# WorkStatement.com',
    '',
    `> Free, independent practitioner handbook and downloadable Word (.docx) template library (${uniqueGroups} archetypes, ${templates.length} full templates + standalone WBS & Dictionary .docx files) for writing Statements of Objectives (SOO), Statements of Work (SOW), Performance Work Statements (PWS), Work Breakdown Structures (MIL-STD-881F WBS), and linked Data/IP Requirements (CDRL/SDRL, PRS/QASP, GRID) across U.S. DoD / DoW (FAR/DFARS/OTA) and Commercial B2B programs.`,
    '',
    '> Full AI/RAG corpus available at: https://workstatement.com/llms-full.txt',
    '',
    '## Core Practitioner Guides',
    ...guides.map((g) => `- [${g.data.title}](https://workstatement.com/guides/${g.id}): ${g.data.description}`),
    '',
    '## DoW / DoD Pathways, DIDs & Reference Tools',
    '- [Adaptive Acquisition Framework (AAF) Pathways](https://workstatement.com/pathways): MCA (DoDI 5000.85), MTA (DoDI 5000.80), SWP (DoDI 5000.87), Urgent Capability (DoDI 5000.81), Services PBSA (DoDI 5000.74), DBS (DoDI 5000.75), and Non-FAR OTA (10 U.S.C. § 4022) mapped to SOO/PWS/SOW, WBS, and DIDs.',
    '- [DoW Engineering Hub (13 Guides)](https://workstatement.com/engineering): Authoritative DoD/DoW engineering guidebooks (SE Guidebook, MEG 2.0, Software Engineering, Cyber DT&E V3, T&E of AIES, Autonomous Systems, M&S, Producibility, MIL-STD-31000C) distilled into actionable SOW/PWS clauses.',
    '- [MIL-STD-881F General Program WBS & Logical DID Overlay](https://workstatement.com/wbs-881f): Level 2 Product & Common Elements WBS (1.1–1.11) aligned to SOW/PWS sections with non-prescriptive "Consider..." DIDs linked to DIDFinder.com.',
    '- [DID & DD Form 1423 Tailoring Library (68 ASSIST DIDs)](https://workstatement.com/dids): 68 active DoD ASSIST DIDs with Block 16 tailoring scripts, DFARS 252.227 data rights, and direct DIDFinder.com lookup.',
    '- [60-Second Format Selector](https://workstatement.com/guides/format-selector): Decision guide recommending SOO vs. PWS vs. SOW by maturity, control, and contract pricing.',
    '- [Government ↔ Commercial Rosetta Stone](https://workstatement.com/rosetta): Crosswalk mapping FAR/DoD terms (CDRL, COR, PRS, QASP, CLIN, GRID) to Commercial B2B equivalents (SDRL, TPM, SLA, Stage-Gate, Background/Foreground IP).',
    `- [Project Domain Map (${uniqueGroups} Archetypes)](https://workstatement.com/taxonomy): 5-category, ${uniqueGroups}-archetype catalog of work statement structures across Hardware, Software/AI, Sustainment, Advisory, and Facilities.`,
    '- [Work Statement Snippet Library](https://workstatement.com/snippets): 44 copy-paste Section C work statement snippets covering MTA Decision Gates, OTA § 4022(f), MOSA IP, CUI/CMMC, GFP/GFI delay shields, FAI/ECP controls, Key Personnel, Phase-Out holdbacks, FMS, SBIR Phase III, and Subcontractor Flow-Downs.',
    '- [Annotated Red-Team Teardowns](https://workstatement.com/teardowns): Forensic dissections of real-world SOW/PWS failures with surgical fixes.',
    '',
    `## Sanitized Downloadable Templates (${templates.length} Full Documents — Gov & Commercial .docx / .md + Standalone WBS .docx)`,
    ...templates.map((t) => {
      const wbsLink = t.data.hasWbs
        ? ` | [WBS .docx](https://workstatement.com/downloads/${t.id}-wbs.docx)`
        : '';
      return `- [${t.data.title}](https://workstatement.com/templates/${t.data.groupSlug}?format=${t.data.format.toLowerCase()}) ([Gov .docx](https://workstatement.com/downloads/${t.id}.docx) | [Comm .docx](https://workstatement.com/downloads/${t.id}-commercial.docx)${wbsLink} | [Gov .md](https://workstatement.com/downloads/${t.id}.md)): ${t.data.description}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

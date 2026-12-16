// JSZip is dynamically imported inside extractDocxText to keep /builder initial JS tiny

export type DocFormat = 'SOO' | 'SOW' | 'PWS';
export type PricingMode = 'FFP' | 'COST' | 'TM';
export type Severity = 'Critical' | 'High' | 'Medium' | 'Info';

export interface LintFinding {
  id: string;
  ruleCode: string;
  severity: Severity;
  category: string;
  title: string;
  detail: string;
  suggestion: string;
  matches?: string[];
  lineNumbers?: number[];
}

export interface LintResult {
  score: number;
  grade: 'Solicitation Ready' | 'Needs Tightening' | 'High Risk · Red-Team Fail';
  stats: {
    wordCount: number;
    shallCount: number;
    metricCount: number;
    deliverableCount: number;
    wbsCount: number;
  };
  findings: LintFinding[];
}

export interface ShreddedRequirement {
  reqId: string;
  section: string;
  line: number;
  actor: 'Contractor' | 'Buyer' | 'Offeror' | 'Ambiguous';
  text: string;
  riskTag: 'Clean' | 'Ambiguous' | 'Unbounded FFP' | 'Passive Voice';
}

export interface IndustryQuestion {
  qId: string;
  reference: string;
  topic: string;
  question: string;
}

export interface ShredResult {
  requirements: ShreddedRequirement[];
  questions: IndustryQuestion[];
}

/**
 * 100% Local Browser-Native .docx OOXML Extractor (Zero Network Egress — CUI/ITAR Safe)
 * Scans word/document.xml + word/header*.xml + word/footer*.xml (CUI banners) + <w:sdtContent>.
 */
export async function extractDocxText(buffer: ArrayBuffer): Promise<string> {
  if (buffer.byteLength > 25 * 1024 * 1024) {
    throw new Error('File exceeds 25 MB local browser safety limit.');
  }
  const JSZip = (await import('jszip')).default;
  const zip = await JSZip.loadAsync(buffer);
  const docXmlFile = zip.file('word/document.xml');
  if (!docXmlFile) {
    throw new Error('Invalid .docx file: missing word/document.xml');
  }

  const parser = new DOMParser();

  function extractText(el: Element): string {
    const chunks: string[] = [];
    const walk = (node: Node) => {
      if (node.nodeType === 1) {
        const elem = node as Element;
        const ln = elem.localName;
        if (ln === 'Fallback') return; // Avoid duplicating mc:AlternateContent Choice + Fallback
        if (ln === 't') {
          chunks.push(elem.textContent || '');
          return;
        }
        if (ln === 'tab') {
          chunks.push(' ');
          return;
        }
        if (ln === 'br') {
          chunks.push('\n');
          return;
        }
      }
      node.childNodes.forEach(walk);
    };
    walk(el);
    return chunks.join('').trim();
  }

  function parseContainer(container: Element, out: string[]) {
    Array.from(container.children).forEach((child) => {
      if (child.localName === 'p') {
        const txt = extractText(child);
        if (txt) out.push(txt);
      } else if (child.localName === 'sdt') {
        const content = child.getElementsByTagNameNS('*', 'sdtContent')[0];
        if (content) parseContainer(content, out);
      } else if (child.localName === 'tbl') {
        const rows = Array.from(child.children).filter((c) => c.localName === 'tr');
        rows.forEach((tr) => {
          const cells = Array.from(tr.children)
            .filter((c) => c.localName === 'tc')
            .map((tc) =>
              Array.from(tc.getElementsByTagNameNS('*', 'p'))
                .map((p) => extractText(p))
                .filter(Boolean)
                .join(' ')
                .replace(/\|/g, '/')
            );
          if (cells.some(Boolean)) out.push(`| ${cells.join(' | ')} |`);
        });
      }
    });
  }

  const blocks: string[] = [];

  // Scan Word headers & footers first so CUI/FOUO/Distribution banners are caught by WS-010
  const hfNames = Object.keys(zip.files).filter((n) => /^word\/(header|footer)\d*\.xml$/i.test(n));
  for (const name of hfNames) {
    const xmlStr = await zip.file(name)!.async('string');
    const hfDoc = parser.parseFromString(xmlStr, 'application/xml');
    if (hfDoc.getElementsByTagName('parsererror').length === 0 && hfDoc.documentElement) {
      parseContainer(hfDoc.documentElement, blocks);
    }
  }

  const xmlText = await docXmlFile.async('string');
  const xmlDoc = parser.parseFromString(xmlText, 'application/xml');
  if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
    throw new Error('Malformed XML inside word/document.xml');
  }
  const body = xmlDoc.getElementsByTagNameNS('*', 'body')[0];
  if (body) parseContainer(body, blocks);

  return blocks.join('\n');
}

const WEASEL_TERMS: Array<{ term: string; replacement: string }> = [
  { term: 'as appropriate', replacement: 'in accordance with [specific standard/criteria]' },
  { term: 'best efforts', replacement: 'measurable threshold or fixed milestone exit criteria' },
  { term: 'timely manner', replacement: 'within [X] business days' },
  { term: 'etc.', replacement: 'an exhaustive list or explicit scope boundary' },
  { term: 'tbd', replacement: 'a finalized value prior to solicitation release' },
  { term: 'tbr', replacement: 'a verified baseline figure' },
  { term: 'as required', replacement: 'up to [N] occurrences per [period]' },
  { term: 'state-of-the-art', replacement: 'measurable performance specification (e.g., TRL ≥ 6)' },
  { term: 'seamless', replacement: 'zero downtime or ≤ [X] ms latency threshold' },
  { term: 'to the extent practicable', replacement: 'unless waived in writing by the CO/Procurement Lead' },
  { term: 'and/or', replacement: 'explicitly "and" or "or" to prevent ambiguity' },
  { term: 'periodic', replacement: 'monthly / quarterly on the [Nth] business day' },
  { term: 'cognizant of', replacement: 'comply with [specific clause]' },
  { term: 'reasonable', replacement: 'an objective numeric threshold' },
];

const FFP_UNBOUNDED_VERBS = [
  'ongoing support',
  'provide support',
  'assist the government',
  'assist the buyer',
  'participate in meetings',
  'support all',
  'implement all feedback',
];

const SCOPE_TOPICS = [
  'provisioning',
  'spares',
  'training',
  'lrip',
  'travel',
  'hardware',
  'warranty',
  'installation',
];

export function runWsLint(text: string, format: DocFormat, pricing: PricingMode = 'FFP'): LintResult {
  const lines = text.split(/\r?\n/);
  const lower = text.toLowerCase();
  const words = text.trim().split(/\s+/).filter(Boolean);
  const shallCount = (text.match(/\bshall\b/gi) || []).length;
  const contractorShallCount = (text.match(/\bcontractor\s+shall\b/gi) || []).length;
  const metricMatches = text.match(/(\d+(?:\.\d+)?%|[≥≤<>]=?\s*\d+|\bAQL\b|\bSLA\b|\bPRS\b|\bMTBF\b|\bTAT\b)/gi) || [];
  const wbsMatches = Array.from(text.matchAll(/\bWBS\s+(\d+(?:\.\d+)+)\b/gi)).map((m) => m[1]);

  const findings: LintFinding[] = [];
  let deductions = 0;

  // 1. WS-001: Ambiguity & Weasel Words
  const hitWeasels: string[] = [];
  const weaselLines = new Set<number>();
  lines.forEach((line, idx) => {
    const ll = line.toLowerCase();
    for (const w of WEASEL_TERMS) {
      const escaped = w.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const endBoundary = /\w$/.test(w.term) ? '\\b' : '(?!\\w)';
      const re = new RegExp(`\\b${escaped}${endBoundary}`, 'i');
      if (re.test(ll)) {
        if (!hitWeasels.includes(w.term)) hitWeasels.push(w.term);
        weaselLines.add(idx + 1);
      }
    }
  });
  if (hitWeasels.length > 0) {
    deductions += Math.min(22, hitWeasels.length * 4);
    findings.push({
      id: 'weasel',
      ruleCode: 'WS-001',
      severity: hitWeasels.length >= 3 ? 'High' : 'Medium',
      category: 'Ambiguity & Enforceability',
      title: `Ambiguous / Weasel Phrases Detected (${hitWeasels.length} unique)`,
      detail: `Found unenforceable contract language: ${hitWeasels.map((w) => `"${w}"`).join(', ')}. Under contra proferentem, ambiguity is construed against the drafter.`,
      suggestion: 'Replace vague modifiers with numeric deadlines (e.g., "within 5 business days"), explicit counts, or objective acceptance criteria.',
      matches: hitWeasels,
      lineNumbers: Array.from(weaselLines).slice(0, 8),
    });
  }

  // 2. WS-002: Unbounded LOE Verbs in Fixed-Price Contracts
  if (pricing === 'FFP') {
    const ffpHits: string[] = [];
    const ffpLines = new Set<number>();
    lines.forEach((line, idx) => {
      const ll = line.toLowerCase();
      for (const phrase of FFP_UNBOUNDED_VERBS) {
        if (ll.includes(phrase)) {
          if (!ffpHits.includes(phrase)) ffpHits.push(phrase);
          ffpLines.add(idx + 1);
        }
      }
    });
    if (ffpHits.length > 0) {
      deductions += Math.min(18, ffpHits.length * 6);
      findings.push({
        id: 'ffp-loe',
        ruleCode: 'WS-002',
        severity: 'High',
        category: 'Pricing Alignment (FFP)',
        title: `Unbounded Level-of-Effort Language in Fixed-Price Scope (${ffpHits.length})`,
        detail: `Detected open-ended effort phrases (${ffpHits.map((h) => `"${h}"`).join(', ')}) inside an FFP contract. Vendors either pad bids with massive risk contingency or file REAs/Change Orders.`,
        suggestion: 'Bound every FFP task with discrete quantities, frequency caps (e.g., "up to 12 monthly reviews"), or binary exit criteria.',
        matches: ffpHits,
        lineNumbers: Array.from(ffpLines).slice(0, 6),
      });
    }
  }

  // 3. WS-003: Passive Voice & Split Responsibility
  const passiveHits: string[] = [];
  const passiveLines = new Set<number>();
  const passiveRe = /\b(shall be|will be)\s+(tested|delivered|verified|provided|completed|reviewed|submitted|installed|validated|conducted)\b|\bjointly\s+(validate|verify|test|develop|manage)\b/gi;
  lines.forEach((line, idx) => {
    const m = line.match(passiveRe);
    if (m) {
      m.forEach((x) => {
        if (!passiveHits.includes(x.toLowerCase())) passiveHits.push(x.toLowerCase());
      });
      passiveLines.add(idx + 1);
    }
  });
  if (passiveHits.length > 0) {
    deductions += Math.min(15, passiveHits.length * 4);
    findings.push({
      id: 'passive',
      ruleCode: 'WS-003',
      severity: 'Medium',
      category: 'Responsibility & Active Voice',
      title: `Passive Voice / Split Responsibility (${passiveHits.length} patterns)`,
      detail: `Found: ${passiveHits.map((p) => `"${p}"`).join(', ')}. Omitting the actor leaves unclear whether the Buyer or Contractor owns execution and cost.`,
      suggestion: 'Rewrite in active voice naming one sole actor: "The Contractor shall [action]..." or "The Buyer will provide [GFI/CFI] within X days."',
      matches: passiveHits,
      lineNumbers: Array.from(passiveLines).slice(0, 8),
    });
  }

  // 4. WS-004: Format Purity (SOO vs PWS vs SOW)
  if (format === 'SOO') {
    if (contractorShallCount >= 2 || /\b60-minute\b|\bweekly\s+meeting/i.test(text)) {
      deductions += 22;
      findings.push({
        id: 'soo-purity',
        ruleCode: 'WS-004A',
        severity: 'Critical',
        category: 'Format Purity (SOO)',
        title: `"SOO in Name Only" Violation (${contractorShallCount} prescriptive "Contractor shall" clauses)`,
        detail: 'A true Statement of Objectives (SOO) defines top-level mission/technical ends in 2–5 pages and invites offerors to propose their own SOW/PWS and WBS. Prescriptive "Contractor shall" tasks destroy innovation.',
        suggestion: 'Replace "The Contractor shall..." with outcome objectives ("Achieve...", "Demonstrate...") or reclassify this document as a SOW/PWS.',
      });
    }
  } else if (format === 'PWS') {
    const sections = Math.max(1, (text.match(/^#{2,4}\s+\d+\.\d+|^\d+\.\d+\s+/gm) || []).length);
    const metricDensity = metricMatches.length / sections;
    if (metricMatches.length < 2 || metricDensity < 0.35) {
      deductions += 22;
      findings.push({
        id: 'pws-purity',
        ruleCode: 'WS-004B',
        severity: 'Critical',
        category: 'Format Purity (PWS)',
        title: `"Fake PWS" Risk — Low Measurable Standard Density (${metricMatches.length} metrics across ~${sections} sections)`,
        detail: 'A valid Performance Work Statement pairs every required outcome with a numeric Acceptable Quality Level (AQL), surveillance method, and PRS/SLA table.',
        suggestion: 'Add quantitative thresholds (≥95%, ≤4h, 0 Critical defects) and a Performance Requirements Summary (PRS / SLA Matrix).',
      });
    }
  }

  // 5. WS-005: Bidirectional Orphan & Ghost Deliverable Check
  const dlvRe = /\b(DLV-[A-Z0-9-]+|CDRL\s+[A-Z]\d{3}|SDRL-[A-Z0-9-]+)\b/gi;
  const proseIds = new Set<string>();
  const tableIds = new Set<string>();
  const allIdCounts = new Map<string, number>();

  lines.forEach((line) => {
    const isTable = line.trim().startsWith('|') || /\t/.test(line);
    const matches = line.match(dlvRe) || [];
    matches.forEach((raw) => {
      const id = raw.toUpperCase().replace(/\s+/g, ' ');
      allIdCounts.set(id, (allIdCounts.get(id) || 0) + 1);
      if (isTable) tableIds.add(id);
      else proseIds.add(id);
    });
  });

  const ghosts = Array.from(proseIds).filter((id) => !tableIds.has(id));
  const orphans = Array.from(tableIds).filter((id) => !proseIds.has(id));

  if (ghosts.length > 0) {
    deductions += 15;
    findings.push({
      id: 'ghost-dlv',
      ruleCode: 'WS-005A',
      severity: 'High',
      category: 'Golden Thread (Deliverables)',
      title: `Ghost Deliverables Cited in Prose Only (${ghosts.length})`,
      detail: `IDs cited in scope prose without a corresponding Deliverables Table row: ${ghosts.join(', ')}. Missing submittal timing, format, and approval authority.`,
      suggestion: 'Add each ID to the Master CDRL/SDRL Matrix with due cadence, native format, and Approval (A) vs Info (I) designation.',
      matches: ghosts,
    });
  }
  if (orphans.length > 0) {
    deductions += 12;
    findings.push({
      id: 'orphan-dlv',
      ruleCode: 'WS-005B',
      severity: 'High',
      category: 'Golden Thread (Deliverables)',
      title: `Orphan Deliverables Listed in Table Only (${orphans.length})`,
      detail: `IDs listed in a table without any Section 3 scope paragraph instructing the contractor when or why to produce them: ${orphans.join(', ')}.`,
      suggestion: 'Either cite the deliverable in its owning Section 3 task/outcome or delete it to eliminate unpriced data bloat.',
      matches: orphans,
    });
  }

  // 6. WS-006: Missing Buyer Review Turnaround Clock
  if (allIdCounts.size > 0 || /\bdeliverable|submittal|approval\b/i.test(text)) {
    const hasClock = /(?:\b\d+\b|\(\d+\))\s+(business|calendar|working)\s+days?\b|\bA\s*\(\d+d\)/i.test(text);
    if (!hasClock) {
      deductions += 8;
      findings.push({
        id: 'review-clock',
        ruleCode: 'WS-006',
        severity: 'Medium',
        category: 'Buyer Governance & Delay Risk',
        title: 'No Buyer Deliverable Review Turnaround Clock Specified',
        detail: 'Deliverables or approvals are referenced without defining how many business/calendar days the Buyer has to review and approve them.',
        suggestion: 'Add a bilateral review SLA (e.g., "Buyer shall provide consolidated review comments within 10 business days of receipt") to prevent Buyer-Caused Delay claims.',
      });
    }
  }

  // 7. WS-007: Generalizable Internal Scope Contradiction Check
  // Strip canonical [RESERVED — ...] section headers/boilerplate so intentional reserved slots don't false-trigger on unrelated terms (e.g., "training data" vs "3.8.3 Training [RESERVED]")
  const nonReservedText = text.replace(/^.*\[RESERVED[^\]]*\].*$/gim, '');
  const contradictions: string[] = [];
  for (const topic of SCOPE_TOPICS) {
    const tasked = new RegExp(`(shall|required to|conduct|host|deliver|provide)[^.\\n]{0,80}\\b${topic}\\b`, 'i').test(nonReservedText);
    const negated = new RegExp(`\\b${topic}\\b[^.\\n]{0,40}(is not required|not required|not applicable|excluded|n/a)|no\\s+${topic}\\s+(is|are)\\s+required`, 'i').test(nonReservedText);
    if (tasked && negated) {
      contradictions.push(topic);
    }
  }
  if (contradictions.length > 0) {
    deductions += 18;
    findings.push({
      id: 'contradiction',
      ruleCode: 'WS-007',
      severity: 'Critical',
      category: 'Internal Consistency',
      title: `Internal Scope Contradiction Detected (${contradictions.join(', ')})`,
      detail: `Draft both tasks and explicitly negates/excludes scope relating to: ${contradictions.join(', ')}. This typically happens from copy-pasted boilerplate.`,
      suggestion: 'Reconcile conflicting sections immediately—remove residual conference/deliverable references for any excluded option.',
      matches: contradictions,
    });
  }

  // 8. WS-008: Section 2.0 "Kitchen Sink" Reference Check
  const stdRe = /\b(MIL-STD-\d+(?:-\d+)?[A-Z]?|MIL-HDBK-\d+[A-Z]?|ISO(?:\/IEC)?\s+\d+(?:-\d+)?|IEEE\s+\d+(?:\.\d+)?|NIST\s+SP\s+\d+-\d+|AS\d{4}[A-Z]?|FAR\s+\d+\.\d+(?:-\d+)?|DFARS\s+2\d{2}\.\d+(?:-\d+)?)\b/gi;
  const stdCounts = new Map<string, number>();
  (text.match(stdRe) || []).forEach((s) => {
    const norm = s.toUpperCase().replace(/\s+/g, ' ');
    stdCounts.set(norm, (stdCounts.get(norm) || 0) + 1);
  });
  const uncitedStds = Array.from(stdCounts.entries())
    .filter(([, c]) => c === 1)
    .map(([k]) => k);
  if (stdCounts.size >= 5 && uncitedStds.length >= 4) {
    deductions += 10;
    findings.push({
      id: 'kitchen-sink',
      ruleCode: 'WS-008',
      severity: 'Medium',
      category: 'Standards Hygiene (Section 2.0)',
      title: `Potential "Kitchen Sink" Standards Dump (${uncitedStds.length} standards cited only once)`,
      detail: `Found ${stdCounts.size} standards where ${uncitedStds.length} appear only once (likely listed in Section 2.0 without ever being tailored or invoked in Section 3): ${uncitedStds.slice(0, 6).join(', ')}.`,
      suggestion: 'Only list standards in Section 2.0 that are explicitly invoked and tailored to exact sections in Section 3.',
      matches: uncitedStds.slice(0, 8),
    });
  }

  // 9. WS-009: Silent IP & Data Lock-In Check
  if (words.length >= 120 && /\b(design|source code|cad|tdp|model|software|drawing|architecture)\b/i.test(text)) {
    const hasIp = /\b(unlimited rights|government purpose rights|gpr|limited rights|grid|foreground\s*(?:\/\s*background\s*)?ip|background ip|intellectual property|dfars 252\.227|far 52\.227|native\s+(format|cad|editable))\b/i.test(text);
    if (!hasIp) {
      deductions += 10;
      findings.push({
        id: 'ip-lockin',
        ruleCode: 'WS-009',
        severity: 'High',
        category: 'Data Rights & IP Protection',
        title: 'Silent IP & Data Lock-In Risk',
        detail: 'Draft tasks engineering/software/design deliverables without specifying IP license tiers (Unlimited/GPR/Foreground vs. Background IP) or native editable formats.',
        suggestion: 'Require native editable formats (STEP/Git/source) and an upfront GRID or Background/Foreground IP assertion schedule prior to award.',
      });
    }
  }

  // 10. WS-010: CUI / OPSEC & Sanitization Scrubber (avoids false positives on "secret-detection" or policy mentions)
  const opsecHits: string[] = [];
  if (/\b(CUI\s*\/\/|\/\/\s*CUI|FOUO|DISTRO\s+[B-F]|DISTRIBUTION\s+STATEMENT\s+[B-F]|NOFORN|TOP\s+SECRET|SECRET\s*\/\/)\b/.test(text)) {
    opsecHits.push('CUI / FOUO / Distribution / Classification banner');
  }
  if (/\b\d{4}-\d{2}-\d{3}-\d{4}\b/.test(text)) {
    opsecHits.push('National Stock Number (NSN)');
  }
  if (/[a-z0-9._%+-]+@[a-z0-9.-]+\.mil\b/i.test(text)) {
    opsecHits.push('.mil email address');
  }
  if (opsecHits.length > 0) {
    deductions += 20;
    findings.push({
      id: 'opsec',
      ruleCode: 'WS-010',
      severity: 'Critical',
      category: 'CUI / OPSEC Sanitization',
      title: `Sensitive Markings / Identifiers Detected (${opsecHits.length})`,
      detail: `Detected: ${opsecHits.join(', ')}. Scrub before publishing, sharing externally, or submitting to cloud AI tools.`,
      suggestion: 'Replace sensitive identifiers with sanitized bracketed placeholders ([System Name], [Sponsor Org]) and remove distribution banners.',
      matches: opsecHits,
    });
  }

  const score = Math.max(0, 100 - deductions);
  const grade =
    score >= 88
      ? 'Solicitation Ready'
      : score >= 68
      ? 'Needs Tightening'
      : 'High Risk · Red-Team Fail';

  return {
    score,
    grade,
    stats: {
      wordCount: words.length,
      shallCount,
      metricCount: metricMatches.length,
      deliverableCount: allIdCounts.size,
      wbsCount: new Set(wbsMatches).size,
    },
    findings,
  };
}

/**
 * Bidder "RFP Shredder": Extracts every mandatory requirement into a Compliance Matrix
 * and drafts ready-to-submit Industry Q&A Clarification Questions from detected flaws.
 */
export function shredRfp(text: string, lint: LintResult): ShredResult {
  const lines = text.split(/\r?\n/);
  const requirements: ShreddedRequirement[] = [];
  let currentSection = 'General / Intro';
  let reqSeq = 1;

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line || line.startsWith('|')) return;

    // Detect section headers
    const secMatch = line.match(/^(?:#{1,5}\s+)?(\d+(?:\.\d+)*\.?\s+.{3,80})$/);
    if (secMatch && !/\bshall\b/i.test(line)) {
      currentSection = secMatch[1].replace(/\*\*/g, '').trim();
      return;
    }

    // Split into sentences and extract binding obligations
    const sentences = line.split(/(?<=[.!?])\s+/);
    for (const s of sentences) {
      if (/\b(shall|must|required to|objective\s+\d)/i.test(s) && s.length >= 25) {
        let actor: ShreddedRequirement['actor'] = 'Ambiguous';
        if (/\bcontractor\s+(shall|must)\b/i.test(s)) actor = 'Contractor';
        else if (/\b(government|buyer|customer)\s+(shall|will|must)\b/i.test(s)) actor = 'Buyer';
        else if (/\bofferor\s+(shall|must)\b/i.test(s)) actor = 'Offeror';

        let riskTag: ShreddedRequirement['riskTag'] = 'Clean';
        const sl = s.toLowerCase();
        if (WEASEL_TERMS.some((w) => new RegExp(`\\b${w.term.replace('.', '\\.')}\\b`, 'i').test(sl))) {
          riskTag = 'Ambiguous';
        } else if (FFP_UNBOUNDED_VERBS.some((v) => sl.includes(v))) {
          riskTag = 'Unbounded FFP';
        } else if (/\b(shall be|will be)\s+(tested|delivered|verified|provided|completed|reviewed)\b/i.test(s)) {
          riskTag = 'Passive Voice';
        }

        requirements.push({
          reqId: `REQ-${String(reqSeq++).padStart(3, '0')}`,
          section: currentSection,
          line: idx + 1,
          actor,
          text: s.replace(/\*\*/g, '').trim(),
          riskTag,
        });
      }
    }
  });

  // Auto-generate Industry Q&A Clarification Questions from Red-Team Findings
  const questions: IndustryQuestion[] = [];
  let qSeq = 1;

  for (const f of lint.findings) {
    if (f.ruleCode === 'WS-007' && f.matches) {
      questions.push({
        qId: `Q-${String(qSeq++).padStart(2, '0')}`,
        reference: 'Scope Conflict',
        topic: `Contradiction (${f.matches.join(', ')})`,
        question: `The draft both tasks and excludes "${f.matches.join(', ')}" across different sections. Please confirm whether ${f.matches.join(', ')} is in-scope for pricing or formally excluded.`,
      });
    } else if (f.ruleCode === 'WS-005A' && f.matches) {
      questions.push({
        qId: `Q-${String(qSeq++).padStart(2, '0')}`,
        reference: f.matches.join(', '),
        topic: 'Missing Deliverable Specs',
        question: `Deliverable IDs (${f.matches.join(', ')}) are cited in Section 3 prose but omitted from the Deliverables Matrix. Please provide format, delivery cadence, and Approval (A) vs. Info (I) designation for pricing.`,
      });
    } else if (f.ruleCode === 'WS-002' && f.matches) {
      questions.push({
        qId: `Q-${String(qSeq++).padStart(2, '0')}`,
        reference: 'Fixed-Price Bounding',
        topic: 'Unbounded Effort Clauses',
        question: `To ensure apples-to-apples Firm-Fixed-Price proposals, can the Buyer specify an estimated monthly ceiling or discrete count for open-ended clauses (${f.matches.slice(0, 3).map((m) => `"${m}"`).join(', ')})?`,
      });
    } else if (f.ruleCode === 'WS-006') {
      questions.push({
        qId: `Q-${String(qSeq++).padStart(2, '0')}`,
        reference: 'Deliverable Review SLA',
        topic: 'Buyer Review Turnaround Clock',
        question: `Please confirm the Buyer's formal review and approval turnaround duration (e.g., 10 business days) for all Approval-coded deliverables so offerors can accurately baseline the Integrated Master Schedule.`,
      });
    } else if (f.ruleCode === 'WS-009') {
      questions.push({
        qId: `Q-${String(qSeq++).padStart(2, '0')}`,
        reference: 'Data Rights / IP',
        topic: 'IP License Tiers & Native Formats',
        question: `Please confirm the required deliverable file formats (native editable vs. PDF) and whether offerors should submit a pre-award Background/Foreground IP or GRID assertion schedule.`,
      });
    }
  }

  return { requirements, questions };
}

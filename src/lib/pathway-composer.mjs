/**
 * Domain-Aware Composable Pathway Engine (ESM — shared by Astro & scripts/generate-downloads.mjs).
 *
 * Maps each multi-pathway template group to its doctrinally valid AAF / statutory pathways
 * (MCA, MTA, OTA, SWP, DBS, FAR Part 12) and composes clean, conflict-free Markdown/HTML/.docx
 * while preserving each domain's non-negotiable technical core (e.g., airworthiness & bailment
 * on Platform Mod, App G & NDAA §848 on UxS, App F & ODAR on Space, Golden Sets & Zero-Training on AI).
 */

export const PATHWAY_META = {
  mca: {
    id: 'mca',
    label: 'MCA (DoDI 5000.85)',
    shortLabel: 'MCA',
    hint: 'Major Capability Acquisition — formal SE reviews (SRR/PDR/CDR/FCA-PCA), full CDRL matrix & 10-day review clock',
    editionLabel: 'Government (DoDI 5000.85 · MCA)',
  },
  mta: {
    id: 'mta',
    label: 'MTA (DoDI 5000.80)',
    shortLabel: 'MTA',
    hint: 'Middle Tier of Acquisition — PM-tailored Decision Gates, waived SEMP/IPMDAR/FCA-PCA, lean deliverables & 5-day clock',
    editionLabel: 'Government (DoDI 5000.80 · MTA)',
  },
  ota: {
    id: 'ota',
    label: 'OTA (10 U.S.C. § 4022)',
    shortLabel: 'OTA',
    hint: 'Non-FAR Prototype Agreement — Payable Milestones, AO/AOR governance, bespoke IP Article & § 4022(f) follow-on production',
    editionLabel: 'Government (Non-FAR OTA · 10 U.S.C. § 4022)',
  },
  swp: {
    id: 'swp',
    label: 'SWP (DoDI 5000.87)',
    shortLabel: 'SWP',
    hint: 'Software Acquisition Pathway — MVP ≤ 1 year, continuous CI/CD & cATO, living Git repos & DORA/Flow metrics',
    editionLabel: 'Government (DoDI 5000.87 · SWP)',
  },
  dbs: {
    id: 'dbs',
    label: 'DBS (DoDI 5000.75)',
    shortLabel: 'DBS',
    hint: 'Defense Business Systems — BPR/Fit-Gap discipline, FedRAMP/ATO inheritance, wave cutovers & FinOps controls',
    editionLabel: 'Government (DoDI 5000.75 · DBS)',
  },
  far12: {
    id: 'far12',
    label: 'FAR Part 12 (Commercial)',
    shortLabel: 'FAR 12',
    hint: 'Commercial Products & Services (FAR 52.212-4) — streamlined commercial terms, commercial IP licenses & minimal DFARS overhead',
    editionLabel: 'Government (FAR Part 12 Commercial)',
  },
  pbsa: {
    id: 'pbsa',
    label: 'Services PBSA (DoDI 5000.74)',
    shortLabel: 'PBSA',
    hint: 'Performance-Based Services Acquisition (FAR 37.6) — measurable PRS/AQLs, standalone QASP, CPARS & Base + Option Years',
    editionLabel: 'Government (DoDI 5000.74 · PBSA)',
  },
  cato: {
    id: 'cato',
    label: 'SWP / cATO (DoDI 5000.87)',
    shortLabel: 'cATO',
    hint: 'Continuous ATO under SWP — automated DevSecOps pipeline gates, live OSCAL compliance-as-code & active cyber ConMon',
    editionLabel: 'Government (DoDI 5000.87 · cATO)',
  },
  cso: {
    id: 'cso',
    label: 'CSO / OTA Pilot (§3458 / §4022)',
    shortLabel: 'CSO / OTA',
    hint: 'Commercial Solutions Opening / OTA Capacity Pilot — rapid 6–12 mo operational pilot with follow-on enterprise subscription hook',
    editionLabel: 'Government (CSO / OTA Capacity Pilot)',
  },
  idiq: {
    id: 'idiq',
    label: 'IDIQ Task Order (FAR 16.5)',
    shortLabel: 'IDIQ TO',
    hint: 'Task Order under Multi-Award IDIQ (OASIS+ / SeaPort NxG) — inherits Base IDIQ labor/OCI/security terms and focuses on TO deliverables',
    editionLabel: 'Government (FAR 16.5 · IDIQ Task Order)',
  },
};

/**
 * Exact doctrinally valid pathways per template group.
 * The FIRST item in each array is the template's native default (rendered from its .md file).
 */
export const GROUP_PATHWAYS = {
  // Hardware & Systems
  'hardware-redesign': ['mca', 'mta', 'ota'],
  'new-system-development': ['mca', 'mta', 'ota'],
  'platform-modification-integration': ['mca', 'mta', 'ota'],
  'autonomous-unmanned-systems': ['mta', 'mca', 'ota'],
  'space-systems-payload': ['mca', 'mta', 'ota'],
  // Software, AI & Cyber
  'agile-software-devsecops': ['swp', 'ota', 'far12'],
  'cots-saas-integration': ['dbs', 'swp', 'far12'],
  'ai-ml-engineering': ['swp', 'ota', 'far12'],
  'cybersecurity-rmf-ato': ['pbsa', 'cato', 'far12'],
  'cloud-migration-modernization': ['swp', 'dbs', 'far12'],
  // Sustainment & Operations
  'depot-mro-sustainment': ['pbsa', 'far12'],
  'it-managed-services': ['pbsa', 'far12'],
  'logistics-3pl-supply-chain': ['pbsa', 'far12'],
  'cls-pbl-fleet-sustainment': ['pbsa', 'far12'],
  'product-capacity-as-a-service': ['far12', 'cso'],
  // Advisory, V&V & Training
  'engineering-advisory': ['pbsa', 'idiq'],
  'independent-vv-testing': ['pbsa', 'far12'],
  'training-curriculum-delivery': ['pbsa', 'idiq', 'far12'],
};

export function getPathwaysForGroup(groupSlug) {
  const ids = GROUP_PATHWAYS[groupSlug];
  if (!ids) return [];
  return ids.map((id) => PATHWAY_META[id]).filter(Boolean);
}

export function getDefaultPathwayForGroup(groupSlug) {
  const ids = GROUP_PATHWAYS[groupSlug];
  return ids ? ids[0] : null;
}

/**
 * Replace a markdown section starting at `headingRegex` up to the next heading of equal or higher level.
 */
function replaceSection(md, headingRegex, replacement) {
  const lines = md.split(/\r?\n/);
  let start = -1;
  let startHashes = 0;

  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(#{2,5})\s+(.*)$/);
    if (m && headingRegex.test(lines[i])) {
      start = i;
      startHashes = m[1].length;
      break;
    }
  }
  if (start === -1) return md;

  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    const m = lines[i].match(/^(#{2,5})\s+(.*)$/);
    if (m && m[1].length <= startHashes) {
      end = i;
      break;
    }
  }

  const before = lines.slice(0, start);
  const after = lines.slice(end);
  return [...before, replacement.trim(), '', ...after].join('\n').replace(/\n{3,}/g, '\n\n');
}

/* ============================================================================
 * 1. HARDWARE REDESIGN (F3 Drop-In Subsystem Replacement)
 * ========================================================================== */
function composeHardwareRedesignMta(body, format) {
  let out = body;
  if (format === 'SOO') {
    out = replaceSection(
      out,
      /^###\s+2\.0\s+Scope/i,
      `### 2.0 Scope and PM-Tailored Decision Gates (MTA · DoDI 5000.80)

This Middle Tier of Acquisition (MTA) effort replaces legacy MCA milestone bureaucracy with **three PM-tailored Decision Gates** focused on rapidly delivering a field-testable Form-Fit-Function (F3) replacement subsystem within **24–36 months**:

- **Gate 1 — Architecture & Open-Interface Lock (Base):** Confirm 100% F3 host compatibility, lock the Unlimited-Rights Open ICD, and demonstrate core feasibility on benchtop/SIL hardware.
- **Gate 2 — Field-Representative Prototype & Safety Release (Option / Proceed Gate):** Fabricate ruggedized prototypes, complete Pre-Demo Safety Release, and execute iterative operational testing in relevant environments.
- **Gate 3 — Operational Utility Demo & Transition Package (Option / Proceed Gate):** Verify threshold performance in a witnessed demonstration, deliver residual operational units, and provide a \`MIL-STD-31000C\` Level-2 Developmental TDP ready for **MTA Rapid Fielding** or follow-on production.`
    );
    return out;
  }

  const isPws = format === 'PWS';
  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 PM-Tailored Decision-Gate Structure (MTA · DoDI 5000.80)

Executed under **Middle Tier of Acquisition (\`DoDI 5000.80\`)**, this effort replaces legacy MCA milestone reviews (\`PDR/CDR/FCA/PCA\`) with **three (3) PM-tailored Decision Gates**:

- **Gate 1 — F3 Compatibility & Open-ICD Lock (WBS 1.1.1):** Confirm 100% host Form-Fit-Function compatibility, lock the Unlimited-Rights Open ICD (\`DLV-01\`), and verify benchtop margins.
- **Gate 2 — Field-Representative Prototype & Safety Release (WBS 1.1.2):** Fabricate **[Qty: 4–6]** ruggedized prototypes, obtain Pre-Demo Safety Release (\`DLV-04\`), and complete iterative testing.
- **Gate 3 — Operational Utility Demo, Residual Units & Level-2 TDP (WBS 1.1.3):** Pass witnessed operational demonstration (\`DLV-03\`), deliver residual operational replacement units, and hand over a \`MIL-STD-31000C\` Level-2 Developmental TDP (\`DLV-02\`) ready for **MTA Rapid Fielding**.`
  );
  out = replaceSection(
    out,
    /^###\s+2\.0\s+Applicable Documents/i,
    `### 2.0 Applicable Documents & Lean MTA Baselines

Documents below apply **solely to the exact tailored boundaries invoked in Section 3.0**. Order of precedence follows \`FAR 52.215-8\`. Heavyweight MCA documents (\`SEMP\`, \`DEMP\`, \`EIA-649C\` full CMP, \`SAE AS6500A\`, \`MIL-STD-31000C\` Level-3 TDP, and \`IPMDAR\`) are **intentionally excluded**.

- **2.1 Governing Technical Baselines (Sec. J):** \`[SPEC-SUB-002]\` (Subsystem Performance Thresholds), \`[ICD-SUB-003]\` (Host Mechanical, Electrical & Thermal Interface Envelope).
- **2.2 Mandatory Tailored Standards:** \`DoDI 5000.80\` (MTA), \`10 U.S.C. § 4401\` (MOSA Open ICDs), \`MIL-STD-881F\` (Tailored Level 2–3 WBS), \`MIL-STD-31000C\` (Level-2 Developmental TDP *only*), \`MIL-STD-882E\` (Cat I/II Pre-Demo Safety Release *only*), \`SAE AS5553E\` / \`AS6174A\`, \`NIST SP 800-171\` / \`DFARS 252.204-7012\`, and \`FAR 31.205-46\`.
- **2.3 Accepted Commercial Baselines:** \`ISO 9001\` (or \`AS9100D\`), \`ASME Y14.100\`, and \`RTCA DO-160\` / OEM environmental test heritage.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.1\s+/i,
    `#### 3.1 Core Hardware Redesign & PM-Tailored Gate Execution (WBS 1.1)

##### 3.1.1 Gate 1 — F3 Architecture Lock & Benchtop Feasibility (WBS 1.1.1)

${isPws ? '- **Required Result:** Validate a drop-in Form-Fit-Function (F3) replacement architecture requiring zero host modifications.\n- **Performance Standards:**' : 'The Contractor shall validate a drop-in Form-Fit-Function (F3) replacement architecture requiring zero host modifications:'} Confirm 100% compliance with \`[ICD-SUB-003]\` in the **Unlimited-Rights Open ICD (DLV-01, \`DI-SESS-81248B\`)**, screen BOM components for obsolescence, and demonstrate core margins on benchtop hardware to pass **PM Gate 1**.

##### 3.1.2 Gate 2 — Field-Representative Prototype & Safety Release (WBS 1.1.2)

${isPws ? '- **Required Result:** Deliver ruggedized prototypes cleared for live host/range testing.\n- **Performance Standards:**' : 'Upon written PM Gate 1 authorization, the Contractor shall'} fabricate **[Qty: 4–6]** ruggedized prototypes conforming to \`DLV-01\`, obtain signed **Pre-Demo Safety Release (DLV-04, \`DI-SAFT-80102D\`)** closing all Cat I/II hazards, and execute iterative testing with Government witness access to pass **PM Gate 2**.

##### 3.1.3 Gate 3 — Operational Utility Demo, Residual Units & Level-2 TDP (WBS 1.1.3)

${isPws ? '- **Required Result:** Demonstrate full F3 subsystem performance in a relevant operational environment and deliver a clean transition package.\n- **Performance Standards:**' : 'Upon written PM Gate 2 authorization, the Contractor shall'} execute a witnessed Operational Utility Demonstration verifying 100% of \`[SPEC-SUB-002]\` thresholds (**DLV-03, \`DI-NDTI-80809B\`**), deliver **[Qty: X]** residual operational units, and deliver an as-built **\`MIL-STD-31000C\` Level-2 Developmental TDP (DLV-02, \`DI-SESS-81002F\`)** ready for **MTA Rapid Fielding**.`
  );
  out = applyStandardMtaGovernance(out, isPws, 'F3 Hardware Subsystem Redesign');
  return out;
}

/* ============================================================================
 * 2. CLEAN-SHEET NEW SYSTEM DEVELOPMENT (No legacy host F3 lock)
 * ========================================================================== */
function composeNewSystemMta(body, format) {
  let out = body;
  if (format === 'SOO') {
    out = replaceSection(
      out,
      /^###\s+2\.0\s+Scope/i,
      `### 2.0 Scope and PM-Tailored Clean-Sheet Gates (MTA · DoDI 5000.80)

Executed under **Middle Tier of Acquisition (\`DoDI 5000.80\`)**, this clean-sheet development replaces formal MCA \`SRR/SFR/PDR/CDR\` bureaucracy with **three PM-tailored Decision Gates** targeting a field-testable Residual Operational Capability (ROC) within **24–36 months**:

- **Gate 1 — Capability Trade & Net-New Open Architecture Lock (Base):** Synthesize requirements from the Capability Needs Statement, lock net-new MOSA external/module Open ICDs, and validate core feasibility on benchtop/SIL hardware.
- **Gate 2 — Integrated Field-Rep Prototype & Safety Release (Option / Proceed Gate):** Fabricate clean-sheet field-representative prototypes, obtain Pre-Demo Safety Release, and run warfighter utility touchpoints.
- **Gate 3 — Operational Utility Demo, ROC Delivery & Level-2 TDP (Option / Proceed Gate):** Pass witnessed operational demonstration, leave behind residual operational units with commercial quick-start guides, and deliver a \`MIL-STD-31000C\` Level-2 Developmental TDP for follow-on production.`
    );
    return out;
  }

  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 PM-Tailored Clean-Sheet Decision Gates (MTA · DoDI 5000.80)

Executed under **\`DoDI 5000.80\` MTA Rapid Prototyping**, this clean-sheet effort replaces formal MCA \`SRR/SFR/PDR/CDR\` ceremonies with **three (3) PM-tailored Decision Gates**:

- **Gate 1 — Clean-Sheet Architecture, Trade Studies & Net-New Open ICDs (WBS 1.1.1):** Decompose \`[CDD / CNS-001]\`, partition modular HW/SW boundaries, lock net-new Unlimited-Rights Open ICDs (\`DLV-01\`), and verify benchtop/SIL feasibility.
- **Gate 2 — Integrated Field-Rep Prototypes, Safety Release & User Touchpoint (WBS 1.1.2):** Fabricate **[Qty: 3–4]** ruggedized clean-sheet prototypes, secure Pre-Demo Safety Release (\`DLV-04\`), and incorporate warfighter touchpoint feedback.
- **Gate 3 — Operational Utility Demo, ROC Units & Level-2 TDP (WBS 1.1.3):** Pass witnessed operational demonstration (\`DLV-03\`), deliver residual operational units with commercial quick-reference guides, and deliver a \`MIL-STD-31000C\` Level-2 Developmental TDP (\`DLV-02\`) ready for **MTA Rapid Fielding** or **MCA** entry.`
  );
  out = replaceSection(
    out,
    /^###\s+2\.0\s+Applicable Documents/i,
    `### 2.0 Applicable Documents & Lean MTA Baselines

Documents below apply **solely to the exact tailored boundaries invoked in Section 3.0**. Order of precedence follows \`FAR 52.215-8\`. Heavyweight MCA documents (\`SEMP\`, \`DEMP\`, \`EIA-649C\` full CMP, \`SAE AS6500A\`, \`IPMDAR\`, \`FlexFile CSDR\`) are **waived under DoDI 5000.80**.

- **2.1 Governing Operational Baselines (Sec. J):** \`[CDD / CNS-001]\` (Capability Needs Statement), \`[ICD-EXT-001]\` (External System-of-Systems Interface Envelope).
- **2.2 Mandatory Tailored Standards:** \`DoDI 5000.80\` (MTA), \`10 U.S.C. § 4401\` (Net-New MOSA Open ICDs), \`MIL-STD-881F\` (Tailored Level 2–3 WBS), \`MIL-STD-31000C\` (Level-2 Developmental TDP *only*), \`MIL-STD-882E\` (Cat I/II Pre-Demo Safety Release), \`SAE AS5553E\` / \`AS6174A\`, \`NIST SP 800-171\` / \`DFARS 252.204-7012\`, and \`FAR 31.205-46\`.
- **2.3 Accepted Commercial Baselines:** \`ISO 9001\`, \`ASME Y14.100\`, and commercial environmental/EMI heritage.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.1\s+/i,
    `#### 3.1 Core Clean-Sheet Execution & PM-Tailored Gates (WBS 1.1)

##### 3.1.1 Gate 1 — Net-New Architecture, Open ICDs & Benchtop Validation (WBS 1.1.1)

The Contractor shall synthesize core mission thresholds from \`[CDD / CNS-001]\`, execute focused SWaP-C/architecture trade studies (indexed in \`DLV-06\` DAL), author net-new **Unlimited-Rights System & Module Open ICDs (DLV-01, \`DI-SESS-81248B\`)**, and verify functional feasibility on benchtop/SIL hardware to pass **PM Gate 1**.

##### 3.1.2 Gate 2 — Clean-Sheet Field Prototypes, Safety Release & User Touchpoint (WBS 1.1.2)

Upon PM Gate 1 authorization, the Contractor shall fabricate **[Qty: 3–4]** field-representative clean-sheet prototypes with baseline embedded software, obtain signed **Pre-Demo Safety Release (DLV-04, \`DI-SAFT-80102D\`)**, and conduct a structured Warfighter Utility Touchpoint to adjudicate Critical usability/safety findings prior to **PM Gate 2** exit.

##### 3.1.3 Gate 3 — Operational Utility Demo, ROC Handover & Level-2 TDP (WBS 1.1.3)

Upon PM Gate 2 authorization, the Contractor shall pass a witnessed Operational Utility Demonstration (**DLV-03, \`DI-NDTI-80809B\`**), deliver **[Qty: 3–4]** Residual Operational Capability (ROC) units with commercial quick-start guides, and deliver an as-built **\`MIL-STD-31000C\` Level-2 Developmental TDP (DLV-02, \`DI-SESS-81002F\`)** ready for **MTA Rapid Fielding** or **MCA** transition.`
  );
  out = applyStandardMtaGovernance(out, false, 'Clean-Sheet New System Development');
  return out;
}

/* ============================================================================
 * 3. PLATFORM MODIFICATION & A-KIT / B-KIT INTEGRATION
 * (CRITICAL NUANCE: NEVER waive Airworthiness/Safety, Bailment/GFRC, or Found-on-Arrival!)
 * ========================================================================== */
function composePlatformModMta(body) {
  let out = body;
  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 PM-Tailored Rapid Mod Decision Gates (MTA · DoDI 5000.80)

Executed under **\`DoDI 5000.80\` MTA**, this effort replaces multi-year MCA \`PDR/CDR/FRR\` binders with **three (3) PM-tailored Modification Gates** while **strictly preserving host-platform Airworthiness/Safety Release, Bailment/GFRC, and Found-on-Arrival protections**:

- **Gate 1 — As-Is Platform Survey & A/B-Kit Open ICD Lock (WBS 1.1.1):** Laser-scan representative host asset(s), partition Group A (host provisions) vs. Group B (mission LRUs), lock Unlimited-Rights A/B-Kit Open ICD (\`DLV-01\`), and verify SWaP-C/Weight & Balance margins.
- **Gate 2 — Trial Kit (\`KITPROOF\`) & Expedited Airworthiness / Safety Release (WBS 1.1.2):** Install Trial Kit on Government-bailed host asset, verify zero host interference and \`MIL-STD-464D\` E3 safety, and secure **Platform Safety / Flight Release (\`DLV-04\`)** + redlined Kit Drawings.
- **Gate 3 — Operational Demo & Rapid Fleet Kit Rollout Option (WBS 1.1.3):** Pass witnessed operational mission demo (\`DLV-03\`), deliver validated \`TCTO\`/\`MWO\` installation directives, and support accelerated fleet kit rollout with serialized Tail/Hull/VIN \`CSA\`.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.2\s+/i,
    `#### 3.2 Lean Mod Engineering, Open A/B-Kit ICDs & Serialized Tail/Hull CSA (WBS 1.2)

Formal MCA \`SEMP\`, \`DEMP\`, \`TRPP\` binders, and 3-tier RFA boards are **waived under DoDI 5000.80**. The Contractor shall maintain **Unlimited-Rights A-Kit/B-Kit Open ICDs (DLV-01, \`DI-SESS-81248B\`)**, continuous Government digital repo access (\`DLV-06\` DAL), and a **non-waivable Serialized Tail/Hull/VIN Configuration Status Accounting Ledger (DLV-07, \`DI-SESS-81253E\`)** recording exact installed kits and redlines on every modified host asset.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.5\s+/i,
    `#### 3.5 Lean Mod Schedule Controls & 5-Day Review Clock (WBS 1.5)

Formal \`IPMDAR\`, \`CFSR\`, and separated Agenda/Minutes CDRLs are **waived**. Deliver a concise bi-weekly **Kit Build, Host-Induction & Risk Tracker (DLV-05, \`DI-ADMN-81373\` tailored)**.
- **Accelerated Review Clock:** Buyer will approve or return consolidated comments on Approval (\`A\`) deliverables within **five (5) business days** (preserving host-platform induction slots).`
  );
  out = replaceSection(
    out,
    /^###\s+Appendix\s+B:/i,
    `### Appendix B: Streamlined MTA Platform-Mod Deliverables (7 Essential Deliverables)

*Waives legacy MCA paperwork while retaining non-negotiable Airworthiness/Safety, Kit Drawings, Open A/B-Kit ICD, and Tail/Hull CSA. \`A (5d)\` = 5-business-day review clock.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | A-Kit / B-Kit Open Interface Control Document (ICD — Unlimited Rights) | DI-SESS-81248B | 1.2 | Gate 1 / Post-KITPROOF | A (5d) |
| DLV-02 | Verified A-Kit / B-Kit Installation Drawings & \`TCTO\`/\`MWO\` Directives | DI-SESS-81000F / DI-TMSS-80527D | 1.1.2 | Post-KITPROOF | A (5d) |
| DLV-03 | Ground/Flight Integration, E3 & Operational Demo Report | DI-NDTI-80809B | 1.3 | **10 bus. days post-Demo** | A (5d) |
| DLV-04 | Platform Airworthiness / Safety Release (\`SAR\`) & Mishap Notice (**Non-Waivable**) | DI-SAFT-80102D / DI-SAFT-81563 | 1.4 | Pre-Trial / Event ≤4h | A (5d) |
| DLV-05 | Bi-Weekly Kit Build, Host-Induction & Top-5 Risk Tracker | DI-ADMN-81373 | 1.5 | Bi-Weekly | I |
| DLV-06 | Data Accession List (\`DAL\` — Laser Scans, Stress/W&B Models, Wire Lists) | DI-MGMT-81453C | 1.4 | Monthly (5d access) | I |
| DLV-07 | Serialized Tail / Hull / VIN Configuration Status Accounting (\`CSA\`) Ledger | DI-SESS-81253E | 1.2 | Per Modified Asset | I |`
  );
  return out;
}

/* ============================================================================
 * 4. AUTONOMOUS / UNMANNED SYSTEMS (Native MTA -> add MCA & OTA!)
 * ========================================================================== */
function composeUxSMca(body, format) {
  let out = body;
  if (format === 'SOO') {
    out = replaceSection(
      out,
      /^###\s+2\.0\s+Scope/i,
      `### 2.0 Scope & Formal MCA Program-of-Record Structure (DoDI 5000.85)

Executed as a **Major Capability Acquisition (\`DoDI 5000.85\`)** Program of Record for Group 3–5 Unmanned Systems, this effort retains dual-speed hardware/autonomy decoupling while enforcing full formal technical review gates (**SRR → PDR → CDR → TRR → PRR/MRL 8 → FCA/PCA**) on the airframe/vehicle hardware baseline alongside continuous CI/CD autonomy software drops.`
    );
    return out;
  }
  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 Formal MCA Program-of-Record Structure (DoDI 5000.85)

Executed under **\`DoDI 5000.85\` MCA** for enduring Program-of-Record Unmanned Systems:
- **Hardware Track (Formal MCA Milestones):** \`SRR/PDR\` (Allocated Baseline) → \`CDR\` (Build-to TDP) → \`TRR\` & Formal Qualification (\`MIL-STD-810H\`/\`461G\`/Cyber-EMSO) → \`FCA/PRR (MRL 8)\` → LRIP Lot (\`AS9102C\` FAI & \`PCA\` locking \`MIL-STD-31000C\` Level-3 TDP) while enforcing the **Unit Flyaway \`APUC\` ceiling**.
- **Autonomy Software Track (Continuous CI/CD):** Containerized autonomy drops deploy every 2–4 weeks via accredited SIL/HIL + \`RTA\` safety gates without reopening hardware baselines.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.5\s+/i,
    `#### 3.5 Formal MCA Program Controls & 10-Day Review Clock (WBS 1.5)

Maintain a full Level 3–4 \`MIL-STD-881F Appendix G\` **CWBS (\`DI-MGMT-81334D\`)**, logic-linked **Native IPMDAR IMS (\`DI-MGMT-81861D\`)**, monthly **CFSR (\`DI-MGMT-81468B\`)**, **RIO Risk Register (\`DI-MGMT-81809\`)**, and formal **TRPP (\`DI-SESS-82168\`)** + **RFA Closure Minutes (\`DI-ADMN-81250C\`)** at PDR, CDR, TRR, and PRR. Buyer review clock is **ten (10) business days** on Approval (\`A\`) CDRLs.`
  );
  return out;
}

/* ============================================================================
 * 5. SPACE SYSTEMS (Native MCA SOW / pLEO PWS -> add MTA & OTA!)
 * ========================================================================== */
function composeSpaceMta(body, format) {
  let out = body;
  if (format === 'PWS') {
    // PWS is already pLEO/MTA-lean; just clarify DoDI 5000.80 MTA Gate framing
    out = out.replace(/FFP Payable Milestone Structure/i, 'MTA Rapid Space Decision-Gate & On-Orbit Holdback Structure (DoDI 5000.80)');
    return out;
  }
  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 PM-Tailored MTA Space Gates & On-Orbit Holdback (DoDI 5000.80)

Executed under **\`DoDI 5000.80\` MTA**, this effort compresses traditional Class-A space reviews into **four (4) PM-tailored Space Gates** while **strictly preserving Launch Range Safety, \`DoDI 3100.12\` 5-year Orbital Debris Disposal, and \`SPD-5\` Space Cyber**:

- **Gate 1 — Open Payload/LV/Ground ICD Lock (Month 4):** Lock Unlimited-Rights ICDs (\`DLV-02\`) and commercial-heritage bus/parts risk posture (waiving Class-A \`TOR\` part-by-part screening).
- **Gate 2 — FlatSat / Ground Compatibility & CDR (Month 10):** Verify end-to-end TT&C link and flight software fault protection on FlatSat.
- **Gate 3 — Proto-Qual Acceptance, Range Safety & Launch (\`PSR\`/\`LRR\`, Month 20):** Complete workmanship \`TVAC\`/vibration acceptance, \`ODAR\`, \`SPD-5\` cyber attestation, and launch integration.
- **Gate 4 — Verified On-Orbit Checkout (\`OOC\` — 20% Holdback, Launch + 60–90d):** Final 20% payment releases strictly upon verified on-orbit mission performance.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.5\s+/i,
    `#### 3.5 Lean MTA Space Controls & 5-Day Review Clock (WBS 1.5)

Formal \`IPMDAR\`, \`CFSR\`, and Class-A \`SEMP\` binders are **waived under DoDI 5000.80**. Deliver a monthly **Launch-Manifest, AI&T Burn & Top-5 Risk Tracker (\`DI-ADMN-81373\` tailored)**. Buyer review clock is **five (5) business days** on Approval (\`A\`) deliverables.`
  );
  return out;
}

/* ============================================================================
 * 6. SOFTWARE, AI/ML & CLOUD (SWP -> OTA, DBS, FAR Part 12!)
 * ========================================================================== */
function composeSoftwareOta(body, format) {
  let out = body;
  if (format === 'SOO') {
    out = out.replace(/^##\s+STATEMENT OF OBJECTIVES \(SOO\)/m, '## REQUEST FOR PROTOTYPE PROPOSAL — SOFTWARE / AI OTA SOO (10 U.S.C. § 4022)');
    out = out.replace(
      /^- \*\*Solicitation \/ RFP Number:\*\*.*$/m,
      '- **RPP / Agreement Solicitation Number:** [RPP-XXXX-XXXX]\n- **Statutory Authority:** `10 U.S.C. § 4022` (Non-FAR Software / AI Prototype OTA)'
    );
    out = replaceSection(
      out,
      /^###\s+1\.0\s+/i,
      `### 1.0 Purpose, Non-FAR OTA Authority & \`§ 4022(f)\` Follow-On Production Notice

> **Non-FAR OTA & Follow-On Production Notice:** This software/AI prototype is solicited competitively under **\`10 U.S.C. § 4022\`** (exempt from FAR/DFARS) to attract Non-Traditional Defense Contractors (NTDCs) and commercial AI/software startups. Upon successful operational demonstration of the MVP/prototype, the Government reserves the right under **\`10 U.S.C. § 4022(f)\`** to award a non-competitive follow-on enterprise production/licensing OTA or FAR contract directly to the successful performer(s).`
    );
    return out;
  }

  out = out
    .replace(/^##\s+PERFORMANCE WORK STATEMENT \(PWS\)/m, '## SOFTWARE / AI MILESTONE AGREEMENT STATEMENT (10 U.S.C. § 4022 NON-FAR OTA)')
    .replace(
      /^- \*\*Solicitation \/ Contract Number:\*\*.*$/m,
      '- **Agreement Number:** [OTA-XXXX-XXXX]\n- **Statutory Authority:** `10 U.S.C. § 4022` (Non-FAR Prototype OTA)'
    );

  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 Fixed-Price Payable Sprint Milestones, \`§ 4022(d)\` & \`§ 4022(f)\` Follow-On

Executed under **\`10 U.S.C. § 4022\`** (not subject to FAR or DFARS). Performer affirms \`§ 4022(d)\` NTDC/small-business or ≥1/3 cost-share eligibility. Payment is tied to **Fixed-Price Payable Prototype Milestones**:
- **Payable Milestone 1 (\`20%\`, Day 45):** Accredited DevSecOps/Enclave Sandbox, Open API Schemas & Working Architecture Demo.
- **Payable Milestone 2 (\`40%\`, Day 120):** Working Operational MVP passing automated test, security/SBOM, and evaluation-set thresholds with live user touchpoints.
- **Payable Milestone 3 (\`40%\`, Day 180):** Production-Hardened Prototype Demo, full data/model sovereignty verification, and written **\`10 U.S.C. § 4022(f)\` Completion Certification** unlocking sole-source Follow-On Production / Enterprise Deployment.`
  );

  out = replaceSection(
    out,
    /^####\s+3\.6\s+/i,
    `#### 3.6 Bespoke Article-Level Software & Data IP Rights (Non-DFARS)

Governed exclusively by **Agreement Article [Y]** (*not* \`DFARS 252.227-7014\`): Performer retains 100% commercial ownership of pre-existing Background platform/framework code, while the Government retains **100% ownership and zero-external-training sovereignty** over all Government data, prompts, embeddings, fine-tuned weights, custom integration code, and Open API specifications.`
  );

  out = replaceSection(
    out,
    /^####\s+3\.10\s+/i,
    `#### 3.10 Agreements Officer (\`AO\`) Governance, Remote Delivery & Key Personnel

Only the **Agreements Officer (AO)** has authority to modify Agreement scope, Payable Milestones, or ceiling; the **AOR** verifies milestone demonstrations within **five (5) business days**. Travel is milestone-inclusive.`
  );

  return out;
}

function composeFar12Commercial(body) {
  let out = body;
  out = replaceSection(
    out,
    /^###\s+2\.0\s+Applicable Documents/i,
    `### 2.0 Applicable Commercial Baselines (\`FAR Part 12\` / \`FAR 52.212-4\`)

This acquisition is conducted as a **Commercial Product / Commercial Service under \`FAR Part 12\`**. Order of precedence follows **\`FAR 52.212-4(s)\`**; non-commercial defense cost-accounting, EVMS, and heavyweight DoDI 5000.85/88 reporting clauses are **excluded**.

- **2.1 Commercial Security & Cloud Baselines:** \`FedRAMP\` Moderate/High (or \`SOC 2 Type II\` / \`ISO 27001\` per enclave sensitivity), \`OMB M-22-09\` Zero Trust, \`Section 508 / WCAG 2.1 AA\`, and \`NIST SP 800-171\` only where CUI is handled.
- **2.2 Commercial Data Rights:** Governed by **\`FAR 12.211\` / \`FAR 12.212\`** (and \`DFARS 252.227-7015\` where DoD) respecting commercial platform licenses while preserving 100% Buyer ownership of Buyer data, custom configurations, and open APIs.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.5\s+/i,
    `#### 3.5 Commercial Service Governance & 5-Day Review Clock (WBS 1.5)

Replace formal DoD monthly reporting with commercial sprint/release dashboards, automated CI/CD or FinOps telemetry, and a concise monthly executive SLA summary. Buyer reviews milestone deliverables within **five (5) business days**.`
  );
  return out;
}

function composeCloudDbs(body) {
  let out = body;
  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 Defense Business Systems (\`DoDI 5000.75\`) Phased Wave Structure

Aligned to **\`DoDI 5000.75\` (Defense Business Systems)** Capability Planning → Requirements/BPR → Functional Requirements & Acquisition → Deployment:
- **Phase 1 — Business Process Reengineering (BPR), 6R Wave Plan & Accredited Landing Zone:** Align legacy business processes to cloud-native/COTS patterns, lock the 6R Wave Plan, and obtain Landing Zone \`ATO\`.
- **Phase 2 — Iterative Business Waves & Parallel Cutovers:** Execute audited mock migrations (100.0% financial/record reconciliation) and production wave cutovers with \`FedRAMP\`/\`IL-4/5\` inheritance.
- **Phase 3 — Legacy System Sunset & Audit Readiness:** Decommission legacy datacenters (\`NIST 800-88\`), verify FIAR/financial audit trail integrity, and transition to steady-state Cloud Ops.`
  );
  return out;
}

/* ============================================================================
 * 7. COTS/SaaS (SWP), CYBER (cATO), SERVICES (FAR 12), XaaS (CSO/OTA), ADVISORY (IDIQ)
 * ========================================================================== */
function composeCotsSwp(body) {
  let out = body;
  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 Software Acquisition Pathway (\`DoDI 5000.87\`) Continuous Release Structure

Executed under **\`DoDI 5000.87\` (SWP)** rather than a single big-bang ERP cutover:
- **Minimum Viable Product (\`MVP\`, ≤6 Months):** Stand up accredited SaaS/low-code tenant, configure core workflow slice (≥85% out-of-the-box), and deploy to pilot users for early Value Assessment.
- **Minimum Viable Capability Release (\`MVCR\`, ≤12 Months):** Complete automated API integrations, reconciled incremental data migrations, and full production release with automated regression pipelines.
- **Continuous Value Drops (Quarterly):** Deliver iterative configuration enhancements, automated SaaS upgrade validation, and quarterly Value Assessments tracked via DORA/flow metrics.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.5\s+/i,
    `#### 3.5 SWP Value Assessments, Flow Metrics & 5-Day Review Clock (WBS 1.5)

Replace legacy waterfall status decks with living backlog visibility, automated CI/CD release telemetry, and quarterly **SWP Value Assessments (\`DoDI 5000.87\`)**. Buyer reviews Approval (\`A\`) artifacts within **five (5) business days**.`
  );
  return out;
}

function composeCyberCato(body) {
  let out = body;
  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 Continuous ATO (\`cATO\`) & DevSecOps Security Cadence (\`DoDI 5000.87\`)

Replaces static 3-year RMF snapshot binders with **Continuous Authority to Operate (\`cATO\`)**:
- **Phase 1 — Pipeline Accreditation & \`OSCAL\` Automation (60–90 Days):** Embed automated SAST/DAST, container/SBOM scanning, and Infrastructure-as-Code compliance checks directly into the CI/CD pipeline, publishing living \`OSCAL\` evidence to \`eMASS\`.
- **Ongoing Operations — Active ConMon & Purple-Teaming:** Operate continuous vulnerability management (\`CISA KEV\` ≤48h–14d), automated drift detection, runtime behavioral telemetry, and semi-annual adversarial purple-team exercises sustaining continuous \`cATO\` authorization.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.5\s+/i,
    `#### 3.5 Continuous Compliance Telemetry & 5-Day Review Clock (WBS 1.5)

Deliver continuous machine-readable **\`OSCAL\` Control & POA&M feeds** and monthly CISA KEV / MTTR / purple-team scorecards in lieu of static quarterly security binders. Buyer ISSO/AO reviews exceptions within **five (5) business days**.`
  );
  return out;
}

function composeServicesFar12(body) {
  let out = body;
  out = replaceSection(
    out,
    /^###\s+2\.0\s+Applicable Documents/i,
    `### 2.0 Applicable Commercial Service Baselines (\`FAR Part 12\` / \`FAR 52.212-4\`)

Executed as a **Commercial Service under \`FAR Part 12\`** (compatible with GSA MAS / Federal Civilian / commercial-item DoD orders). Order of precedence follows **\`FAR 52.212-4(s)\`**; non-commercial defense cost-accounting, CAS, and heavyweight DoDI reporting clauses are **excluded**.

- **2.1 Governing Operational Envelope:** Section J Service Level Agreement (SLA) Matrix, Site/Asset Inventory, and Commercial Warranty Terms.
- **2.2 Commercial Quality, Safety & Cyber Baselines:** Industry-standard quality systems (\`ISO 9001\` / \`AS9110C\` / \`ISO 17025\` / \`ITIL v4\` as applicable), \`OSHA\`/environmental safety, \`Section 508\` (where user-facing), and \`FedRAMP\` / \`SOC 2 Type II\` / \`NIST SP 800-171\` solely where Buyer CUI is accessed.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.6\s+/i,
    `#### 3.6 Commercial Data Rights & Operational Records (\`FAR 12.211\` / \`12.212\`)

Contractor retains ownership of pre-existing commercial tooling, SOPs, and platform software under standard commercial license terms (\`FAR 12.211\` / \`12.212\`). Buyer retains **100% ownership and exportability** of all Buyer operational records, maintenance/incident histories, test datasets, and training materials generated under this contract.`
  );
  return out;
}

function composeXaasCsoOta(body) {
  let out = body;
  out = out
    .replace(/^##\s+PERFORMANCE WORK STATEMENT \(PWS\)/m, '## COMMERCIAL CAPACITY PILOT — CSO / OTA AGREEMENT STATEMENT (10 U.S.C. § 3458 / § 4022)')
    .replace(
      /^- \*\*Solicitation \/ Contract Number:\*\*.*$/m,
      '- **Agreement / CSO Order Number:** [CSO-OTA-XXXX-XXXX]\n- **Authority:** `10 U.S.C. § 3458` (CSO) / `10 U.S.C. § 4022` (Prototype OTA)'
    );
  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 Operational Capacity Pilot & Follow-On Enterprise Scale Hook (\`§ 4022(f)\` / \`FAR Part 12\`)

Executed as a rapid **6–12 Month Operational Capacity Pilot** under \`10 U.S.C. § 3458\` (CSO) or \`10 U.S.C. § 4022\` (Non-FAR OTA) to evaluate commercial capacity in live mission workflows before committing to an enterprise subscription:
- **Pilot Milestone 1 (Onboarding, Day 15):** Provision Buyer API credentials, sovereign tenant isolation, and sandbox verification.
- **Pilot Milestone 2 (Live Operational Trial, Months 2–6):** Deliver committed pilot capacity + metered surge tests against Section 4.0 Availability and Latency thresholds.
- **Enterprise Scale Trigger:** Successful completion of Pilot Milestone 2 establishes competitive eligibility for a **Follow-On Production / Enterprise Subscription** (\`10 U.S.C. § 4022(f)\` or \`FAR Part 12\` award) without re-competing.`
  );
  return out;
}

function composeIdiqTaskOrder(body, groupSlug) {
  let out = body;
  const label = groupSlug === 'engineering-advisory' ? 'Advisory & SETA' : 'Training & Enablement';
  out = out.replace(
    /^- \*\*Solicitation \/ Contract Number:\*\*.*$/m,
    '- **Master IDIQ Contract Number:** [IDIQ-XXXX-XXXX] (e.g., OASIS+ / SeaPort NxG / ASTRO)\n- **Task Order Number:** [TO-XXXX-XXXX] (`FAR Subpart 16.5`)'
  );
  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 Multi-Award IDIQ Task Order Structure (\`FAR Subpart 16.5\`)

This ${label} **Task Order** is issued under Master IDIQ **[IDIQ-XXXX-XXXX]**. Overarching labor categories, ceiling rates, \`DD Form 254\` facility clearances, \`FAR 9.5\` Organizational Conflict of Interest (OCI) firewalls, and general clauses are **incorporated by reference from the Base IDIQ** and are not duplicated here. This Task Order governs solely the order-specific deliverables, key personnel, Period of Performance (Base + Option Periods), and acceptance criteria below.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.10\s+/i,
    `#### 3.10 Task Order Governance, COR Authority & Base IDIQ Inheritance

All Master IDIQ terms (Non-Personal Services \`FAR 37.104\`, \`DFARS 211.106\` identification, \`FAR 9.5\` OCI firewall, and labor-rate ceilings) apply in full. Only the **Task Order Contracting Officer (TO-CO)** may modify Task Order scope, ceiling, or period of performance; the **Task Order COR** provides technical oversight and deliverable acceptance within **five (5) business days**.`
  );
  return out;
}

/* ============================================================================
 * Shared Helpers for Standard MTA & Non-FAR OTA Governance Blocks
 * ========================================================================== */
function applyStandardMtaGovernance(md, isPws, domainLabel) {
  let out = md;
  out = replaceSection(
    out,
    /^####\s+3\.2\s+/i,
    `#### 3.2 Lean Systems Engineering, Open Interfaces & Digital Visibility (WBS 1.2)

Formal MCA \`SEMP\`, \`DEMP\`, \`CMP\`, 10-day \`TRPP\` binders, 3-tier RFA boards, and \`FCA/PCA\` audits are **waived under DoDI 5000.80**. The Contractor shall maintain continuous Government read-only access to its native digital design repository (3D CAD/STEP AP242, BOM, Git tags) indexed via the **Data Accession List (DLV-06, \`DI-MGMT-81453C\`)**, keep the **Unlimited-Rights Open ICD (DLV-01)** 100% synchronized with prototype builds, and provide a concise as-built configuration snapshot at Gates 2 and 3.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.5\s+/i,
    `#### 3.5 Lean MTA Program Controls & Accelerated 5-Day Review Clock (WBS 1.5)

Formal \`IPMDAR\`, \`IMP\`, \`CFSR\`, \`Risk Management Plan\`, and separated Agenda/Minutes/TIM CDRLs are **waived**. Deliver a concise monthly **1-Page Gate Burn, Schedule & Top-5 Risk Tracker (DLV-05, \`DI-ADMN-81373\` tailored)** plus Gate briefing slides ≥3 business days pre-Gate.
- **Accelerated Bilateral Buyer Review Clock:** The Government will approve or return consolidated comments on all Approval (\`A\`) deliverables within **five (5) business days** of receipt.`
  );
  out = replaceSection(
    out,
    /^####\s+3\.6\s+/i,
    `#### 3.6 DAL-First Data Management & Upfront IP Rights (WBS 1.4)

Index working engineering analyses, CAD/FEA files, and test logs monthly in the **Data Accession List (DLV-06, \`DI-MGMT-81453C\`)** with 5-business-day digital retrieval. Maintain the upfront **IP / Data Rights Matrix (DLV-07, \`GRID\`)** per \`DFARS 252.227-7013/-7017\` securing **Unlimited Rights** in external Open ICDs (\`DLV-01\`) and Government-funded test telemetry while protecting pre-existing privately funded internal module IP.`
  );
  if (isPws) {
    out = replaceSection(
      out,
      /^###\s+4\.0\s+Performance Requirements Summary/i,
      `### 4.0 Performance Requirements Summary (MTA Decision-Gate PRS)

*(Note: Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| PWS Ref & WBS | PM Decision Gate / Objective | Performance Standard | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Incentive |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1 / 1.1.1) | Gate 1: Architecture & Open ICD | Open ICD locked with Unlimited Rights; benchtop margins verified | 100% interface compliance; 0 showstopper risks | Witnessed Benchtop Demo + DLV-01 | Gate 1 milestone release & Gate 2 proceed |
| PO-2 (3.1.2 / 1.1.2) | Gate 2: Field Prototype & Safety | Ruggedized prototypes delivered; Pre-Demo Safety Release approved | 0 open Cat I/II hazards; prototypes on schedule | Witnessed DT&E + DLV-04 Review | Gate 2 milestone release; hold live test until safety cleared |
| PO-3 (3.1.3 / 1.1.3) | Gate 3: Op Demo & Level-2 TDP | Operational demo meets thresholds; residual units + Level-2 TDP delivered | 100% Threshold pass; complete Level-2 TDP | Witnessed Op Demo + DLV-02, 03 | Final milestone release & Rapid Fielding eligibility |
| PO-4 (3.2, 3.5, 3.6) | Lean Visibility, DAL & IP Integrity | Living DAL repo, 1-page monthly tracker, zero hidden IP in Open ICD | ≥95% on-time updates; 5-day DAL retrieval; 0 IP traps | Monthly DAL & DLV-05, 07 Audit | Cure notice / IP remediation at Contractor cost |`
    );
  }
  out = replaceSection(
    out,
    /^###\s+Appendix\s+A:/i,
    `### Appendix A: Tailored Product-Oriented WBS (\`MIL-STD-881F\` — MTA Gate Aligned)

| WBS Code | Level | WBS Element Title | Scope Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Prime Mission Product — ${domainLabel} | 3.1 | Parent Summary |
| 1.1.1 | 3 | Gate 1: Architecture Lock, Open ICD & Benchtop Validation | 3.1.1 | DLV-01, DLV-06 |
| 1.1.2 | 3 | Gate 2: Field-Representative Prototype & Safety Release | 3.1.2 | DLV-04, DLV-06 |
| 1.1.3 | 3 | Gate 3: Operational Utility Demo, Residual Units & Level-2 TDP | 3.1.3 | DLV-02, DLV-03 |
| 1.2 | 2 | Lean Systems Engineering, Open Interfaces & Digital Repo | 3.2 | DLV-01, DLV-06 |
| 1.3 | 2 | Prototype Developmental Testing & Operational Demo | 3.3 | DLV-03 |
| 1.4 | 2 | Pre-Demo Safety Release, Data (\`DAL\`) & IP (\`GRID\`) | 3.4, 3.6 | DLV-04, DLV-06, DLV-07 |
| 1.5 | 2 | Lean MTA Program Controls, Cyber & Counterfeit Hygiene | 3.5, 3.7, 3.10 | DLV-05 |`
  );
  out = replaceSection(
    out,
    /^###\s+Appendix\s+B:/i,
    `### Appendix B: Streamlined MTA Data Requirements List (Capped at 7 Lean Deliverables)

*Tailored for \`DoDI 5000.80\` MTA (waiving legacy MCA paper CDRLs). \`A (5d)\` = Approval within **5 business days**; \`I\` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | External & Modular Open ICD (Unlimited Rights) | DI-SESS-81248B | 1.2 | Gate 1 / Gate 3 | A (5d) |
| DLV-02 | Level-2 Developmental TDP (\`MIL-STD-31000C\` Native CAD/STEP & BOM) | DI-SESS-81002F | 1.1.3 | Gate 3 (Transition) | A (5d) |
| DLV-03 | Test Cards, Operational Demo Telemetry Report & FRACAS-Lite Log | DI-NDTI-80809B | 1.3 | **10 bus. days post-Demo** | A (5d) |
| DLV-04 | Pre-Demo Safety Release (\`SAR\` — Cat I/II) & Mishap Notice | DI-SAFT-80102D / DI-SAFT-81563 | 1.4 | Pre-Gate 2 / Event ≤8h | A (5d) |
| DLV-05 | 1-Page Monthly Gate Burn, Schedule & Top-5 Risk Tracker / Gate Slides | DI-ADMN-81373 | 1.5 | Monthly / Gate - 3d | I |
| DLV-06 | Data Accession List (\`DAL\` — Living Digital Repo Index & Guides) | DI-MGMT-81453C | 1.4 | Monthly (5d access) | I |
| DLV-07 | Intellectual Property / Data Rights Matrix (\`GRID\`) | Contractual Attachment | 1.4 | Award / Gate 1 / Gate 3 | A (5d) |`
  );
  return out;
}

function applyHardwareOtaOverlay(mtaBody, format, groupSlug) {
  let out = mtaBody;
  if (format === 'SOO') {
    out = out.replace(/^##\s+STATEMENT OF OBJECTIVES \(SOO\)/m, '## REQUEST FOR PROTOTYPE PROPOSAL — STATEMENT OF OBJECTIVES (OTA SOO)');
    out = out.replace(
      /^- \*\*Solicitation \/ RFP Number:\*\*.*$/m,
      '- **RPP / Agreement Solicitation Number:** [RPP-XXXX-XXXX]\n- **Statutory Authority:** `10 U.S.C. § 4022` (Non-FAR Prototype OTA)'
    );
    out = out.replace(
      /^###\s+1\.0\s+.*$/m,
      `### 1.0 Purpose, Statutory Authority & \`§ 4022(f)\` Follow-On Production Notice\n\n> **Non-FAR OTA & Follow-On Production Notice:** This prototype project is solicited competitively under **\`10 U.S.C. § 4022\`** (not subject to the FAR or DFARS). Upon successful completion of the prototype Payable Milestones, the Government reserves the right under **\`10 U.S.C. § 4022(f)\`** to award a non-competitive follow-on production OTA or FAR contract for up to **[Qty: X units / \\$Y ceiling]** directly to the successful performer(s).`
    );
    return out;
  }

  out = out
    .replace(/^##\s+(STATEMENT OF WORK \(SOW\)|PERFORMANCE WORK STATEMENT \(PWS\))/m, '## MILESTONE AGREEMENT STATEMENT (10 U.S.C. § 4022 NON-FAR OTA)')
    .replace(
      /^- \*\*Solicitation \/ Contract Number:\*\*.*$/m,
      '- **Agreement Number:** [OTA-XXXX-XXXX]\n- **Statutory Authority:** `10 U.S.C. § 4022` (Non-FAR Prototype OTA)'
    );

  const isSpace = groupSlug === 'space-systems-payload';
  const isMod = groupSlug === 'platform-modification-integration';

  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 Fixed-Price Payable Milestones, \`§ 4022(d)\` Eligibility & \`§ 4022(f)\` Follow-On Production

This Agreement is executed under **\`10 U.S.C. § 4022\`** and is **not subject to the FAR or DFARS**. Performer affirms statutory \`§ 4022(d)\` eligibility (*NTDC/nonprofit significant participation, 100% small business/NTDC, or ≥1/3 non-Federal cost share*). Payment is tied strictly to **Fixed-Price Payable Milestones** (travel-inclusive):

- **Payable Milestone 1 (\`20%\`):** ${isMod ? 'As-Is Host Survey, A/B-Kit Architecture & External Open ICD (`ART-01`)' : isSpace ? 'Open Payload/LV/Ground ICD Lock & FlatSat Architecture (`ART-01`)' : 'Architecture Lock, Commercial BOM & External Open Interface Spec (`ART-01`)'}.
- **Payable Milestone 2 (\`40%\`):** ${isMod ? 'Trial Kit (`KITPROOF`) Installation & Platform Safety / Flight Release (`ART-04`)' : isSpace ? 'Proto-Qual Vehicle Acceptance (`TVAC`/Vib), Range Safety (`ODAR`) & Launch (`ART-04`)' : 'Ruggedized Prototype Delivery, Pre-Demo Safety Clearance (`ART-04`) & Dry-Run Checkout'}.
- **Payable Milestone 3 (\`40%\`):** ${isSpace ? 'Verified On-Orbit Checkout (`OOC`, `ART-03`) & `10 U.S.C. § 4022(f)` Constellation Follow-On Certification' : 'Witnessed Operational Demonstration (`ART-03`), Commercial Transition Pack (`ART-02`), and written **`10 U.S.C. § 4022(f)` Prototype Completion Certification** unlocking sole-source Follow-On Production up to **[Qty: X units / \\$Y ceiling]**'}.`
  );

  out = replaceSection(
    out,
    /^###\s+2\.0\s+Applicable Documents/i,
    `### 2.0 Applicable Baselines (Non-FAR / Commercial-First)

**FAR and DFARS clauses do not apply** unless explicitly negotiated into an Agreement Article. Order of precedence follows **Agreement Article [X]**.

- **2.1 Governing Technical Envelope:** Attachment 1 (Mission Performance Thresholds) and Attachment 2 (External Host / System Interface Envelope).
- **2.2 Accepted Commercial & Statutory Baselines:** Commercial OEM engineering/quality standards (\`ISO 9001\`, \`ASME Y14.100\`, \`RTCA DO-160\`) serve as primary baselines. Non-FAR statutory mandates apply where triggered: **Section 889 / FOCI** component bans${groupSlug === 'autonomous-unmanned-systems' ? ' (including `NDAA Section 848` Blue UAS restrictions)' : ''}, \`OSHA\`/range safety${isSpace ? ', `DoDI 3100.12` orbital debris & `SPD-5` space cyber' : ''}, and \`NIST SP 800-171\` *only* if Government-furnished CUI is transferred under Agreement Article [Z].`
  );

  out = replaceSection(
    out,
    /^####\s+3\.6\s+/i,
    `#### 3.6 Bespoke Article-Level IP & Data Rights (Non-DFARS)

Governed exclusively by **Agreement Article [Y]** and **\`ART-06\` (Background / Foreground IP Schedule)**—*not* \`DFARS 252.227-7013/-7014\`: Performer retains 100% commercial ownership of pre-existing Background IP isolated at the internal module level, while granting the Government royalty-free Unlimited / Government Purpose Rights to **External Open Interface Specs (\`ART-01\`)** and demonstration telemetry (\`ART-03\`).`
  );

  out = replaceSection(
    out,
    /^####\s+3\.9\s+/i,
    `#### 3.9 Government Property, Test Access & AOR Obligations (Non-CWBS)

Any Government property${isMod ? ' (including bailed host aircraft/vessels/vehicles, with Found-on-Arrival pre-existing host defects excluded from FFP milestones)' : ''} is governed by the **Agreement Property & Risk Article** (not \`FAR 52.245-1\`). The Government provides Attachment 1–2 baselines, scheduled test/range access, and enforces the **5-business-day** AOR Payable Milestone review clock.`
  );

  out = replaceSection(
    out,
    /^####\s+3\.10\s+/i,
    `#### 3.10 Agreements Officer (\`AO\`) Authority, Travel & Key Personnel

Only the **Agreements Officer (AO)** may modify Agreement scope, Payable Milestones, price, or schedule; the **Agreements Officer's Representative (AOR)** performs technical verification. Travel is milestone-inclusive (no JTR pre-approval). Notify the AOR within 5 business days of any Principal Investigator / Technical Lead change.`
  );

  out = replaceSection(
    out,
    /^###\s+Appendix\s+B:/i,
    `### Appendix B: Lightweight Commercial Artifact Schedule (No \`DD Form 1423\` Bloat)

*\`A (5d)\` = AOR Acceptance within **5 business days**; \`I\` = Information.*

| ID | Commercial Artifact Title | Format / Standard | WBS | Due / Milestone | Appr. |
| --- | --- | --- | --- | --- | --- |
| ART-01 | External Open Interface Spec (ICD) | Commercial Open Spec | 1.2 | MS 1 / MS 3 | A (5d) |
| ART-02 | Commercial Transition Package (Native CAD/STEP, BOM, Unit Production Estimate) | Native Digital Repo Export | 1.1.3 | MS 3 (\`§ 4022(f)\`) | A (5d) |
| ART-03 | Demo Test Cards, Operational Telemetry Report & Anomaly Log | Commercial Report + Raw Data | 1.3 | MS 2 & MS 3 (+10d) | A (5d) |
| ART-04 | Pre-Demo Safety${isMod ? ' / Airworthiness' : isSpace ? ' / Range & ODAR' : ''} Clearance (Cat I/II & Mishap ≤8h) | Concise Safety Memo | 1.4 | Pre-MS 2 | A (5d) |
| ART-05 | 1-Page Monthly Milestone Progress, Top-5 Risk Tracker & Repo Index | Commercial Slide / Living Repo | 1.5 | Monthly / MS - 3d | I |
| ART-06 | Negotiated Background & Foreground IP Rights Schedule (Article [Y]) | Agreement Attachment | 1.4 | Execution / MS 3 | A (5d) |`
  );

  return out;
}

/* ============================================================================
 * Public Entry Point
 * ========================================================================== */
export function composeTemplateForPathway(body, meta, pathway) {
  const groupSlug = meta.groupSlug;
  const defaultPw = getDefaultPathwayForGroup(groupSlug);

  if (!pathway || !defaultPw || pathway === defaultPw) {
    const pm = PATHWAY_META[defaultPw];
    return {
      body,
      editionLabel: meta.editionLabel || (pm ? pm.editionLabel : 'Government (FAR / DoD)'),
      contractTypes: meta.contractTypes || '',
    };
  }

  const pm = PATHWAY_META[pathway];
  let composedBody = body;

  if (groupSlug === 'hardware-redesign') {
    const mta = composeHardwareRedesignMta(body, meta.format);
    composedBody = pathway === 'mta' ? mta : applyHardwareOtaOverlay(mta, meta.format, groupSlug);
  } else if (groupSlug === 'new-system-development') {
    const mta = composeNewSystemMta(body, meta.format);
    composedBody = pathway === 'mta' ? mta : applyHardwareOtaOverlay(mta, meta.format, groupSlug);
  } else if (groupSlug === 'platform-modification-integration') {
    const mta = composePlatformModMta(body);
    composedBody = pathway === 'mta' ? mta : applyHardwareOtaOverlay(mta, meta.format, groupSlug);
  } else if (groupSlug === 'autonomous-unmanned-systems') {
    if (pathway === 'mca') composedBody = composeUxSMca(body, meta.format);
    else if (pathway === 'ota') composedBody = applyHardwareOtaOverlay(body, meta.format, groupSlug);
  } else if (groupSlug === 'space-systems-payload') {
    const mta = composeSpaceMta(body, meta.format);
    composedBody = pathway === 'mta' ? mta : applyHardwareOtaOverlay(mta, meta.format, groupSlug);
  } else if (groupSlug === 'agile-software-devsecops' || groupSlug === 'ai-ml-engineering') {
    if (pathway === 'ota') composedBody = composeSoftwareOta(body, meta.format);
    else if (pathway === 'far12') composedBody = composeFar12Commercial(body);
  } else if (groupSlug === 'cloud-migration-modernization') {
    if (pathway === 'dbs') composedBody = composeCloudDbs(body);
    else if (pathway === 'far12') composedBody = composeFar12Commercial(body);
  } else if (groupSlug === 'cots-saas-integration') {
    if (pathway === 'swp') composedBody = composeCotsSwp(body);
    else if (pathway === 'far12') composedBody = composeFar12Commercial(body);
  } else if (groupSlug === 'cybersecurity-rmf-ato') {
    if (pathway === 'cato') composedBody = composeCyberCato(body);
    else if (pathway === 'far12') composedBody = composeFar12Commercial(body);
  } else if (
    groupSlug === 'depot-mro-sustainment' ||
    groupSlug === 'it-managed-services' ||
    groupSlug === 'logistics-3pl-supply-chain' ||
    groupSlug === 'cls-pbl-fleet-sustainment' ||
    groupSlug === 'independent-vv-testing'
  ) {
    if (pathway === 'far12') composedBody = composeServicesFar12(body);
  } else if (groupSlug === 'product-capacity-as-a-service') {
    if (pathway === 'cso') composedBody = composeXaasCsoOta(body);
  } else if (groupSlug === 'engineering-advisory' || groupSlug === 'training-curriculum-delivery') {
    if (pathway === 'idiq') composedBody = composeIdiqTaskOrder(body, groupSlug);
    else if (pathway === 'far12') composedBody = composeServicesFar12(body);
  }

  const contractTypesByPathway = {
    mca: 'CPIF, FPIF, Phased MCA Milestones (DoDI 5000.85)',
    mta: 'FPIF, FFP PM Decision Gates, MTA (DoDI 5000.80)',
    ota: 'Fixed-Price Payable Milestones, Non-FAR OTA (10 U.S.C. § 4022)',
    swp: 'FFP Agile Capacity Pods, Modular SWP Orders (DoDI 5000.87)',
    dbs: 'FFP Business Wave Milestones, DoDI 5000.75 DBS',
    far12: 'FAR Part 12 Commercial Services (FFP / Subscription)',
    pbsa: 'FFP Performance-Based Services (DoDI 5000.74 / FAR 37.6)',
    cato: 'FFP Agile SecOps & Continuous ATO (DoDI 5000.87)',
    cso: 'CSO / OTA Operational Capacity Pilot (10 U.S.C. § 3458 / § 4022)',
    idiq: 'Multi-Award IDIQ Task Order (FAR Subpart 16.5)',
  };

  return {
    body: composedBody,
    editionLabel: pm ? pm.editionLabel : 'Government (FAR / DoD)',
    contractTypes: contractTypesByPathway[pathway] || meta.contractTypes || '',
  };
}

/**
 * Lightweight, zero-dependency Markdown -> HTML renderer for statically rendering
 * composed pathway variants in Astro at build time.
 */
function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderInlineHtml(text) {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return out;
}

export function renderMarkdownToHtml(md) {
  const lines = md.split(/\r?\n/);
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line || line.startsWith('<!--')) {
      i++;
      continue;
    }
    if (/^---+$/.test(line)) {
      html.push('<hr />');
      i++;
      continue;
    }
    if (line.startsWith('|')) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const rows = tableLines
        .filter((l) => !/^\|\s*(?::?-{2,}:?\s*\|)+$/.test(l))
        .map((l) =>
          l
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((c) => c.trim())
        );
      if (rows.length > 0) {
        const thead = `<thead><tr>${rows[0].map((c) => `<th>${renderInlineHtml(c)}</th>`).join('')}</tr></thead>`;
        const tbody = `<tbody>${rows
          .slice(1)
          .map((r) => `<tr>${r.map((c) => `<td>${renderInlineHtml(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody>`;
        html.push(`<table>${thead}${tbody}</table>`);
      }
      continue;
    }
    const h = line.match(/^(#{1,5})\s+(.*)$/);
    if (h) {
      const lvl = h[1].length;
      const slug = h[2]
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      html.push(`<h${lvl} id="${slug}">${renderInlineHtml(h[2])}</h${lvl}>`);
      i++;
      continue;
    }
    if (line.startsWith('> ')) {
      const q = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        q.push(lines[i].trim().slice(2).trim());
        i++;
      }
      html.push(`<blockquote><p>${renderInlineHtml(q.join(' '))}</p></blockquote>`);
      continue;
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const items = [];
      while (i < lines.length && (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))) {
        items.push(`<li>${renderInlineHtml(lines[i].trim().slice(2).trim())}</li>`);
        i++;
      }
      html.push(`<ul>${items.join('')}</ul>`);
      continue;
    }
    html.push(`<p>${renderInlineHtml(line)}</p>`);
    i++;
  }

  return html.join('\n');
}

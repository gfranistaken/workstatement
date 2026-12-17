/**
 * Shared Composable Pathway Engine (ESM — used by both Astro pages and generate-downloads.mjs).
 * Allows a single Domain Technical Core template (e.g., hardware-redesign) to cleanly compose
 * doctrinally accurate MCA (DoDI 5000.85), MTA (DoDI 5000.80), and OTA (10 U.S.C. § 4022)
 * editions — both on the web page and in downloadable .docx / -wbs.docx / .md files.
 */

export const PATHWAY_ENABLED_GROUPS = new Set(['hardware-redesign']);

export const PATHWAY_OPTIONS = [
  {
    id: 'mca',
    label: 'MCA (DoDI 5000.85)',
    shortLabel: 'MCA',
    hint: 'Formal PDR / PTA / CDR / FCA-PCA reviews, full CDRL matrix & 10-day review clock',
    editionLabel: 'Government (FAR / DoD · MCA)',
  },
  {
    id: 'mta',
    label: 'MTA (DoDI 5000.80)',
    shortLabel: 'MTA',
    hint: 'PM-tailored Decision Gates (1–3), waived SEMP/IPMDAR/FCA-PCA, 7 lean deliverables & 5-day clock',
    editionLabel: 'Government (DoDI 5000.80 · MTA)',
  },
  {
    id: 'ota',
    label: 'OTA (10 U.S.C. § 4022)',
    shortLabel: 'OTA',
    hint: 'Non-FAR Payable Milestones, AO/AOR governance, bespoke IP Article, 6 commercial artifacts & §4022(f) follow-on',
    editionLabel: 'Government (Non-FAR OTA · 10 U.S.C. § 4022)',
  },
];

/**
 * Replace a markdown section starting at a heading matching `headingRegex` up to the next
 * heading of the same or higher level (fewer or equal `#`).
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

function composeMta(body, format) {
  let out = body;

  if (format === 'SOO') {
    out = replaceSection(
      out,
      /^###\s+2\.0\s+Scope/i,
      `### 2.0 Scope and PM-Tailored Decision Gates (MTA · DoDI 5000.80)

This Middle Tier of Acquisition (MTA) effort replaces legacy Major Capability Acquisition (MCA) milestone bureaucracy with **three PM-tailored Decision Gates** focused on rapidly delivering a field-testable Form-Fit-Function (F3) replacement subsystem within **24–36 months**:

- **Gate 1 — Architecture & Open-Interface Lock (Base):** Confirm 100% F3 host compatibility, lock the Unlimited-Rights Open ICD, and demonstrate core feasibility on benchtop/SIL hardware.
- **Gate 2 — Field-Representative Prototype & Safety Release (Option / Proceed Gate):** Fabricate ruggedized prototypes, complete Pre-Demo Safety Release, and execute iterative operational testing in relevant environments.
- **Gate 3 — Operational Utility Demo & Transition Package (Option / Proceed Gate):** Verify threshold performance in a witnessed demonstration, deliver residual operational units, and provide a \`MIL-STD-31000C\` Level-2 Developmental TDP ready for **MTA Rapid Fielding** or follow-on production.

Gate entrance and exit criteria are tailored directly by the Program Manager (PM) rather than bound to formal DoDI 5000.85 PDR/CDR/FCA-PCA checklists.`
    );
    out = replaceSection(
      out,
      /^####\s+3\.2\s+Schedule/i,
      `#### 3.2 Schedule & PM-Tailored Gate Objectives

- **Gate 1 Exit (Target: [4–6] Months ARO):** Approved Open ICD, F3 margin proof, and benchtop feasibility demo—waiving formal SEMP, DEMP, and multi-week TRPP binders.
- **Gate 2 Exit (Target: [12–16] Months ARO):** Delivered field-representative prototypes, approved Pre-Demo Safety Release (Cat I/II), and empirical developmental test results.
- **Gate 3 Exit (Target: [20–24] Months ARO):** Passed witnessed Operational Utility Demo, delivered residual operational units, and accepted Level-2 Developmental TDP + Open ICDs ready for rapid fielding.`
    );
    return out;
  }

  const isPws = format === 'PWS';

  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 PM-Tailored Decision-Gate Structure (MTA · DoDI 5000.80)

Executed under **Middle Tier of Acquisition (\`DoDI 5000.80\`)**, this effort replaces legacy MCA milestone reviews (\`PDR/CDR/FCA/PCA\`) with **three (3) PM-tailored Decision Gates** *(structured as technical proceed gates or severable Option CLINs)*:

- **Gate 1 — Architecture, F3 Compatibility & Open-ICD Lock (WBS 1.1.1):** Confirm 100% mechanical/electrical/thermal Form-Fit-Function compatibility with the host envelope, lock the Unlimited-Rights Open ICD (\`DLV-01\`), and verify core feasibility on benchtop hardware.
- **Gate 2 — Field-Representative Prototype & Pre-Demo Safety Release (WBS 1.1.2):** Fabricate **[Qty: 4–6]** ruggedized prototypes, obtain Pre-Demo Safety Release (\`DLV-04\`), and complete iterative developmental testing in relevant environments.
- **Gate 3 — Operational Utility Demo, Residual Units & Transition TDP (WBS 1.1.3):** Pass witnessed operational demonstration (\`DLV-03\`), deliver residual operational replacement units, and hand over a \`MIL-STD-31000C\` Level-2 Developmental TDP (\`DLV-02\`) ready for **MTA Rapid Fielding** or competitive follow-on production.`
  );

  out = replaceSection(
    out,
    /^###\s+2\.0\s+Applicable Documents/i,
    `### 2.0 Applicable Documents & Lean MTA Baselines

Documents below apply **solely to the exact tailored boundaries invoked in Section 3.0**. Order of precedence follows \`FAR 52.215-8\`. Heavyweight MCA documents (\`SEMP\`, \`DEMP\`, \`EIA-649C\` full CMP, \`SAE AS6500A\`, \`MIL-STD-31000C\` Level-3 TDP, and \`IPMDAR\`) are **intentionally excluded**.

- **2.1 Governing Technical Baselines (Sec. J):** \`[SPEC-SUB-002]\` (Subsystem Performance Thresholds), \`[ICD-SUB-003]\` (Host Mechanical, Electrical & Thermal Interface Envelope).
- **2.2 Mandatory Tailored Standards:** \`DoDI 5000.80\` (MTA), \`10 U.S.C. § 4401\` (MOSA Open ICDs), \`MIL-STD-881F\` (Tailored Level 2–3 WBS), \`MIL-STD-31000C\` (Level-2 Developmental TDP *only*), \`MIL-STD-882E\` (Cat I/II Pre-Demo Safety Release *only*), \`SAE AS5553E\` / \`AS6174A\` (counterfeit prevention on safety-critical parts), \`NIST SP 800-171\` / \`DFARS 252.204-7012\`, and \`FAR 31.205-46\`.
- **2.3 Accepted Commercial Baselines:** \`ISO 9001\` (or \`AS9100D\`), \`ASME Y14.100\`, and \`RTCA DO-160\` / OEM environmental test heritage where representative of the host operating envelope.`
  );

  out = replaceSection(
    out,
    /^####\s+3\.1\s+/i,
    `#### 3.1 Core Hardware Redesign & PM-Tailored Gate Execution (WBS 1.1)

##### 3.1.1 Gate 1 — F3 Architecture Lock & Benchtop Feasibility (WBS 1.1.1)

${isPws ? '- **Required Result:** Validate a drop-in Form-Fit-Function (F3) replacement architecture requiring zero host platform modifications.\n- **Performance Standards:**' : 'The Contractor shall validate a drop-in Form-Fit-Function (F3) replacement architecture requiring zero host platform modifications:'} Confirm 100% mechanical, electrical, and thermal compliance with \`[ICD-SUB-003]\` in the **Unlimited-Rights Open ICD (DLV-01, \`DI-SESS-81248B\`)**, screen BOM components for obsolescence/DMSMS, and demonstrate core functional margins on benchtop hardware to pass **PM Gate 1**.

##### 3.1.2 Gate 2 — Field-Representative Prototype & Safety Release (WBS 1.1.2)

${isPws ? '- **Required Result:** Deliver ruggedized, field-representative replacement prototypes cleared for live host/range testing.\n- **Performance Standards:**' : 'Upon written PM Gate 1 authorization, the Contractor shall'} fabricate **[Qty: 4–6]** ruggedized prototypes conforming to \`DLV-01\`, obtain signed **Pre-Demo Safety Release (DLV-04, \`DI-SAFT-80102D\`)** closing all Cat I/II hazards, and execute iterative developmental testing with Government witness access to pass **PM Gate 2**.

##### 3.1.3 Gate 3 — Operational Utility Demo, Residual Units & Level-2 TDP (WBS 1.1.3)

${isPws ? '- **Required Result:** Demonstrate full F3 subsystem performance in a relevant operational environment and deliver a clean transition data package.\n- **Performance Standards:**' : 'Upon written PM Gate 2 authorization, the Contractor shall'} execute a witnessed Operational Utility Demonstration verifying 100% of \`[SPEC-SUB-002]\` threshold requirements (**DLV-03, \`DI-NDTI-80809B\`**), deliver **[Qty: X]** residual operational replacement units, and deliver an as-built **\`MIL-STD-31000C\` Level-2 Developmental TDP (DLV-02, \`DI-SESS-81002F\`)** ready for **MTA Rapid Fielding** or competitive follow-on production.`
  );

  out = replaceSection(
    out,
    /^####\s+3\.2\s+/i,
    `#### 3.2 Lean Systems Engineering, Open Interfaces & Digital Visibility (WBS 1.2)

Formal MCA \`SEMP\`, \`DEMP\`, \`CMP\`, 10-day \`TRPP\` binders, 3-tier RFA boards, and \`FCA/PCA\` audits are **waived under DoDI 5000.80**. The Contractor shall maintain continuous Government read-only access to its native digital design repository (3D CAD/STEP AP242, BOM, Git firmware tags) indexed via the **Data Accession List (DLV-06, \`DI-MGMT-81453C\`)**, keep the **Unlimited-Rights Open ICD (DLV-01)** 100% synchronized with prototype builds, and provide a concise as-built configuration snapshot at Gates 2 and 3.`
  );

  out = replaceSection(
    out,
    /^####\s+3\.5\s+/i,
    `#### 3.5 Lean MTA Program Controls & Accelerated 5-Day Review Clock (WBS 1.5)

Formal \`IPMDAR\`, \`IMP\`, \`CFSR\`, \`Risk Management Plan\`, and separated Agenda/Minutes/TIM CDRLs are **waived**. The Contractor shall deliver a concise monthly **1-Page Gate Burn, Schedule & Top-5 Risk Tracker (DLV-05, \`DI-ADMN-81373\` tailored)** plus Gate briefing slides ≥3 business days pre-Gate.
- **Accelerated Bilateral Buyer Review Clock:** The Government will approve or return consolidated comments on all Approval (\`A\`) deliverables within **five (5) business days** of receipt. Delays beyond 5 business days entitle the Contractor to a day-for-day Gate schedule adjustment.`
  );

  out = replaceSection(
    out,
    /^####\s+3\.6\s+/i,
    `#### 3.6 DAL-First Data Management & Upfront IP Rights (WBS 1.4)

Index working engineering analyses, CAD/FEA files, and test logs monthly in the **Data Accession List (DLV-06, \`DI-MGMT-81453C\`)** with 5-business-day digital retrieval. Maintain the upfront **IP / Data Rights Matrix (DLV-07, \`GRID\`)** per \`DFARS 252.227-7013/-7017\` securing **Unlimited Rights** in the Form-Fit-Function Open ICD (\`DLV-01\`) and Government-funded test telemetry while protecting pre-existing privately funded internal module IP.`
  );

  if (isPws) {
    out = replaceSection(
      out,
      /^###\s+4\.0\s+Performance Requirements Summary/i,
      `### 4.0 Performance Requirements Summary (MTA Decision-Gate PRS)

*(Note: Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| PWS Ref & WBS | PM Decision Gate / Objective | Performance Standard | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Incentive |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1 / 1.1.1) | Gate 1: F3 Architecture & Open ICD | 100% host F3 compatibility locked in Unlimited-Rights Open ICD; benchtop margins verified | 100% \`[ICD-SUB-003]\` compliance; 0 showstopper risks | Witnessed Benchtop Demo + DLV-01 | Gate 1 milestone release & Gate 2 proceed; rework at Contractor cost |
| PO-2 (3.1.2 / 1.1.2) | Gate 2: Field Prototype & Safety | Ruggedized prototypes delivered; Pre-Demo Safety Release approved | 0 open Cat I/II safety hazards; prototypes on schedule | Witnessed DT&E + DLV-04 Review | Gate 2 milestone release; hold live testing until safety cleared |
| PO-3 (3.1.3 / 1.1.3) | Gate 3: Op Demo & Level-2 TDP | Operational demo meets \`[SPEC-SUB-002]\` thresholds; residual units + Level-2 TDP delivered | 100% Threshold pass; complete Level-2 TDP & transition pack | Witnessed Op Demo + DLV-02, 03 | Final milestone release & Rapid Fielding eligibility |
| PO-4 (3.2, 3.5, 3.6) | Lean Visibility, DAL & IP Integrity | Living DAL repository, 1-page monthly tracker, zero hidden IP in Open ICD | ≥95% on-time updates; 5-day DAL retrieval; 0 IP traps | Monthly DAL & DLV-05, 07 Audit | Cure notice / IP remediation at Contractor cost; CPARS impact |`
    );
  }

  out = replaceSection(
    out,
    /^###\s+Appendix\s+A:/i,
    `### Appendix A: Tailored Product-Oriented WBS (\`MIL-STD-881F\` — MTA Gate Aligned)

| WBS Code | Level | WBS Element Title | Scope Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Prime Mission Product — F3 Hardware Subsystem Redesign | 3.1 | Parent Summary |
| 1.1.1 | 3 | Gate 1: F3 Architecture Lock, Open ICD & Benchtop Validation | 3.1.1 | DLV-01, DLV-06 |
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

*Tailored for \`DoDI 5000.80\` MTA (waiving 17+ legacy MCA paper CDRLs). \`A (5d)\` = Approval within **5 business days**; \`I\` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | Form-Fit-Function External Open ICD (Unlimited Rights) | DI-SESS-81248B | 1.2 | Gate 1 / Gate 3 | A (5d) |
| DLV-02 | Level-2 Developmental TDP (\`MIL-STD-31000C\` Native CAD/STEP & BOM) | DI-SESS-81002F | 1.1.3 | Gate 3 (Transition) | A (5d) |
| DLV-03 | Test Cards, Operational Demo Telemetry Report & FRACAS-Lite Log | DI-NDTI-80809B | 1.3 | **10 bus. days post-Demo** | A (5d) |
| DLV-04 | Pre-Demo Safety Release (\`SAR\` — Cat I/II) & Mishap Notice | DI-SAFT-80102D / DI-SAFT-81563 | 1.4 | Pre-Gate 2 / Event ≤8h | A (5d) |
| DLV-05 | 1-Page Monthly Gate Burn, Schedule & Top-5 Risk Tracker / Gate Slides | DI-ADMN-81373 | 1.5 | Monthly / Gate - 3d | I |
| DLV-06 | Data Accession List (\`DAL\` — Living Digital Repo Index & Guides) | DI-MGMT-81453C | 1.4 | Monthly (5d access) | I |
| DLV-07 | Intellectual Property / Data Rights Matrix (\`GRID\`) | Contractual Attachment | 1.4 | Award / Gate 1 / Gate 3 | A (5d) |`
  );

  return out;
}

function composeOta(body, format) {
  let out = composeMta(body, format);

  if (format === 'SOO') {
    out = out.replace(/^##\s+STATEMENT OF OBJECTIVES \(SOO\)/m, '## REQUEST FOR PROTOTYPE PROPOSAL — STATEMENT OF OBJECTIVES (OTA SOO)');
    out = out.replace(
      /^- \*\*Solicitation \/ RFP Number:\*\*.*$/m,
      '- **RPP / Agreement Solicitation Number:** [RPP-XXXX-XXXX]\n- **Statutory Authority:** `10 U.S.C. § 4022` (Non-FAR Prototype OTA)'
    );
    out = out.replace(
      /^###\s+1\.0\s+Purpose and Background/m,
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

  out = replaceSection(
    out,
    /^####\s+1\.3\s+/i,
    `#### 1.3 Fixed-Price Payable Milestones, \`§ 4022(d)\` Eligibility & \`§ 4022(f)\` Follow-On Production

This Agreement is executed under **\`10 U.S.C. § 4022\`** and is **not subject to the FAR or DFARS**. Performer affirms statutory \`§ 4022(d)\` eligibility (*NTDC/nonprofit significant participation, 100% small business/NTDC, or ≥1/3 non-Federal cost share*). Payment is tied strictly to **three (3) Fixed-Price Payable Milestones** (travel-inclusive):

- **Payable Milestone 1 (\`20%\`, Month 4):** F3 Architecture Lock, Commercial BOM & External Open Interface Spec (\`ART-01\`).
- **Payable Milestone 2 (\`40%\`, Month 12):** Ruggedized Prototype Delivery, Pre-Demo Safety Clearance (\`ART-04\`) & Bench/Dry-Run Checkout.
- **Payable Milestone 3 (\`40%\`, Month 20):** Witnessed Operational Demonstration (\`ART-03\`), Commercial Transition Package (\`ART-02\`), and written **\`10 U.S.C. § 4022(f)\` Prototype Completion Certification** enabling sole-source Follow-On Production up to **[Qty: X units / \\$Y ceiling]**.`
  );

  out = replaceSection(
    out,
    /^###\s+2\.0\s+Applicable Documents/i,
    `### 2.0 Applicable Baselines (Non-FAR / Commercial-First)

**FAR and DFARS clauses do not apply** unless explicitly negotiated into an Agreement Article. Order of precedence follows **Agreement Article [X]**.

- **2.1 Governing Technical Envelope:** \`[SPEC-SUB-002]\` (Subsystem Performance Thresholds), \`[ICD-SUB-003]\` (Host Mechanical, Electrical & Thermal Interface Envelope).
- **2.2 Accepted Commercial & Statutory Baselines:** Commercial OEM engineering/quality standards (\`ISO 9001\`, \`ASME Y14.100\`, \`RTCA DO-160\`) serve as primary baselines. Non-FAR statutory mandates apply where triggered: **Section 889 / FOCI** component bans, \`OSHA\`/hazmat safety, and \`NIST SP 800-171\` *only* if Government-furnished CUI is transferred under Agreement Article [Z].`
  );

  out = replaceSection(
    out,
    /^####\s+3\.6\s+/i,
    `#### 3.6 Bespoke Article-Level IP & Data Rights (Non-DFARS)

Governed exclusively by **Agreement Article [Y]** and **\`ART-06\` (Background / Foreground IP Schedule)**—*not* \`DFARS 252.227-7013/-7014\`: Performer retains 100% commercial ownership of pre-existing Background IP isolated at the internal module level, while granting the Government royalty-free Unlimited / Government Purpose Rights to the Form-Fit-Function **External Open Interface Spec (\`ART-01\`)** and demonstration telemetry (\`ART-03\`).`
  );

  out = replaceSection(
    out,
    /^####\s+3\.9\s+/i,
    `#### 3.9 Government Property, Test Access & AOR Obligations (Non-CWBS)

Any Government property provided for integration/test is governed by the **Agreement Property Article** (not \`FAR 52.245-1\`). The Government provides \`[SPEC-SUB-002]\`, \`[ICD-SUB-003]\`, scheduled host/range test windows, and enforces the **5-business-day** AOR Payable Milestone review clock.`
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
| ART-01 | Form-Fit-Function External Open Interface Spec (ICD) | Commercial Open Spec | 1.2 | MS 1 / MS 3 | A (5d) |
| ART-02 | Commercial Transition Package (Native CAD/STEP, BOM, Unit Production Estimate) | Native Digital Repo Export | 1.1.3 | MS 3 (\`§ 4022(f)\`) | A (5d) |
| ART-03 | Demo Test Cards, Operational Telemetry Report & Anomaly Log | Commercial Report + Raw Data | 1.3 | MS 2 & MS 3 (+10d) | A (5d) |
| ART-04 | Pre-Demo Safety Clearance (Cat I/II Hazards & Mishap ≤8h) | Concise Safety Memo | 1.4 | Pre-MS 2 | A (5d) |
| ART-05 | 1-Page Monthly Milestone Progress, Top-5 Risk Tracker & Repo Index | Commercial Slide / Living Repo | 1.5 | Monthly / MS - 3d | I |
| ART-06 | Negotiated Background & Foreground IP Rights Schedule (Article [Y]) | Agreement Attachment | 1.4 | Execution / MS 3 | A (5d) |`
  );

  return out;
}

export function composeTemplateForPathway(body, meta, pathway) {
  if (!pathway || pathway === 'mca') {
    return {
      body,
      editionLabel: meta.editionLabel || 'Government (FAR / DoD)',
      contractTypes: meta.contractTypes || '',
    };
  }
  if (pathway === 'mta') {
    return {
      body: composeMta(body, meta.format),
      editionLabel: 'Government (DoDI 5000.80 · MTA)',
      contractTypes: 'FPIF, FFP PM Decision Gates, MTA Rapid Prototyping',
    };
  }
  if (pathway === 'ota') {
    return {
      body: composeOta(body, meta.format),
      editionLabel: 'Government (Non-FAR OTA · 10 U.S.C. § 4022)',
      contractTypes: 'Fixed-Price Payable Milestones, Non-FAR OTA (§ 4022)',
    };
  }
  return {
    body,
    editionLabel: meta.editionLabel || 'Government (FAR / DoD)',
    contractTypes: meta.contractTypes || '',
  };
}

/**
 * Lightweight, zero-dependency Markdown -> HTML renderer for statically rendering
 * composed MTA/OTA pathway variants in Astro at build time.
 */
function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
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

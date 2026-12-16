---
title: "Red-Team Anti-Patterns & Pre-Solicitation Audit Checklist"
description: "Run every draft SOO, SOW, or PWS through this adversarial 6-point Red-Team checklist before RFP release or contract signature to eliminate scope creep, orphan deliverables, and IP lock-in."
eyebrow: "Practitioner Guide · Red-Team Audit"
order: 4
prevTitle: "Data Requirements & IP Rights"
prevHref: "/guides/data-ip-rights"
nextTitle: "Browse Template Library"
nextHref: "/templates"
---

> **Want to run these checks automatically?** Paste your draft into our [Interactive Red-Team Draft Linter](/builder#linter) to flag weasel words, format violations, orphan deliverable IDs, and CUI/OPSEC leaks in seconds.

## The 6-Point Red-Team Audit Framework

Before releasing a solicitation package or executing a commercial Master Services Agreement (MSA) Statement of Work, subject your draft to an independent Red-Team review across six failure domains.

| Audit Domain | What Fails in Real Programs | Target Standard |
| --- | --- | --- |
| **1. Format Purity** | Prescriptive "Contractor shall hold 60-minute weekly meetings" inside a SOO, or a PWS with zero measurable AQLs. | 100% alignment between title, contract type, and verb style. |
| **2. The Golden Thread** | Orphan CDRLs/SDRLs in Appendix B with no SOW pointer, or "Ghost Deliverables" mentioned in prose with no submittal table row. | 1:1 bidirectional match between Section 3 prose, WBS codes, and Deliverable IDs. |
| **3. WBS Structural Integrity** | Functional/organizational WBS ("Engineering Dept", "PM Dept") instead of product-oriented decomposition; skipped or non-monotonic numbering. | Product-oriented MIL-STD-881F / PMI hierarchy obeying the 100% Rule. |
| **4. Ambiguity & Weasel Words** | Unenforceable phrases: *"as appropriate"*, *"best efforts"*, *"timely manner"*, *"etc."*, *"TBD"*, or passive voice hiding who owns an action. | Active voice (*"The Contractor shall..."*) with objective, auditable thresholds. |
| **5. Internal Contradictions** | Section 3.1 calls for a Provisioning Conference while Section 3.9 states *"Provisioning is not required."* | Zero conflicting scope negations or duplicate boilerplate. |
| **6. Data Rights & OPSEC Hygiene** | Silent vendor IP lock-in (no upfront GRID/IP matrix), or unredacted CUI/NSN/proprietary markings in shareable drafts. | Explicit Foreground/Background IP boundaries and clean sanitization. |

---

## Top 7 Work Statement Anti-Patterns

### 1. The "SOO in Name Only"
- **Symptom:** Cover page says *Statement of Objectives*, yet Section 3 contains 15 pages of prescriptive *"The Contractor shall..."* tasks and 40 mandatory CDRLs.
- **Why It Hurts:** Destroys vendor innovation, signals procurement confusion, and forces offerors to pad bids for process overhead rather than technical outcomes.
- **Fix:** Strip all *"how"* instructions. Keep a true SOO to **2–5 pages** of top-level technical, schedule, and management objectives, and let offerors propose their own SOW/PWS and CWBS.

### 2. The "Fake PWS" (Find-and-Replace Syndrome)
- **Symptom:** An author takes a legacy prescriptive SOW, runs Find-and-Replace (`SOW` → `PWS`), and adds a vague sentence about "high quality" without a Performance Requirements Summary (PRS) or QASP.
- **Why It Hurts:** You inherit the contractual risk of a PWS without any enforceable SLA, Acceptable Quality Level (AQL), or financial remedy when performance slips.
- **Fix:** Every PWS work element must pair a **Required Result** with a **Measurable Standard**, a **Surveillance Method**, and a **Remedy/Incentive** in the PRS table.

### 3. Split Responsibility & Passive Voice Traps
- **Symptom:** *"The system shall be tested and verified in a timely manner."*
- **Why It Hurts:** Who tests it—the buyer or the contractor? What counts as "timely"? In a dispute, ambiguity is legally construed against the drafter (*contra proferentem*).
- **Fix:** Always name the actor in active voice: *"The Contractor shall execute Qualification Testing in accordance with the Buyer-approved QTP (DLV-08) no later than 15 business days prior to PRR."*

### 4. Unbounded Level-of-Effort Verbs in Fixed-Price Contracts
- **Symptom:** Firm-Fixed-Price (FFP) clauses containing *"support"*, *"assist"*, *"participate in"*, *"as required"*, or *"provide ongoing engineering support."*
- **Why It Hurts:** Either the vendor refuses out-of-scope requests via costly Equitable Adjustments (REA / Change Orders), or they bake massive risk contingencies into their fixed price.
- **Fix:** Bound every FFP task with discrete quantities, frequency caps, or explicit exit criteria (e.g., *"up to 12 monthly PMRs"* or *"until zero Critical RFAs remain open"*).

### 5. Internal Boilerplate Contradictions
- **Symptom:** Copy-pasted boilerplate from a previous program leaves behind orphaned references to Training, Spares, LRIP, or legacy standards that another section explicitly marks *Not Applicable*.
- **Fix:** Modularize optional scope blocks (Training, Spares, LRIP, Surge) so toggling a scope block removes its prose, WBS node, and CDRL/SDRL rows simultaneously.

### 6. Reference Document "Kitchen Sink" Dumping
- **Symptom:** Section 2.0 lists 60 entire MIL-STDs, IEEE specs, and ISO standards *"in their entirety."*
- **Why It Hurts:** Vendors price compliance with thousands of pages of irrelevant clauses—or ignore Section 2.0 altogether.
- **Fix:** Cite only the exact section/tailoring required, and separate **Mandatory Compliance Documents** from **Guidance / Reference Only** documents.

### 7. Silent IP & Data Lock-In
- **Symptom:** The contract requires delivery of *"design documentation"* without specifying native editable CAD/source formats or upfront IP license rights (Unlimited / GPR / Background vs. Foreground).
- **Why It Hurts:** The vendor delivers flattened PDFs marked *Proprietary*, locking the buyer into sole-source sustainment for the next 20 years.
- **Fix:** Pair every technical deliverable with explicit native format requirements and an upfront **GRID / Background-Foreground IP Assertion Schedule** before contract award.

---

## Pre-Release Sign-Off Checklist

Use this rapid 10-point verification before issuing any solicitation or commercial SOW:

- [ ] **Format Matches Maturity:** SOO for concept/innovation, PWS for measurable outcomes/ops, SOW for strict build-to-print or prescriptive stage-gates.
- [ ] **Pricing Aligned:** FFP paired with bounded PWS or locked Build-to-Print SOW; Cost-Plus/FPIF paired with SOO or developmental SOW.
- [ ] **Specs Separated from Scope:** Technical parameters live in the System Spec/ICD; contractor actions live in the SOW/PWS.
- [ ] **Product-Oriented WBS:** Section 3 headers map 1:1 to WBS codes (no functional silos, no skipped numbers).
- [ ] **Zero Orphan / Ghost Deliverables:** Every `DLV-XX` / `CDRL` in Section 3 appears in the Deliverables Matrix, and vice versa.
- [ ] **Living Repos Over Paper PDFs:** Software/AI/Ops contracts use Git, Jira, and telemetry dashboards instead of static monthly PDF reports wherever feasible.
- [ ] **Active Voice & Zero Weasel Words:** Zero instances of *TBD*, *as appropriate*, *best efforts*, *timely manner*, or *etc.*
- [ ] **Measurable AQLs (for PWS):** Every PRS row defines a numeric threshold, surveillance method, and remedy/fee-at-risk.
- [ ] **IP & Data Rights Asserted Upfront:** Native file formats and Unlimited/GPR/Foreground IP boundaries are explicit prior to award.
- [ ] **Sanitization & OPSEC Verified:** No unintended CUI markings, NSNs, or proprietary vendor names leaked into public or multi-bidder drafts.

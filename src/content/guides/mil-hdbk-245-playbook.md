---
title: "MIL-HDBK-245E SOW Authoring Playbook & DID Tailoring Reference"
description: "Distilled from the official DoD Handbook for Preparation of Statement of Work (MIL-HDBK-245E): Uniform Contract Format (UCF) boundaries, enforceable verb discipline, and Block 16 DID tailoring recipes."
eyebrow: "Standards Reference · MIL-HDBK-245E"
order: 6
prevTitle: "Red-Team Anti-Patterns"
prevHref: "/guides/red-team-checklist"
nextTitle: "Work Statement Snippet Library"
nextHref: "/snippets"
---

> **Handbook, Not Dogma:** `MIL-HDBK-245E` (*DoD Handbook for Preparation of Statement of Work*) is a **guidance handbook, not a binding mandate**. Use it from first principles: adopt its battle-tested grammar for preventing ambiguity, separating specs from scope, and avoiding contract disputes—and deliberately modernize past its 1990s paper-heavy assumptions wherever living digital repositories, Agile/AI delivery, or modular pathways serve the mission better.

## 1. Uniform Contract Format (UCF) Boundary Rules

One of the fastest ways to trigger a bid protest or post-award dispute is putting requirements in the wrong section of the contract. Follow the strict **UCF Separation of Concerns**:

| Contract Section | Commercial Equivalent | What BELONGS Here | What NEVER Belongs Here |
| --- | --- | --- | --- |
| **Section B (CLINs)** | Pricing & Fee Schedule | Pricing structure (FFP/CPIF/T&M), quantities, severable vs. non-severable funding lines. | Detailed technical tasks or design tolerances. |
| **Section C (SOW / PWS)** | Technical Scope Exhibit | Contractor tasks, engineering reviews, outcomes, WBS alignment, and CDRL/SDRL pointers. *(Note: A solicitation SOO sits in Section J and is replaced by the negotiated SOW/PWS in Section C at award.)* | Pricing terms, delivery addresses, legal FAR/MSA clauses, or product design tolerances. |
| **Section E (Inspection & Acceptance)** | Acceptance & Audit | Quality Assurance Surveillance Plan (QASP) reference, FAR Part 46 inspection/acceptance rules, DD Form 250 / WAWF acceptance. | Engineering task steps or pricing ceilings. |
| **Section F (Deliveries)** | Schedule & Acceptance | Period of performance, place of delivery, F.O.B. terms, shipping milestones. | Engineering methodology or data format specs. |
| **Section H (Special Clauses)** | Special Terms / IP Rider | OCI firewalls, key personnel clauses, GFP/GFE liability, special IP/GRID provisions. | Routine engineering task steps. |
| **Section J (Attachments)** | Technical Exhibits | Solicitation SOO, System Performance Specification, WBS & Dictionary, QASP, GFP/GFI Schedule. | Contractual pricing CLINs. |
| **Exhibit A (CDRL / DD 1423)** | Supplier Data List (SDRL) | Deliverable titles, DID numbers, Block 16 tailoring, Approval (`A`) vs Info (`I`) codes, due dates. | New un-tasked engineering work not cited in Section C. |
| **Sections L & M** | RFP Instructions & Scoring | Proposal page limits, required volumes, and Best-Value evaluation factors. | Hidden post-award requirements missing from Section C. |

---

## 2. The Enforceable Verb & Grammar Lexicon

Under contract law (*contra proferentem* and the *Spearin* doctrine), every verb in a Statement of Work carries legal weight:

| Phrase / Pattern | Legal Verdict | Practitioner Fix |
| --- | --- | --- |
| **"The Contractor shall..."** | **Binding Obligation** | Use exclusively for mandatory contractor tasks/deliverables. |
| **"The Buyer / Government will..."** | **Buyer Declaration** | Use for GFP/GFI delivery dates and Buyer review clocks—never use `"shall"` for Buyer actions. |
| **"The Contractor should / may..."** | **Non-Binding** | Never use in requirements; vendors will price it at zero and skip it. |
| **"As appropriate / best efforts / timely"** | **Unenforceable Ambiguity** | Replace with numeric thresholds (`within 10 business days`, `≥95%`). |
| **"Support / assist / participate in"** *(in FFP)* | **Unbounded LOE Trap** | Bound with discrete counts (`up to 12 monthly reviews`) or move to T&M/LOE CLIN. |
| **"The system shall be tested..."** | **Passive Voice Trap** | Name the sole actor: `"The Contractor shall execute Qualification Testing..."` |

---

## 3. High-Impact ASSIST DID Block-16 Tailoring Cookbook

Ordering a Data Item Description (DID) **"untailored"** forces the contractor to price 100% of legacy formatting overhead. Use these proven **Block 16 Tailoring Strikes** to cut data bloat by 50–70%:

| DID Code | Deliverable Title | Common Bloat Trap | Copy-Paste Block 16 Tailoring Script |
| --- | --- | --- | --- |
| **`DI-MGMT-81334D`** | Contract Work Breakdown Structure (CWBS) | Static Word tables that drift from IMS. | *"Deliver in Contractor native Excel/XML format aligned to MIL-STD-881F Level 3; WBS Dictionary required for Level 3+ only."* |
| **`DI-MGMT-81861D`** | Integrated Program Management Data & Analysis (IPMDAR) | Full EVMS imposed on small FFP/prototyping contracts. | *"Tailor to Schedule Submittal (IMS in native MS Project .mpp/.xml) and monthly Variance Narrative only; full ANSI/EIA-748 EVMS certification waived."* |
| **`DI-SESS-81000F`** | Product Engineering Design Data & TDP | Vendor delivers flattened PDFs instead of native CAD. | *"Deliver Level 2/3 Developmental TDP in native editable 3D CAD (STEP AP242 + native) and native schematic/BOM files; PDF-only submittals rejected."* |
| **`DI-MGMT-81453C`** | Data Accession List (DAL) | Ordering 30 separate monthly status CDRLs. | *"Contractor internal working artifacts shall be indexed monthly in the DAL and made available via live digital repository within 5 business days of request."* |
| **`DI-NDTI-80566A`** | Test Plan / Test Procedure | Unbounded review cycles delaying test readiness. | *"Contractor format acceptable provided 100% requirements-to-test traceability matrix is included; Buyer approval clock is 10 business days."* |
| **`DI-SAFT-80101D`** | System Safety Hazard Analysis Report (SSHA) | Exhaustive MIL-STD-882E paperwork for COTS enclosures. | *"Limit formal hazard tracking to Catastrophic (Cat I) and Critical (Cat II) severity hazards; deliver via living Hazard Tracking System export."* |

---

## 4. The 4-Step SOW Authoring Sequence (MIL-HDBK-245E)

1. **Lock the Product-Oriented WBS First:** Never start writing Section 3.0 prose until your Level 1–3 product WBS (MIL-STD-881F or PMI) obeys the 100% Rule.
2. **Map Section 3.0 Paragraphs 1:1 to WBS Elements:** Every Section 3.x header explicitly cites `(WBS 1.x.y)` so cost, schedule, and technical scope share one backbone.
3. **Compile Section 2.0 *After* Section 3.0 Is Written:** Only include standards in Section 2.0 that were actually invoked and tailored in Section 3.0—zero "Kitchen Sink" dumps.
4. **Reconcile Exhibit A (CDRL/SDRL) Bidirectionally:** Audit every deliverable citation across Section 3.0 and Appendix B to verify **0 Ghost Deliverables** and **0 Orphan CDRLs** before RFP release.

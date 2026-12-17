---
title: "Clean-Sheet System Research & Concept Exploration — Payable Milestone PWS"
shortTitle: "1.1 R&D & Concept Exploration (PWS)"
description: "Performance Work Statement for early-stage applied R&D and feasibility studies—tying milestone payments to architecture trade studies, modeling, and a laboratory proof-of-concept demonstration."
archetypeCode: "1.1"
category: "Hardware Engineering & Systems Development"
format: "PWS"
groupSlug: "rd-concept-exploration"
contractTypes: "FFP Payable Milestones, CPFF, Phased SBIR / BAA / PoC"
typicalLength: "6–8 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 2
---

<!-- ws-meta-start -->
> **When to Use This Template:** Use this lightweight PWS to execute early-stage research, SBIR/STTR, or commercial proof-of-concept projects (TRL 2–4) with just 5 core deliverables and fast 5-day reviews.
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [Research Topic / Concept Name] — Applied R&D & Benchtop Proof-of-Concept (`TRL 2 → 4`)

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / S&T Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Research Objective *(Non-Binding)*

[Sponsoring Organization] is maturing early-stage technical concepts (`TRL 2–4`) to evaluate feasibility against **[Operational Capability Gap / Market Opportunity]** prior to committing engineering development funding.

#### 1.2 Scope & Operational Boundaries

The Contractor shall execute quantitative architecture trade studies, physics-based modeling and simulation (M&S), laboratory benchtop Proof-of-Concept (PoC) fabrication and empirical correlation (`TRL 4`), and deliver a transition feasibility package including candidate open interface boundaries and upfront IP assertions.

#### 1.3 Phased Payable-Milestone Structure

- **Phase 1 (Base, 6 Months) — Architecture Trade Study & Digital Modeling:** Compare ≥2 distinct architectural approaches against Attachment 1 SWaP-C/performance thresholds and pass Phase 1 Exit Decision Gate.
- **Phase 2 (Option, 9 Months) — Benchtop Proof-of-Concept & Empirical Correlation:** Fabricate and test laboratory benchtop prototype(s) validating critical risk-reduction assumptions at `TRL 4` and correlating M&S predictions against empirical test data.

### 2.0 Applicable Documents & Tailored Baselines

Documents listed in Section 2.0 are mandatory **ONLY** to the exact section, method, or tailoring explicitly invoked in Section 3.0. All other portions of referenced MIL-STDs, handbooks, and industry standards are provided for engineering guidance only and shall not be construed as binding contractual requirements. Order of precedence follows `FAR 52.215-8`. Heavyweight production standards (`MIL-STD-31000C` Level 3, `EIA-649C`, `IPMDAR`, `AS9102C`) are **excluded**.

- **2.1 Governing Technical Envelope (Sec. J):** `[CNS-RD-001]` (Preliminary Operational & SWaP-C Envelope).
- **2.2 Tailored Standards:** `OSHA` / laboratory safety standards, `NIST SP 800-171` / `DFARS 252.204-7012` (only if CUI furnished), and `FAR 31.205-46`.

### 3.0 Performance Requirements

#### 3.1 Core Research, Trade Studies & Benchtop PoC Execution (WBS 1.1)

##### 3.1.1 Phase 1 — Quantitative Architecture Trade Study & Modeling (WBS 1.1.1)

- **Required Result:** Identify and quantitatively rank ≥2 viable technical architectures against Attachment 1 feasibility thresholds.
- **Performance Standards:** Deliver the **Architecture Trade-Off & Feasibility Report (DLV-01, `DI-MISC-80508B`)** with sensitivity curves, SWaP-C/cost estimates, and identified `TRL 4` risk-reduction experiments; pass Phase 1 Exit Briefing (`DLV-04`).

##### 3.1.2 Phase 2 — Benchtop Proof-of-Concept & Model Correlation (WBS 1.1.2)

- **Required Result:** Demonstrate core physical/algorithmic feasibility in a laboratory environment (`TRL 4`) and correlate analytical models to measured data.
- **Performance Standards:** Execute witnessed benchtop PoC demonstration; achieve empirical model-to-test correlation within agreed engineering bounds documented in the **Benchtop PoC Test & Correlation Report (DLV-02, `DI-NDTI-80809B`)** with raw `.csv` datasets.

#### 3.2 Candidate Open Interfaces & Digital Model Visibility (WBS 1.2)

- **Required Result:** Define modular external interface boundaries early to prevent downstream vendor lock-in.
- **Performance Standards:** Deliver a **Draft External Open Interface Concept (`ICD`, DLV-03, `DI-SESS-81248B` tailored)** and index native simulation models/notebooks in the **DAL (DLV-05)**.

#### 3.3 Laboratory Verification & Witness Access (WBS 1.3)

- **Required Result:** Produce reproducible laboratory evidence validating `TRL 4` exit readiness.
- **Performance Standards:** Provide ≥5 business days' notice for witnessed benchtop demonstrations; record instrument calibration dates and raw test telemetry in `DLV-02`.

#### 3.4 Laboratory Safety & Hazardous Materials (WBS 1.4)

- **Required Result:** Execute benchtop fabrication and experiments with zero safety incidents.
- **Performance Standards:** Comply with `OSHA` and institutional laboratory safety rules; report any lab safety mishap within **≤8 hours** (`DI-SAFT-81563`).

#### 3.5 Lean R&D Controls & 5-Day Review Clock (WBS 1.5)

- **Required Result:** Maintain transparent technical progress without administrative reporting drag.
- **Performance Standards:** Deliver concise quarterly **Technical Progress & Decision-Gate Briefings (DLV-04, `DI-ADMN-81373`)**. Buyer will review Approval (`A`) deliverables within **five (5) business days**.

#### 3.6 Data Accession List (`DAL`) & Transparent IP / SBIR Data Rights (WBS 1.4)

- **Required Result:** Separate pre-existing Background IP from newly funded research findings cleanly.
- **Performance Standards:** Index lab notebooks, simulation scripts, and datasets in the **DAL (DLV-05, `DI-MGMT-81453C`)**; maintain an upfront Background/Foreground IP Matrix (`DFARS 252.227-7013/-7014`, or `DFARS 252.227-7018` 20-year SBIR Data Rights where awarded under SBIR/STTR).

#### 3.7 Information Security & Export Control (WBS 1.5)

Protect any Government-furnished CUI per `NIST SP 800-171` / `DFARS 252.204-7012` (72h reporting) and comply with applicable ITAR/EAR export controls (or Fundamental Research Exclusion where designated in Section H).

#### 3.8 Transition Readiness Package (WBS 1.6)

- **3.8.1 Kickoff:** Conduct technical kickoff within 10 bus. days of award.
- **3.8.2–3.8.4 Transition Package:** Deliver a concise `TRL 4→6` maturation roadmap, rough order-of-magnitude (ROM) prototype cost estimate, and Draft Open ICD (`DLV-03`) ready for follow-on `1.5` Clean-Sheet Development or `1.6/1.7` MTA/OTA Prototyping.

#### 3.9 Government-Furnished Information & Buyer Obligations (Non-CWBS)

Buyer furnishes `[CNS-RD-001]`, subject-matter expert participation at Phase 1/2 reviews, and enforces the **5-business-day** review clock.

#### 3.10 Place of Performance, Travel & Key Personnel

Contractor laboratory facilities; COR travel concurrence ≥5 bus. days prior (`FAR 31.205-46`); Non-Personal Services (`FAR 37.104`); CO-only modification authority; Principal Investigator change requires written COR notification within 5 bus. days.

### 4.0 Performance Requirements Summary (PRS / R&D Milestone Matrix)

*(Note: Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| PWS Ref & WBS | Performance Objective | Performance Standard | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Payment Trigger |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1 / 1.1.1) | Phase 1 Trade Study & Feasibility | ≥2 architectures quantitatively evaluated against `[CNS-RD-001]` | 100% threshold criteria scored; Phase 1 Gate passed | Review of DLV-01 & DLV-04 | Phase 1 final milestone & Phase 2 Option decision |
| PO-2 (3.1.2 / 1.1.2) | Phase 2 Benchtop PoC & Correlation | Laboratory PoC validates `TRL 4` & correlates M&S to empirical data | Witnessed demo complete; raw datasets delivered | Witnessed Lab Demo & DLV-02 | Phase 2 final milestone release; re-run flawed tests |
| PO-3 (3.2, 3.6) | Draft Open ICD, DAL & IP Clarity | Draft external ICD & living DAL delivered with clean IP markings | 100% compliant markings; 5-day DAL retrieval | Audit of DLV-03 & DLV-05 | Cure notice / marking correction at Contractor cost |

### 5.0 Acronyms, Abbreviations & Definitions

`AQL` (Acceptable Quality Level), `BAA` (Broad Agency Announcement), `CNS` (Capability Needs Statement), `DAL` (Data Accession List), `ICD` (Interface Control Document), `M&S` (Modeling & Simulation), `PoC` (Proof of Concept), `PRS` (Performance Requirements Summary), `QASP` (Quality Assurance Surveillance Plan), `ROM` (Rough Order of Magnitude), `SBIR/STTR` (Small Business Innovation Research / Technology Transfer), `SWaP-C` (Size, Weight, Power & Cost), `TRL` (Technology Readiness Level).

### Appendix A: Lightweight R&D Work Breakdown Structure

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Applied R&D & Benchtop Proof-of-Concept | 3.1 | Parent Summary |
| 1.1.1 | 3 | Phase 1: Architecture Trade Studies & Physics Modeling | 3.1.1 | DLV-01, DLV-04 |
| 1.1.2 | 3 | Phase 2: Benchtop PoC Fabrication & Empirical Correlation | 3.1.2 | DLV-02, DLV-03 |
| 1.2 | 2 | Candidate Open Interface, Lab Safety & DAL/IP Management | 3.2–3.6 | DLV-03, DLV-05 |
| 1.3 | 2 | Lean R&D Program Controls & Transition Roadmap | 3.5, 3.7, 3.8 | DLV-04 |

### Appendix B: Streamlined R&D Deliverable Schedule (5 Deliverables)

*`A (5d)` = Approval within **5 business days**; `I` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | Architecture Trade-Off, M&S Feasibility & Transition Roadmap Report | DI-MISC-80508B | 1.1.1 | Phase 1 Exit | A (5d) |
| DLV-02 | Benchtop Proof-of-Concept (`TRL 4`) Test & Model Correlation Report (Raw CSV) | DI-NDTI-80809B | 1.1.2 | Phase 2 Exit | A (5d) |
| DLV-03 | Draft External Open Interface Concept (`ICD`) | DI-SESS-81248B | 1.2 | Phase 2 Exit | I |
| DLV-04 | Quarterly Technical Progress & Decision-Gate Briefings | DI-ADMN-81373 | 1.3 | Quarterly / Gates | I |
| DLV-05 | Data Accession List (`DAL` — Native Models, Lab Notebooks & Code) | DI-MGMT-81453C | 1.2 | Quarterly (5d access) | I |

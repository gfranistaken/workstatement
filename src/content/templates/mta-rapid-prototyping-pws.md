---
title: "MTA Rapid Prototyping & Operational Demonstration (DoDI 5000.80) — Performance Work Statement (PWS)"
shortTitle: "1.6 MTA Rapid Prototyping (PWS)"
description: "Streamlined Canonical 3.1–3.10 Milestone PWS for DoDI 5000.80 MTA Rapid Prototyping—intentionally stripped of MCA bureaucracy (≤7 CDRLs, DAL-first, 5-day review clock, Pre-Demo Safety Release, Residual Operational Capability & transition gate)."
archetypeCode: "1.6"
category: "Hardware Engineering & Systems Development"
format: "PWS"
groupSlug: "mta-rapid-prototyping"
contractTypes: "FPIF, FFP Payable Milestones, Competitive MTA Prototype"
typicalLength: "7–10 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 2
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)** with deliberate **`DoDI 5000.80` MTA Rapid Prototyping tailoring**: waives `SEMP`, `DEMP`, `IPMDAR`, `TRPP/RFA` theater, `FCA/PCA`, and Level-3 TDP; caps Appendix B at **7 lean deliverables** anchored on a `DAL` (`DI-MGMT-81453C`) and Unlimited-Rights Open ICD (`DI-SESS-81248B`); and enforces a **5-business-day** Government review clock. *(Keep the Government's QASP as a separate Section E/J companion artifact).*
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [Capability Name] — Middle Tier of Acquisition (MTA) Rapid Prototyping & Operational Demonstration

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Operational Context *(Non-Binding)*

[Sponsoring Organization] is executing a **Middle Tier of Acquisition (MTA) Rapid Prototyping** program (`DoDI 5000.80` / `10 U.S.C. § 3601`) to rapidly design, demonstrate, and field a **Residual Operational Capability (ROC)** for **[System / Capability Name]** within **[24–36] months** of award.

#### 1.2 Scope & Operational Boundaries

The Contractor shall deliver **[Qty: 3–5]** field-representative operational prototypes achieving `TRL 6→7`, execute iterative warfighter utility touchpoints and a live Operational Utility Demonstration, deliver a **`MIL-STD-31000C` Level-2 Developmental TDP** and **Unlimited-Rights Open ICDs**, and provide an optional **Interim Contractor Support (ICS)** bridge for fielded residual units.

#### 1.3 Phased Milestone Structure (Payable Milestones / Exit Gates)

Performance is structured around **three (3) outcome-based Payable Milestone Gates** (structured as FFP Milestone CLINs or written CO proceed authorizations):

- **Milestone 1 — Architecture, Open ICD & Benchtop Demo (`Award + 5 Months`):** Lock external MOSA ICDs, verify baseline SWaP-C/performance margins on benchtop/SIL hardware, and stand up the live digital artifact repository (`DAL`).
- **Milestone 2 — Field-Representative Prototypes, Safety Release & User Touchpoint (`Award + 14 Months`):** Deliver field-representative prototypes, obtain Pre-Demo Safety Release and isolated cyber authorization (`IATT`), and incorporate warfighter touchpoint feedback.
- **Milestone 3 — Operational Utility Demo, ROC Handover & Transition Gate (`Award + 24 Months`):** Pass live Operational Utility Demonstration against Attachment 1 thresholds, deliver ROC units with quick-reference guides and Level-2 Developmental TDP, and complete Transition Package for **MTA Rapid Fielding** or **MCA** entry.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents below apply **solely to the tailored boundaries explicitly invoked in Section 3.0**. Order of precedence follows `FAR 52.215-8`. Heavyweight MCA standards (`EIA-649C` full CMP, `SAE AS6500A`, `MIL-STD-31000C` Level 3) are **intentionally excluded**.

- **2.1 Governing Operational & External Baselines (Sec. J):** `[CNS-001]` (Capability Needs Statement / Operational Thresholds), `[ICD-EXT-001]` (External Host / Network Interface Envelope).
- **2.2 Mandatory Tailored Standards:** `DoDI 5000.80` (MTA), `10 U.S.C. § 4401` (MOSA Open Interfaces), `MIL-STD-881F` (Tailored Level 2–3 WBS), `MIL-STD-31000C` (Level-2 Developmental TDP *only*), `MIL-STD-882E` (Cat I/II Pre-Demo Safety Release *only*), `NIST SP 800-171` / `DFARS 252.204-7012`, `SAE AS5553E` / `AS6174A` (flight/safety-critical parts), and `FAR 31.205-46`.
- **2.3 Accepted Commercial Standards:** `ISO 9001` (or `AS9100D`), `ASME Y14.100`, `RTCA DO-160` / OEM commercial environmental test heritage where equivalent to mission operating envelope.

### 3.0 Performance Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1)

##### 3.1.1 Milestone 1 — Architecture & Benchtop Validation (WBS 1.1.1)

- **Required Result:** Validate a modular, producible prototype architecture and prove core functional feasibility on benchtop/SIL hardware.
- **Performance Standards:** External interfaces 100% compliant with `[ICD-EXT-001]` and documented in an Unlimited-Rights **Open ICD (DLV-01, `DI-SESS-81248B`)**; benchtop demo verifies ≥90% of Attachment 1 core functional thresholds with zero unmitigated showstopper risks.

##### 3.1.2 Milestone 2 — Field-Representative Prototype & Warfighter Touchpoint (WBS 1.1.2)

- **Required Result:** Fabricate ruggedized, field-representative prototype(s) ready for live operator handling and iterative feedback.
- **Performance Standards:** Deliver **[Qty: 2]** field-representative prototypes on schedule; achieve signed Pre-Demo Safety Release (DLV-04) and `IATT` prior to operator handling; execute at least one (1) structured Warfighter Utility Touchpoint and adjudicate 100% of Critical usability/safety findings prior to Milestone 3 freeze.

##### 3.1.3 Milestone 3 — Operational Utility Demo, ROC Delivery & Transition Pack (WBS 1.1.3)

- **Required Result:** Demonstrate operational utility in a relevant warfighter environment and hand over usable Residual Operational Capability (ROC) units plus a clean transition package.
- **Performance Standards:** Pass 100% of Attachment 1 Threshold KPPs/KSAs during witnessed Operational Utility Demonstration (DLV-03); deliver **[Qty: 3–5]** ROC units in working configuration with an as-built baseline snapshot and **`MIL-STD-31000C` Level-2 Developmental TDP (DLV-02, `DI-SESS-81002F`)** enabling follow-on **MTA Rapid Fielding** or **MCA** transition.

#### 3.2 Systems Engineering, MOSA, Digital Engineering & Lean Configuration Control (WBS 1.2)

- **Required Result:** Maintain open external interfaces, living digital design visibility, and an accurate as-built configuration snapshot without MCA document bureaucracy.
- **Performance Standards:** Formal `SEMP`, `DEMP`, `CMP`, 10-day `TRPPs`, 3-tier RFA boards, and `FCA/PCA` are **waived**. Maintain continuous Government read-only access to the Contractor's native digital design repository (CAD/STEP AP242, BOM, Git tags) indexed via the **DAL (DLV-06)**; keep the **Open ICD (DLV-01)** 100% synchronized with hardware/software builds; deliver a lean KPP/KSA verification checklist and as-built BOM/firmware tag prior to Milestone 2 and Milestone 3 demos.

#### 3.3 Test, Verification, Validation & Quality Assurance (WBS 1.3)

- **Required Result:** Produce objective, repeatable test evidence supporting operational utility and transition decisions without heavyweight qualification theater.
- **Performance Standards:** Full `MIL-STD-810H`/`461G` qualification campaigns, `M&S VV&A`, `AS9103B` SPC, and `MRL 8` MRAs are **waived**; `ISO 9001` (or OEM QMS) is accepted unless flight-critical. Deliver concise commercial Test Cards ≥5 business days prior to witnessed demos; provide full Government/User witness access; deliver **Test & Telemetry Reports (DLV-03, `DI-NDTI-80809B`)** with raw `.csv`/`.parquet` logs and a lightweight FRACAS anomaly log within 10 business days post-demo.

#### 3.4 System Safety, Environmental & Human Systems Integration (WBS 1.4)

- **Required Result:** Ensure safe prototype handling, range/field testing, and warfighter operation.
- **Performance Standards:** Full lifecycle SAR binders are waived for low-hazard prototypes; however, **zero (0)** live-range or warfighter tests may begin without an approved **Pre-Demo Safety Release (DLV-04, `DI-SAFT-80102D` tailored)** closing all Cat I/II hazards. Report any safety mishap within **≤8 hours** (`DI-SAFT-81563`) and comply with `OSHA`/hazmat regulations.

#### 3.5 Program Management, Lean Controls & Accelerated Review Clock (WBS 1.5)

- **Required Result:** Maintain transparent milestone burn, schedule visibility, and rapid decision velocity.
- **Performance Standards:** Formal `IPMDAR`, `IMP`, `CFSR`, `Risk Management Plan`, and separated Agenda/Minutes/TIM CDRLs are **waived**. Deliver a concise monthly **1-Page Milestone Burn, Schedule & Top-5 Risk Tracker (DLV-05, `DI-ADMN-81373` tailored)** plus milestone demo briefings ≥3 business days pre-gate.
- **Accelerated Bilateral Buyer Review Clock:** Buyer will approve or return consolidated comments on all Approval (`A`) deliverables within **five (5) business days** of receipt. Delays beyond 5 business days entitle the Contractor to a day-for-day milestone schedule adjustment.

#### 3.6 Data Management, DAL & Intellectual Property / Data Rights (WBS 1.4)

- **Required Result:** Eliminate paper CDRL bloat while securing Government rights needed for open-architecture integration and follow-on production transition.
- **Performance Standards:** Index working engineering artifacts, test scripts, and native CAD/code monthly in the **Data Accession List (DLV-06, `DI-MGMT-81453C`)** with 5-business-day digital retrieval. Maintain the upfront **IP / Data Rights Matrix (DLV-07, `GRID`)** per `DFARS 252.227-7013/-7014/-7017` securing **Unlimited Rights** in external Open ICDs (DLV-01) and Government-funded test telemetry while protecting pre-existing privately funded internal module IP.

#### 3.7 Cybersecurity & Supply Chain Risk Management (WBS 1.5)

- **Required Result:** Protect CUI and verify embedded software/supply-chain hygiene proportional to an operational prototype.
- **Performance Standards:** Full enterprise `eMASS/RMF ATO` is waived for standalone prototypes; obtain an **Interim Authority to Test (`IATT`)** or isolated testbed approval prior to network connection. Protect CUI per `NIST SP 800-171` / `DFARS 252.204-7012` (72h reporting), enforce `Section 889` / FOCI prohibitions and authorized-distributor checks (`AS5553E`/`AS6174A`) on safety-critical parts, and include a machine-readable **SBOM** in the DAL for software/firmware builds.

#### 3.8 Integrated Product Support (IPS), ROC Handover & Transition (WBS 1.6)

- **3.8.1 Rapid Kickoff:** Stand up the live digital repository (`DAL`) and Milestone 1 baseline within **10 business days** of award.
- **3.8.2 Commercial Quick-Reference Guides & Prototype Spares:** Deliver commercial-format Operator/Maintainer Quick-Reference Guides (`DI-TMSS-80527D` via DAL) and a prototype field spares kit with ROC units (`IUID` and full depot provisioning deferred).
- **3.8.3 Over-the-Shoulder Familiarization:** Provide hands-on operator familiarization during Milestone 2–3 touchpoints (formal ISD curriculum excluded).
- **3.8.4 Residual Capability ICS & Transition Option:** Include a priced **Option CLIN** for 6–12 months of **Interim Contractor Support (ICS)** for leave-behind ROC units and a **Transition Readiness Package** (Level-2 TDP, Open ICDs, BOM/cost estimate) supporting entry into **MTA Rapid Fielding** or **MCA**.

#### 3.9 Government-Furnished Property, Range Access & Buyer Obligations (Non-CWBS)

Account for any Section J GFP/GFE per `FAR 52.245-1` (receipt inspection ≤5 bus. days). Buyer will furnish `[CNS-001]`, `[ICD-EXT-001]`, scheduled host-platform / test-range access and warfighter SMEs for Milestone 2–3 touchpoints, and enforce the **5-business-day** review clock in §3.5.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services & Key Personnel

Primary performance at Contractor facilities with field demos at Government ranges/sites; COR travel concurrence ≥5 bus. days prior per `FAR 31.205-46` / JTR; enforce Non-Personal Services (`FAR 37.104`), `DFARS 211.106` identification, CO-only modification authority, and ≤10-business-day Key Lead backfill.

### 4.0 Performance Requirements Summary (PRS / Payable Milestone Matrix)

*(Note: Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| PWS Ref & WBS | Payable Milestone / Objective | Performance Standard | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Incentive |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1 / 1.1.1) | Milestone 1: Architecture & Benchtop Demo | Unlimited-Rights Open ICD (DLV-01) locked; benchtop/SIL demo verifies core feasibility | 100% external ICD compliance; ≥90% core functional thresholds met | Witnessed Benchtop Demo + Review of DLV-01 | Milestone 1 payment release & Milestone 2 proceed; rework at Contractor cost |
| PO-2 (3.1.2 / 1.1.2) | Milestone 2: Field Prototype & Safety Release | Ruggedized prototypes delivered; Pre-Demo Safety Release & IATT approved; user touchpoint complete | 0 open Cat I/II safety hazards; 100% Critical user findings adjudicated | Witnessed Touchpoint + Review of DLV-04 | Milestone 2 payment release; hold demo until safety/IATT cleared |
| PO-3 (3.1.3 / 1.1.3) | Milestone 3: Operational Utility Demo & ROC | Live operational demo meets `[CNS-001]` thresholds; ROC units + Level-2 TDP (DLV-02) delivered | 100% Threshold KPP/KSA pass; complete Level-2 TDP & transition pack | Witnessed Op Demo + Inspection of DLV-02, 03 | Final milestone payment & transition/ICS option eligibility |
| PO-4 (3.2, 3.5, 3.6) | Lean Transparency, DAL & IP Integrity | Living DAL repository, 1-page monthly tracker, zero hidden IP in Open ICDs | ≥95% on-time updates; 5-day DAL retrieval; 0 unasserted IP traps | Monthly DAL & DLV-05, 07 Audit | Cure notice / IP remediation at Contractor cost; CPARS impact |
| PO-5 (3.4, 3.7) | Safety, Cyber & Supply-Chain Hygiene | Zero unauthorized live tests, CUI leaks, or prohibited FOCI/counterfeit parts | 0 safety violations, 0 CUI breaches, 0 prohibited parts | Audit of DLV-04, DAL SBOM & Parts Certs | Immediate test suspension; quarantine & replacement at Contractor cost |

### 5.0 Acronyms, Abbreviations & Definitions

`AQL` (Acceptable Quality Level), `ASoT` (Authoritative Source of Truth), `CNS` (Capability Needs Statement), `DAL` (Data Accession List), `FOCI` (Foreign Ownership, Control or Influence), `FRACAS` (Failure Reporting, Analysis & Corrective Action System), `GFP` (Government-Furnished Property), `GRID` (Government Rights in Data), `IATT` (Interim Authority to Test), `ICD` (Interface Control Document), `ICS` (Interim Contractor Support), `KPP/KSA` (Key Performance Parameter / System Attribute), `MOSA` (Modular Open Systems Approach), `MTA` (Middle Tier of Acquisition), `PRS` (Performance Requirements Summary), `QASP` (Quality Assurance Surveillance Plan), `ROC` (Residual Operational Capability), `SBOM` (Software Bill of Materials), `SIL` (System Integration Laboratory), `TDP` (Technical Data Package), `TRL` (Technology Readiness Level).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F` Tailored)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Prime Mission Product — Rapid Prototype Hardware & Software | 3.1 | Parent Summary |
| 1.1.1 | 3 | Milestone 1: Architecture, Open ICD & Benchtop Validation | 3.1.1 | DLV-01, DLV-06 |
| 1.1.2 | 3 | Milestone 2: Field-Representative Prototype & User Touchpoint | 3.1.2 | DLV-04, DLV-06 |
| 1.1.3 | 3 | Milestone 3: Operational Utility Demo, ROC Units & Level-2 TDP | 3.1.3 | DLV-02, DLV-03 |
| 1.2 | 2 | Lean Systems Engineering, MOSA & Digital Repository | 3.2 | DLV-01, DLV-06 |
| 1.3 | 2 | Prototype Testing & Operational Utility Evaluation | 3.3 | DLV-03 |
| 1.4 | 2 | Safety Release, Data Management (DAL) & IP (GRID) | 3.4, 3.6 | DLV-04, DLV-06, DLV-07 |
| 1.5 | 2 | Lean Program Controls, Cyber (`IATT`) & SCRM | 3.5, 3.7, 3.10 | DLV-05 |
| 1.6 | 2 | ROC Handover, Quick-Reference Guides & Optional ICS | 3.8 | DLV-06 (Guides/Spares List) |

### Appendix B: Streamlined Data Requirements List (Capped at 7 Lean Deliverables)

*`A (5d)` = Formal Approval subject to accelerated **5-business-day** Buyer review clock; `I` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | External & Modular Open Interface Control Document (ICD — Unlimited Rights) | DI-SESS-81248B | 1.2 | MS 1 / MS 3 | A (5d) |
| DLV-02 | Level-2 Developmental Technical Data Package (`MIL-STD-31000C` Native CAD/BOM/Code) | DI-SESS-81002F | 1.1.3 | MS 3 (Transition) | A (5d) |
| DLV-03 | Test Cards, Operational Demo Telemetry Report & FRACAS-Lite Log | DI-NDTI-80809B | 1.3 | **10 bus. days post-Demo** | A (5d) |
| DLV-04 | Pre-Demo Safety Release (`SAR` — Cat I/II) & Mishap Notice | DI-SAFT-80102D / DI-SAFT-81563 | 1.4 | Pre-MS 2 / Event ≤8h | A (5d) |
| DLV-05 | 1-Page Monthly Milestone Burn, Schedule & Top-5 Risk Tracker / Demo Slides | DI-ADMN-81373 | 1.5 | Monthly / MS - 3d | I |
| DLV-06 | Data Accession List (DAL — Living Repo Index, SBOM & Commercial Guides) | DI-MGMT-81453C | 1.4 | Monthly (5d access) | I |
| DLV-07 | Intellectual Property / Data Rights Matrix (GRID) | Contractual Attachment | 1.4 | Award / MS 1 / MS 3 | A (5d) |

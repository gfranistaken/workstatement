---
title: "Hardware Subsystem Redesign — Performance Work Statement (PWS)"
shortTitle: "1.2 Hardware Redesign (PWS)"
description: "Canonical 3.1–3.10 outcome- and milestone-based PWS for hardware subsystem redesign, synchronized 1:1 with the SOW WBS and CDRL Matrix plus a full Section 4.0 PRS."
archetypeCode: "1.2"
category: "Hardware Engineering & Systems Development"
format: "PWS"
groupSlug: "hardware-redesign"
contractTypes: "FFP, FPIF, Milestone-Based"
typicalLength: "11–16 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 3
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)** and synchronized 1:1 with the SOW's WBS and `DLV-01`–`DLV-24` CDRLs. Grants the Contractor full autonomy over internal engineering processes while binding outcomes to Section 4.0 PRS thresholds. *(Keep the Government's QASP as a separate Section E/J companion artifact—exported standalone via `/builder`—so surveillance methods never freeze bilaterally inside Section C).*
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### High-Reliability Power Subsystem Redesign, Prototyping & Qualification

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Vision & Mission Context *(Non-Binding)*

The vision of the [Subsystem Replacement Program] is to field a modern, sustainable, drop-in replacement for the legacy [Legacy Power Subsystem Name] guaranteeing uninterrupted operational availability of the [Legacy Host System] through [Target Year] while reducing lifecycle sustainment costs and supply-chain fragility.

#### 1.2 Outcome-Based Scope

This Performance Work Statement (PWS) establishes required technical outcomes, measurable performance standards, Acceptable Quality Levels (AQLs), and milestone verification gates for designing, prototyping, qualifying, and delivering an authoritative `MIL-STD-31000C` Level-3 Product TDP for a form-fit-function (F3) [target technology, e.g., thermal / solid-state] power subsystem. The Contractor determines the optimal internal engineering workflows, modeling techniques, and prototype iteration counts necessary to achieve all PRS standards.

#### 1.3 Phased Milestone Structure (Approval Gates or Optional CLINs)

Performance is structured across three outcome-gated phases. Progression into each subsequent phase requires written Buyer gate-exit approval based on objective achievement of Section 4.0 PRS standards *(phases may run as technical approval gates under a single contract or be structured as separate Option CLINs when funding or down-select off-ramps are required)*:

- **Phase 1 (PDR Gate):** Validated Preliminary Architecture & Allocated Baseline (WBS 1.1.1.1)
- **Phase 2 (PTA Gate / Optional CLIN):** Empirically Verified Prototype & Retired Technical Risk (WBS 1.1.1.2)
- **Phase 3 (Qual / FCA-PCA Gate / Optional CLIN):** Qualified Subsystem & Production-Ready Product TDP (WBS 1.1.1.3)

### 2.0 Applicable Documents & Tailored Compliance Baselines

While the Contractor retains flexibility over internal engineering processes, delivered designs, digital artifacts, test evidence, and data rights shall satisfy the external boundary specifications and statutory/safety baselines strictly as invoked in Section 3.0. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Specifications (Sec. J):** [SPEC-SYS-001] (Host Spec), [SPEC-SUB-002] (Prime Item Performance Spec), [ICD-SUB-003] (External ICD).
- **2.2 Mandatory Tailored Standards:** `10 U.S.C. § 4401` (MOSA), `DoDI 5000.97` (Digital Engineering ASoT), `DoW Manual 5000.103` (DT&E), `MIL-STD-881F` (WBS), `MIL-STD-31000C` (TDP), `MIL-STD-882E` / `MIL-STD-1472H` (Safety & HSI), `MIL-STD-810H` / `MIL-STD-461G` (Qual), `AS9100D`, `SAE AS5553E` / `AS6174A`, `NIST SP 800-171` / `DFARS 252.204-7012`, `ASTM D3951`, and `FAR 31.205-46`. Where commercial equivalents are proposed, demonstrate equivalency at Kickoff.
- **2.3 Non-Binding References:** *DoD Systems Engineering Guidebook (2022)*, *DoD Producibility Guide (2024)*, *M&S in T&E Guidebook (2025)*, *Cyber DT&E Guidebook V3 (2025)*.

### 3.0 Performance Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1.1)

##### 3.1.1 Phase 1 Outcome — Validated Preliminary Architecture (WBS 1.1.1.1)

- **Required Result:** Establish an allocated baseline proven via physics-based modeling and trade studies to satisfy 100% of form-fit-function, MOSA, safety, and producibility requirements without host modifications.
- **Performance Standards:** Deliver Preliminary TDP (DLV-01, `DI-SESS-81002F`), Trade Report (DLV-02, `DI-MISC-80508B`), Unlimited-Rights Draft ICD (DLV-03, `DI-SESS-81248B`), OSMP (DLV-09B, `DI-MGMT-82099A`), and DEMP (DLV-09C, `DI-SESS-82538`) showing positive margins; achieve PDR exit (DLV-04A, `DI-SESS-82168`) with **zero (0) open Critical RFAs** and approved closure plans for Major RFAs ≤10 bus. days.

##### 3.1.2 Phase 2 Outcome — Empirically Verified Prototype & Risk Retirement (WBS 1.1.1.2)

- **Required Result:** Empirically verify via physical, field-representative prototypes tested in operationally relevant environments that the architecture meets performance, interface, and safety thresholds *(Contractor determines internal iteration counts)*.
- **Performance Standards:** Pass Buyer-accepted Developmental Testing (DLV-11, DLV-12, DLV-13, `DI-NDTI-80566A`, `DI-NDTI-80603A`, `DI-NDTI-80809B`) achieving ≥100% core threshold compliance; retire 100% of High/Critical risks to Moderate/Low; pass PTA gate with **zero (0) open Critical RFAs** and accepted updated Developmental TDP (DLV-01).

##### 3.1.3 Phase 3 Outcome — Qualified Product Baseline & LRIP-Ready TDP (WBS 1.1.1.3)

- **Required Result:** Deliver a fully qualified subsystem backed by formal qualification test evidence, completed configuration audits, and an authoritative `MIL-STD-31000C` Level-3 Product TDP ready for repeatable LRIP without redesign.
- **Performance Standards:** Lock build-to baseline at CDR with zero open Critical RFAs; achieve **100% verified pass status** across formal `MIL-STD-810H` environmental and `MIL-STD-461G` EMI/EMC Qualification Testing (RCCA and regression re-test at Contractor expense for any failure); pass FCA/PCA (DLV-19, `DI-SESS-81022E`) confirming ≥99% drawing-to-hardware accuracy and **100% audit discrepancy closure**; deliver Final Level-3 TDP (DLV-01, `DI-SESS-81000F`), Final MRA (MRL 8, DLV-17, `DI-SESS-81974`), Indentured BOM & DMSMS Report (DLV-18, `DI-MGMT-82273`), and Product Support Analysis (DLV-16).

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.1.2)

- **Required Result:** Deliver a modular open architecture (`10 U.S.C. § 4401`), authoritative digital engineering thread (`DoDI 5000.97`), 100% requirements traceability, disciplined RFA closure, and strict baseline configuration control.
- **Performance Standards:** Execute a tailored SEMP (DLV-09A, `DI-SESS-81785B`); partition modules along open standards in the OSMP (DLV-09B, `DI-MGMT-82099A`) with **100% Unlimited Rights** on external ICD boundaries (DLV-03, `DI-SESS-81248B`); maintain continuous Buyer read-only access to the Digital System Model (DLV-09D, `DI-SESS-82364`) and **100% bi-directional RTVM traceability** (DLV-10, `DI-MGMT-82133A`) with zero orphan requirements; deliver TRPPs (DLV-04A, `DI-SESS-82168`) ≥10 bus. days pre-review and close Critical RFAs ≤5d / Major RFAs ≤10d upon Chair concurrence in Minutes (DLV-04C, `DI-ADMN-81250C`); enforce `EIA-649C` configuration control under a tailored CMP (DLV-09E, `DI-SESS-80858D`) submitting 100% of post-baseline Class I changes via ECP/RFV (`DI-SESS-80639E` / `DI-SESS-80640E`) under an `AS9100D` QCP.

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.1.3)

- **Required Result:** Generate objective, repeatable, independently witnessable DT&E and producibility evidence proving compliance across all test phases (`DoW Manual 5000.103`).
- **Performance Standards:** Execute 100% of formal tests using NIST-traceable calibrated instrumentation under approved Test Plans (DLV-11) and Test Procedures (DLV-12); provide ≥10 bus. days advance witness notice and unobstructed on-site/virtual access; deliver **Test Reports (DLV-13, `DI-NDTI-80809B`)** with raw unedited `.csv`/`.parquet` telemetry requiring ≤1 revision cycle; deliver empirically correlated **M&S V&V Reports (DLV-13B, `DI-MSSM-81752`)** wherever M&S is credited; validate MRL 8 maturity via MRA (DLV-17, `DI-SESS-81974`).

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration (WBS 1.1.5)

- **Required Result:** Ensure zero unmitigated `MIL-STD-882E` Cat I/II safety hazards, compliant environmental/hazmat handling, and maintainable human-factors design (`MIL-STD-1472H`).
- **Performance Standards:** Conduct zero formal hardware tests prior to Buyer approval of the applicable **SSHAR (DLV-14, `DI-SAFT-80101D`)** and **SAR (DLV-15, `DI-SAFT-80102D`)** safety releases; achieve **zero (0) preventable Class A/B mishaps**; meet **100% of mishap reporting timelines** (≤8 hours for injuries or major damage ≥\$100k; ≤2 bus. days minor, DLV-22, `DI-SAFT-81563`).

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.1.4)

- **Required Result:** Provide continuous transparency into critical-path schedule health, financial burn, risk burn-down, and governance decisions without administrative bottlenecks.
- **Performance Standards:** Achieve **≥95% on-time CDRL delivery** and **≥90% first-time Buyer acceptance**; maintain a logic-linked native `.mpp`/`.xml` IMS (DLV-08, `DI-MGMT-81861D`, tailored IPMDAR) synced with CWBS (DLV-06, `DI-MGMT-81334D`) and IMP (DLV-07, `DI-MISC-80508B`) keeping major gates within ≤10 bus. days of baseline (recovery plan ≤5d if breached); deliver Agendas (DLV-04B, `DI-ADMN-81249C`) ≥5d prior, PMR/TIM Slides (DLV-04D, `DI-ADMN-81373`) ≥3d prior, Minutes (DLV-04C, `DI-ADMN-81250C`) ≤5d post, and multi-day TIM Conference Reports (DLV-04E, `DI-ADMN-81308A`) ≤10d post; maintain ≥98% CFSR cost-reporting accuracy (DLV-05, `DI-MGMT-81468B`), a Risk Management Plan (DLV-20A, `DI-MGMT-81808`), and 100% active mitigation plans on High/Critical risks (DLV-20B, `DI-MGMT-81809`). **Buyer Review Clock:** Buyer will issue consolidated written approval or defect comments on all Approval-coded (`A`) CDRLs within **10 business days** of receipt.

#### 3.6 Data Management, Repository Access (DAL) & Intellectual Property / Data Rights (GRID) (WBS 1.1.5)

- **Required Result:** Ensure complete IP transparency, native editable digital delivery, and zero proprietary lock-in.
- **Performance Standards:** Maintain a signed **GRID (DLV-24, `DFARS 252.227-7017`)** at award and every gate with **zero (0) undisclosed proprietary restrictions**; maintain a monthly **DAL (DLV-23, `DI-MGMT-81453C`)** providing Government read-only ASoT access to internal working artifacts within 5 business days of request (`DFARS 252.227-7027`).

#### 3.7 Security, Cybersecurity, OPSEC, DD 254 & Supply Chain Risk Management (WBS 1.1.4)

- **Required Result:** Safeguard CUI/classified technical data, embedded firmware integrity, and hardware supply-chain authenticity.
- **Performance Standards:** Maintain **zero (0) unauthorized CUI disclosures** under the Cybersecurity & Program Protection Plan (DLV-21, `DI-MGMT-82002B`, `NIST SP 800-171`, `DFARS 252.204-7012` 72h reporting) and Section J DD Form 254 (if applicable); achieve **zero (0) counterfeit electronic or mechanical parts** per `SAE AS5553E` / `AS6174A`; remediate Cyber DT&E Critical/High firmware findings prior to qualification exit.

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.1.6)

- **3.8.1 Phase-In:** Stand up ASoT repository and CWBS within 15 business days of award.
- **3.8.2 Sustainment & PHS&T:** Package/ship all hardware per `ASTM D3951` / `MIL-STD-2073-1E` achieving **100% damage-free delivery** and deliver Product Support Analysis (DLV-16).
- **3.8.3 Operator & Maintenance Training — [RESERVED — Excluded from Base Contract]:** *This module is excluded from contract scope and pricing unless and until added via priced Option CLIN exercise or bilateral contract modification by the Contracting Officer.*
- **3.8.4 Peculiar Support Equipment, Site Activation & Initial Spares — [RESERVED — Excluded from Base Contract]:** *This module is excluded from contract scope and pricing unless and until added via priced Option CLIN exercise or bilateral contract modification by the Contracting Officer.*

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

- **Required Result & Buyer Commitments:** Account for 100% of Section J GFP/GFE and CAP per `FAR 52.245-1` (receipt inspection ≤10 bus. days). The Buyer will provide host specs/ICDs, host test fixtures (as applicable), timely ITT/Review Chair participation, and the 10-business-day CDRL review turnaround clock in Section 3.5.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

- **Standards:** Primary performance at Contractor facility with witnessed testing at designated sites; obtain written COR travel concurrence ≥5 bus. days prior per `FAR 31.205-46` / JTR; enforce Contractor identification (`DFARS 211.106`), Non-Personal Services & CO-only scope-modification authority; backfill Key Engineering Leads within ≤10 bus. days with Buyer-vetted equivalents.

### 4.0 Performance Requirements Summary (PRS / SLA Matrix)

*(Note: Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| PWS Ref & WBS | Performance Objective | Performance Standard | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Incentive |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1 / 1.1.1.1) | Phase 1 Preliminary Architecture & PDR | Preliminary TDP, ICD, OSMP & Trade Report prove 100% F3 compatibility & positive margins | 0 open Critical RFAs at PDR exit; Major RFAs ≤10 bus. days | 100% Inspection of DLV-01–03, 09B & Gate Review | Milestone payment & Phase 2 Proceed Approval; rework at Contractor expense |
| PO-2 (3.1.2 / 1.1.1.2) | Phase 2 Prototype Verification & PTA | Field-representative prototypes pass DT&E; High risks retired | 100% core threshold pass; 0 open Critical RFAs at PTA | Witnessed DT&E + 100% Inspection of DLV-01, 13 | Phase 3 Proceed Approval; withhold milestone payment until gate closure |
| PO-3 (3.1.3 / 1.1.1.3) | Phase 3 Qualification & Level-3 TDP | Production-rep units pass Qual; FCA/PCA verify build-to `31000C` TDP | 100% Qual pass (post-RCCA); 100% FCA/PCA closure; MRL 8 | Witnessed Qual + 100% Audit at CDR, TRR, FCA, PCA | Final milestone/fee release; non-conforming re-test at Contractor cost |
| PO-4 (3.2 / 1.1.2) | MOSA, ASoT, RTVM & Config Control | Unlimited-Rights ICD, 100% RTVM, CCB-locked baselines | 100% traced (0 orphans); 0 unauthorized Class I changes | Digital Repo, RTVM (DLV-10) & CCB Audit | Rework at Contractor cost; stop-ship on unauthorized baseline drift |
| PO-5 (3.3 / 1.1.3) | Test Validity, M&S V&V & Witnessing | Calibrated tests, empirical M&S correlation, ≥10d witness notice | 100% NIST-calibrated; ≥10d notice; ≤1 report rework cycle | Witnessing & Review of DLV-11–13B | Unwitnessed/uncalibrated runs invalidated & repeated at Contractor cost |
| PO-6 (3.5 / 1.1.4) | CDRL Quality & IMS Predictability | On-time accurate CDRLs and logic-linked native IPMDAR IMS | ≥95% on-time; ≥90% first-time accept; gates ≤10d variance | Monthly CDRL Log, DLV-05 & DLV-08 Review | Cure notice / RCCA; payment withhold per Section B/G; CPARS impact |
| PO-7 (3.4, 3.6, 3.7) | Safety, Data Rights, Cyber & Counterfeit | Pre-test safety releases; 0 CUI leaks, counterfeit parts, or IP traps | 0 unauthorized tests, breaches, counterfeit parts, or hidden IP | 100% Verification of DLV-14, 15, 21, 24 & Audits | Immediate test suspension / quarantine; replacement & IP removal at Contractor cost |

### 5.0 Acronyms, Abbreviations & Definitions

See Section 5.0 of the companion SOW (identical acronym set: `AQL`, `ASoT`, `CCB`, `CDR`, `CDRL`, `CWBS`, `DAL`, `DEMP`, `DMSMS`, `DT&E`, `ECP`, `FCA/PCA`, `GFP`, `GRID`, `HSI`, `ICD`, `IMP/IMS`, `IPMDAR`, `ITT`, `KIP`, `LRIP`, `M&S`, `MOSA`, `MRA/MRL`, `OSMP`, `PDR`, `PHS&T`, `PMR`, `PRS`, `PRR`, `PTA`, `QASP/QCP`, `RCCA`, `RFA/RFV`, `RTVM`, `SAR/SSHAR`, `SEMP`, `TDP`, `TIM`, `TRPP`, `TRR`).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F`)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1.1 | 3 | Hardware Subsystem Design & Prototyping | 3.1 | Parent Summary |
| 1.1.1.1 | 4 | Phase 1: Preliminary Design, MOSA Baseline & Dev TDP | 3.1.1 | DLV-01, DLV-02, DLV-03, DLV-04A–C, DLV-09B–C |
| 1.1.1.2 | 4 | Phase 2: Prototype Fabrication, Iterative DT&E & Validation | 3.1.2 | DLV-01, DLV-09D, DLV-11–13B, DLV-17 |
| 1.1.1.3 | 4 | Phase 3: Detailed Design, Qualification & Final Product TDP | 3.1.3 | DLV-01, DLV-03, DLV-10, DLV-13, DLV-16–19 |
| 1.1.2 | 3 | Systems Engineering, MOSA, Digital Engineering & CM | 3.2 | DLV-04A/C, DLV-09A–E, DLV-10, DLV-19 |
| 1.1.3 | 3 | System Test & Evaluation (DT&E, M&S V&V & Producibility) | 3.3 | DLV-11–13B, DLV-17, DLV-18 |
| 1.1.4 | 3 | Program Management, Cyber/SCRM & Governance Controls | 3.5, 3.7, 3.10 | DLV-04B–E, DLV-05–08, DLV-20A–B, DLV-21 |
| 1.1.5 | 3 | System Safety, HSI, Data Management & IP (DAL / GRID) | 3.4, 3.6 | DLV-14, DLV-15, DLV-22, DLV-23, DLV-24 |
| 1.1.6 | 3 | Product Support, PHS&T & Modular Logistics Elements | 3.8 | DLV-16 |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

*Synchronized 1:1 with the companion SOW (`DLV-01` through `DLV-24`, 100% verified active ASSIST DIDs; `A` = Approval with 10-bus.-day Buyer review clock; `I` = Info).*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | Technical Data Package (`MIL-STD-31000C` Dev → Product) | DI-SESS-81002F / DI-SESS-81000F | 1.1.1 | PDR / PTA / PCA | A (10d) |
| DLV-02 | Technical Risk & Trade-Off Analysis Report | DI-MISC-80508B | 1.1.1 | PDR / PTA | A (10d) |
| DLV-03 | Interface Control Document (ICD — Unlimited Rights) | DI-SESS-81248B | 1.1.2 | PDR / CDR / PCA | A (10d) |
| DLV-04A | Technical Review Presentation Package (TRPP) | DI-SESS-82168 | 1.1.2 | **10 bus. days pre-Gate** | A (10d) |
| DLV-04B | Meeting Agenda (TIMs, PMRs & Technical Reviews) | DI-ADMN-81249C | 1.1.4 | **5 bus. days prior** | I |
| DLV-04C | Meeting Minutes & Action Item / RFA Closure Log | DI-ADMN-81250C | 1.1.4 | **5 bus. days post** | A (5d) |
| DLV-04D | Presentation Material (PMR & Working TIM Slides) | DI-ADMN-81373 | 1.1.4 | Q / **3 bus. days prior** | I |
| DLV-04E | TIM / Conference Report (Multi-Day Working Groups) | DI-ADMN-81308A | 1.1.4 | AR (10 bus. days post) | I |
| DLV-05 | Contract Funds Status / Cost Report (CFSR) | DI-MGMT-81468B | 1.1.4 | Monthly | I |
| DLV-06 | Contract Work Breakdown Structure (CWBS) & Dictionary | DI-MGMT-81334D | 1.1.4 | Kickoff / Per Gate | A (10d) |
| DLV-07 | Integrated Master Plan (IMP) | DI-MISC-80508B | 1.1.4 | Kickoff / Per Gate | A (10d) |
| DLV-08 | Integrated Master Schedule (Native `.mpp`/`.xml` IPMDAR) | DI-MGMT-81861D | 1.1.4 | Monthly (5th Bus. Day) | I |
| DLV-09A | Systems Engineering Management Plan (SEMP) | DI-SESS-81785B | 1.1.2 | Award +30d / CDR | A (10d) |
| DLV-09B | Open Systems Management Plan (OSMP — MOSA & KIPs) | DI-MGMT-82099A | 1.1.2 | PDR / CDR | A (10d) |
| DLV-09C | Digital Engineering Management Plan (DEMP — `5000.97`) | DI-SESS-82538 | 1.1.2 | PDR / CDR | A (10d) |
| DLV-09D | Digital System Model (Native SysML / Open Exchange) | DI-SESS-82364 | 1.1.2 | Living ASoT / Per Gate | A (10d) |
| DLV-09E | Configuration Management Plan & ECP/RFV Control | DI-SESS-80858D / DI-SESS-80639E | 1.1.2 | Kickoff / ECP AR | A (10d) |
| DLV-10 | Requirements Traceability Verification Matrix (RTVM) | DI-MGMT-82133A | 1.1.2 | Living + Per Gate | A (10d) |
| DLV-11 | Test Plan (Developmental & Qualification) | DI-NDTI-80566A | 1.1.3 | **TRR - 15 bus. days** | A (10d) |
| DLV-12 | Test Procedures (Developmental & Qualification) | DI-NDTI-80603A | 1.1.3 | **TRR - 15 bus. days** | A (10d) |
| DLV-13 | Test / Inspection Report (Raw CSV Telemetry) | DI-NDTI-80809B | 1.1.3 | **10 bus. days post-test** | A (10d) |
| DLV-13B | Modeling & Simulation (M&S) V&V Report | DI-MSSM-81752 | 1.1.3 | PTA / FCA | A (10d) |
| DLV-14 | System Safety Hazard Analysis Report (SSHAR — Cat I/II) | DI-SAFT-80101D | 1.1.5 | PDR / CDR / TRR | A (10d) |
| DLV-15 | Safety Assessment Report (SAR — Pre-Test Release) | DI-SAFT-80102D | 1.1.5 | PTA / TRR | A (10d) |
| DLV-16 | Product Support & Maintainability Analysis Report | DI-MISC-80508B | 1.1.6 | CDR / PCA | A (10d) |
| DLV-17 | Manufacturing Risk & Readiness Assessment (MRA / MRL 8) | DI-SESS-81974 | 1.1.3 | PTA / Pre-PRR | A (10d) |
| DLV-18 | Indentured BOM & DMSMS Obsolescence Assessment | DI-MGMT-82273 | 1.1.3 | Quarterly / PCA | I |
| DLV-19 | Configuration Audit Summary Report & Cert (FCA / PCA) | DI-SESS-81022E | 1.1.2 | At FCA / PCA | A (10d) |
| DLV-20A | Contractor's Risk Management Plan | DI-MGMT-81808 | 1.1.4 | Kickoff / CDR | A (10d) |
| DLV-20B | Risk Management Status Report (RIO Register) | DI-MGMT-81809 | 1.1.4 | Monthly | I |
| DLV-21 | Cybersecurity & Program Protection Plan | DI-MGMT-82002B | 1.1.4 | Kickoff / Per Gate | A (10d) |
| DLV-22 | Accident / Incident (Mishap) Report | DI-SAFT-81563 | 1.1.5 | Event (≤8h / ≤2d) | I |
| DLV-23 | Data Accession List (DAL — Living Artifact Index) | DI-MGMT-81453C | 1.1.5 | Monthly (5d access) | I |
| DLV-24 | Intellectual Property / Data Rights Matrix (GRID) | Contractual Attachment | 1.1.5 | Award / Per Gate | A (10d) |

---
title: "Hardware Subsystem Redesign — Phased Statement of Work (SOW)"
shortTitle: "1.2 Hardware Redesign (SOW)"
description: "Canonical 3.1–3.10 phased developmental SOW with technical approval gates (or optional CLINs), MIL-STD-881F WBS, MOSA, Digital Engineering (DoDI 5000.97), TRPP/RFA governance, and inline verified DIDs."
archetypeCode: "1.2"
category: "Hardware Engineering & Systems Development"
format: "SOW"
groupSlug: "hardware-redesign"
contractTypes: "CPIF, CPFF, FPIF, Phased FFP"
typicalLength: "14–22 pages"
hasWbs: true
hasDeliverables: true
hasPrs: false
order: 2
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)**. Every core CDRL and active `DIDFinder.com` DID is integrated directly into its canonical section so the downloaded Word (`.docx`) file is immediately workable.
<!-- ws-meta-end -->

## STATEMENT OF WORK (SOW)

### High-Reliability Power Subsystem Redesign, Prototyping & Qualification

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

[Sponsoring Organization] initiated the [Subsystem Replacement Program] to ensure the long-term sustainability and operational availability of the [Legacy Host System] through [Target Year]. The objective is to design, verify, and qualify a form-fit-function (F3) replacement for the legacy [Legacy Power Subsystem Name] using a modular, high-reliability [target technology, e.g., thermal / solid-state] architecture.

#### 1.2 Scope & Operational Boundaries

This Statement of Work (SOW) defines the technical, systems engineering, Modular Open Systems Approach (MOSA), digital engineering, developmental test and evaluation (DT&E), producibility, safety, cybersecurity, data, and program management requirements for executing a rapid, iterative development effort. The Contractor shall furnish all facilities, equipment, tooling, materials, labor, and engineering services necessary to progress from preliminary design through prototype fabrication, developmental testing, qualification, and final delivery of a production-ready `MIL-STD-31000C` Level-3 Product Technical Data Package (TDP) supporting Low-Rate Initial Production (LRIP) readiness.

#### 1.3 Phased Program Structure (Approval Gates or Optional CLINs)

Execution of this contract is structured into three sequential phases governed by explicit technical entrance and exit criteria. Progression from one phase to the next requires written Buyer approval / proceed authorization following successful gate closure *(Tailoring Note: Phases may be executed under a single funded contract using simple technical approval gates, or structured as separate Option CLINs if incremental funding or competitive down-select off-ramps are desired)*:

- **Phase 1 (Gate 1 — PDR):** Preliminary Design, MOSA Baseline & Preliminary Developmental TDP (WBS 1.1.1.1)
- **Phase 2 (Gate 2 — PTA):** Prototype Fabrication, Iterative DT&E & Design Validation (WBS 1.1.1.2)
- **Phase 3 (Gate 3 — CDR / Qualification / FCA-PCA):** Detailed Product Design, Qualification, Producibility & Final Product TDP (WBS 1.1.1.3)

### 2.0 Applicable Documents & Tailored Compliance Baselines

The following documents form a part of this SOW **solely to the extent specifically invoked in Section 3.0**. DoW/DoD handbooks and engineering guidebooks are listed for non-binding practitioner guidance unless explicitly invoked below. Order of precedence follows `FAR 52.215-8` (Contract Clauses > Section C SOW > System Specifications > Cited Standards).

#### 2.1 System & Interface Specifications *(Section J Attachments)*

| Document ID | Document Title |
| --- | --- |
| [SPEC-SYS-001] | Host System Performance Specification for [Legacy Host System] |
| [SPEC-SUB-002] | Prime Item Performance Specification for [Replacement Power Subsystem] |
| [ICD-SUB-003] | Mechanical, Electrical, and Thermal Interface Control Document (ICD) |

#### 2.2 Mandatory Tailored Government & Industry Standards

| Gov / Defense Standard | Commercial / Industry Equivalent | Tailored Scope Invoked in Section 3.0 |
| --- | --- | --- |
| 10 U.S.C. § 4401 / DoDI 5000.88 | IEEE 15288 / ISO/IEC 15288 | Systems Engineering & Modular Open Systems Approach (MOSA) |
| DoDI 5000.97 | ISO 10303 (STEP AP242) / SysML | Digital Engineering & Authoritative Source of Truth (ASoT) |
| DoW Manual 5000.103 | IEEE 1012 / ISO/IEC 29119 | Developmental Test & Evaluation (DT&E), M&S V&V & Cyber DT&E |
| MIL-STD-881F | PMI Practice Standard for WBS | Product-Oriented Work Breakdown Structures (WBS) |
| EIA-649C | ANSI/EIA-649C / ISO 10007 | Configuration Management & Baseline Control |
| MIL-STD-31000C | ASME Y14.100 / ISO 10303 (STEP AP242) | Technical Data Packages (TDP) & 3D Model-Based Definition |
| MIL-STD-882E / MIL-STD-1472H | ISO 14971 / SAE ARP4761 | System Safety Hazard Analysis (Cat I/II) & Human Systems Integration |
| MIL-STD-461G / MIL-STD-810H | IEC 61000 / IEC 60068 / RTCA DO-160 | EMI/EMC & Environmental Engineering Qualification Tests |
| SAE AS9100D / SAE AS5553E / AS6174A | ISO 9001:2015 / IEC 62668 | Quality Management & Counterfeit Electronic/Mechanical Prevention |
| NIST SP 800-171 / DFARS 252.204-7012 | ISO/IEC 27001 / SOC 2 Type II | Cybersecurity, CUI Protection & 72-Hour Incident Reporting |
| ASTM D3951 / MIL-STD-2073-1E / MIL-STD-130N | ISTA / GS1 | Packaging, Handling, Storage & Transportation (PHS&T) & IUID |
| 29 CFR 1910 / 40 CFR 302 / FAR 31.205-46 | OSHA / EPA / RoHS / Travel Policy | Occupational Safety, Environmental Compliance & Travel |

#### 2.3 Non-Binding Reference Guidebooks

| Reference Document | Practitioner Application |
| --- | --- |
| DoD Systems Engineering Guidebook (2022) | Technical review entry/exit criteria (PDR/CDR/TRR/PRR) & RFA discipline |
| DoD Producibility & Manufacturability Guide (2024) | Design-for-Manufacturability (DFM), MRL 8 maturity & supply-chain risk |
| DoD Modeling & Simulation (M&S) in T&E Guidebook (2025) | Empirical model-to-test correlation when M&S supports verification credit |
| DoD Cyber DT&E Guidebook V3 (2025) | Embedded firmware/controller cyber resilience & vulnerability testing |

### 3.0 Task Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1.1)

All design, prototyping, and verification work shall comply with [SPEC-SUB-002], [ICD-SUB-003], the aligned MIL-STD-881F WBS (Appendix A), and the Master Data Requirements List (Appendix B).

##### 3.1.1 Phase 1 — Preliminary Design & Developmental TDP (WBS 1.1.1.1)

The Contractor shall develop a preliminary design demonstrating a feasible, modular, producible, safe, and affordable technical architecture:

- **Engineering & Trade Studies:** Conduct requirements decomposition, MOSA modular partitioning and architecture trade-off studies, DMSMS/parts obsolescence screening, and preliminary thermal, structural, and electrical analyses (DLV-02, `DI-MISC-80508B`).
- **Preliminary Design Review (PDR):** Conduct a formal PDR to establish the allocated baseline. Deliver the **PDR TRPP (DLV-04A, `DI-SESS-82168`)** ≥10 business days prior, **Meeting Agenda (DLV-04B, `DI-ADMN-81249C`)** ≥5 business days prior, and **Meeting Minutes & RFA Closure Log (DLV-04C, `DI-ADMN-81250C`)** ≤5 business days post-review.
- **Phase 1 Deliverables & Exit Criteria:** Deliver Preliminary Developmental TDP (native STEP AP242 + drawings, DLV-01, `DI-SESS-81002F`), Draft Unlimited-Rights ICD (DLV-03, `DI-SESS-81248B`), OSMP (DLV-09B, `DI-MGMT-82099A`), DEMP (DLV-09C, `DI-SESS-82538`), and preliminary SSHAR (DLV-14, `DI-SAFT-80101D`). Exit requires **zero (0) open Critical RFAs** and written Buyer approval.

##### 3.1.2 Phase 2 — Prototype Fabrication, Iterative DT&E & Validation (WBS 1.1.1.2)

Upon written Buyer Phase 1 exit approval (or Phase 2 Option exercise, if structured as Option CLINs), the Contractor shall fabricate engineering and field-representative prototypes and conduct iterative developmental testing:

- **Prototype Build & Design Iteration:** Build [Qty: 6–10] developmental prototype units conforming to the approved Phase 1 TDP, execute iterative DT&E in operationally representative environments with the Integrated Test Team (ITT), correlate physics-based models against physical telemetry (DLV-13B, `DI-MSSM-81752`), and update the Developmental TDP (DLV-01, `DI-SESS-81002F`) and Digital System Model (DLV-09D, `DI-SESS-82364`).
- **Prototype Testing Assessment (PTA) Gate:** Host a formal PTA (TRPP ≥10 bus. days prior, DLV-04A, `DI-SESS-82168`) backed by Developmental Test Reports (DLV-13, `DI-NDTI-80809B`) and Preliminary MRA (DLV-17, `DI-SESS-81974`). Exit requires verified threshold compliance, high/critical risks retired, and **zero (0) open Critical RFAs**.

##### 3.1.3 Phase 3 — Detailed Product Design, Qualification & Final Product TDP (WBS 1.1.1.3)

Upon written Buyer Phase 2 exit approval (or Phase 3 Option exercise, if structured as Option CLINs), the Contractor shall finalize build-to documentation, qualify production-representative units, and deliver a validated Product-Level TDP:

- **CDR, TRR & Qualification:** Conduct Critical Design Review (CDR) to lock the build-to baseline, fabricate [Qty: 12–15] production-representative qualification units, pass Test Readiness Review (TRR) with approved Safety Assessment Report (DLV-15, `DI-SAFT-80102D`) and Test Procedures (DLV-12, `DI-NDTI-80603A`), and complete full environmental, EMI/EMC, cyber (if digital/firmware-enabled), safety, and functional qualification testing (DLV-13, `DI-NDTI-80809B`).
- **FCA / PCA, PRR & Final TDP:** Conduct Functional and Physical Configuration Audits (DLV-19, `DI-SESS-81022E`) and a Production Readiness Review (PRR) backed by Final MRA confirming MRL 8 maturity (DLV-17, `DI-SESS-81974`). Deliver the final `MIL-STD-31000C` Level-3 Product TDP (DLV-01, `DI-SESS-81000F`), Final ICD (DLV-03, `DI-SESS-81248B`), Indentured BOM/DMSMS (DLV-18, `DI-MGMT-82273`), and Product Support Analysis (DLV-16, `DI-MISC-80508B`).

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.1.2)

- **SEMP & Requirements Traceability:** Execute a tailored SEMP (≤25 pages, DLV-09A, `DI-SESS-81785B`) aligned to `DoDI 5000.88` and maintain a bi-directional RTVM (DLV-10, `DI-MGMT-82133A`) mapping 100% of requirements in [SPEC-SUB-002] and [ICD-SUB-003] to verification methods with zero orphan requirements.
- **MOSA & Key Interface Architecture (`10 U.S.C. § 4401`):** Partition modules along open consensus standards documented in the **Open Systems Management Plan (OSMP, DLV-09B, `DI-MGMT-82099A`)** and define 100% of external Form-Fit-Function boundaries in the **ICD (DLV-03, `DI-SESS-81248B`)** with **Unlimited Rights** (`DFARS 252.227-7013`).
- **Digital Engineering & ASoT (`DoDI 5000.97`):** Deliver a tailored **DEMP (DLV-09C, `DI-SESS-82538`)** and maintain the authoritative **Digital System Model (DLV-09D, `DI-SESS-82364`)** with continuous Government read-only enclave access, waiving redundant static Word narratives where the live model serves as ASoT.
- **Technical Reviews (TRPP) & RFA Closure Protocol:** Deliver TRPPs (DLV-04A, `DI-SESS-82168`) ≥10 business days prior to PDR, PTA, CDR, TRR, and PRR. Log all Requests for Action (RFAs) in the shared digital RFA Tracker classified by the Government Review Chair as **Critical (5-bus.-day disposition)**, **Major (10-bus.-day disposition)**, or **Minor (10-bus.-day disposition)**. Formal closure requires objective verification evidence and written Review Chair concurrence recorded in **Meeting Minutes (DLV-04C, `DI-ADMN-81250C`)**.
- **Configuration Management & Contractor QCP:** Maintain `EIA-649C` baseline control under a tailored **CMP (DLV-09E, `DI-SESS-80858D`)** and an `AS9100D` Quality Control Plan. Post-baseline Class I changes require formal **ECP (`DI-SESS-80639E`)** or **RFV (`DI-SESS-80640E`)** CCB approval prior to implementation.

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.1.3)

- **ITT & DT&E Execution (`DoW Manual 5000.103`):** Co-chair biweekly Integrated Test Team (ITT) working sessions. Deliver **Test Plans (DLV-11, `DI-NDTI-80566A`)** and **Test Procedures (DLV-12, `DI-NDTI-80603A`)** ≥15 business days prior to TRR with NIST-traceable calibration and safety interlocks.
- **M&S Verification & Validation:** Where M&S is proposed for verification credit, deliver an **M&S V&V Report (DLV-13B, `DI-MSSM-81752`)** demonstrating empirical correlation against physical prototype data and quantified uncertainty bounds.
- **Test Witnessing & Raw Telemetry:** Provide ≥10 business days advance witness notice for all formal tests. Within 10 business days of test completion, deliver signed **Test/Inspection Reports (DLV-13, `DI-NDTI-80809B`)** with RVTM closure, calibration certs, anomaly/RCCA logs, and **raw unedited telemetry datasets (`.csv`/`.parquet`)**.
- **Producibility & Manufacturing Readiness:** Integrate Design-for-Manufacturability (DFM) from Phase 1 forward and deliver **Manufacturing Risk & Readiness Assessments (MRA, DLV-17, `DI-SESS-81974`)** at PTA and PRR validating MRL 8 maturity and DMSMS mitigations (DLV-18, `DI-MGMT-82273`).

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration (WBS 1.1.5)

- **System Safety (`MIL-STD-882E`):** Focus formal hazard tracking on Catastrophic (Cat I) and Critical (Cat II) hazards, delivering **SSHAR (DLV-14, `DI-SAFT-80101D`)** prior to PDR/CDR/TRR and **SAR (DLV-15, `DI-SAFT-80102D`)** certifying pre-test safety release.
- **Mishap Reporting:** Notify the Contracting Officer and COR within **8 hours** of any personnel injury on Buyer facilities or property damage exceeding \$100,000 (≤2 business days for lesser incidents), followed by an **Accident/Incident Report (DLV-22, `DI-SAFT-81563`)**.
- **Environmental, Hazmat & HSI (`MIL-STD-1472H`):** Comply with OSHA (`29 CFR 1910`), EPA (`40 CFR 302`), RoHS/hazmat regulations, and `MIL-STD-1472H` maintainability/human-factors standards (lockout-tagout, tool access, connector keying).

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.1.4)

- **Kickoff, TIMs & PMRs:** Conduct a Kickoff & Data Guidance Conference within 15 business days of award, weekly/biweekly status syncs, monthly working-level **Technical Interchange Meetings (TIMs)** (multi-day TIMs documented via `DI-ADMN-81308A`, DLV-04E), and quarterly **Program Management Reviews (PMRs)**. Deliver **Meeting Agendas (DLV-04B, `DI-ADMN-81249C`)** ≥5 business days prior, **Presentation Material (DLV-04D, `DI-ADMN-81373`)** ≥3 business days prior (PMRs ≤20 slides), and **Meeting Minutes & Action/RFA Logs (DLV-04C, `DI-ADMN-81250C`)** ≤5 business days post-meeting.
- **CWBS, IMP, Native IMS & Cost/Risk Controls:** Maintain a `MIL-STD-881F` **CWBS & Dictionary (DLV-06, `DI-MGMT-81334D`)**, event-driven **IMP (DLV-07, `DI-MISC-80508B`)**, monthly **Tailored IPMDAR Native IMS (`.mpp`/`.xml` + 2-page variance narrative, DLV-08, `DI-MGMT-81861D`; full EVMS waived <\$20M or FFP)**, monthly **CFSR (DLV-05, `DI-MGMT-81468B`)**, **Risk Management Plan (DLV-20A, `DI-MGMT-81808`)**, and monthly **RIO Register (DLV-20B, `DI-MGMT-81809`)**.
- **Bilateral CDRL Review Turnaround Clock:** The Buyer will provide consolidated written approval or specific defect comments on all Approval-coded (`A`) CDRLs within **10 business days** of receipt; unilateral Buyer delays beyond 10 business days will be evaluated for day-for-day schedule relief.

#### 3.6 Data Management, Repository Access (DAL) & Intellectual Property / Data Rights (GRID) (WBS 1.1.5)

- **Data Accession List (DAL):** In lieu of proliferating paper status reports, deliver a monthly **DAL (DLV-23, `DI-MGMT-81453C`)** indexing internal studies, calculations, simulation models, and test logs, granting Government read-only ASoT access within **5 business days** of request (`DFARS 252.227-7027` Deferred Ordering).
- **IP / Data Rights Matrix (GRID):** Maintain a signed **Data Rights / IP Schedule (DLV-24, `DFARS 252.227-7017`)** at award and each design gate confirming Unlimited Rights on external Form-Fit-Function ICDs and zero undisclosed proprietary lock-in.

#### 3.7 Security, Cybersecurity, OPSEC, DD 254 & Supply Chain Risk Management (C-SCRM) (WBS 1.1.4)

- **CUI Protection, OPSEC & Cyber DT&E:** Implement a **Cybersecurity & Program Protection Plan (DLV-21, `DI-MGMT-82002B` / `DI-ADMN-81306`)** enforcing `NIST SP 800-171`, `DFARS 252.204-7012` (72-hour incident reporting), and OPSEC controls. Where classified work applies, comply with the **DD Form 254** attached in Section J. For firmware/FPGA-enabled subsystems, execute Cyber DT&E vulnerability & firmware integrity verification documented in DLV-13 and DLV-21.
- **Counterfeit & C-SCRM Controls:** Enforce `SAE AS5553E` (electronics), `SAE AS6174A` (mechanical), `DFARS 252.246-7007/-7008` authorized sourcing, and FOCI/Section 889 sub-tier screening.

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.1.6)

- **3.8.1 Phase-In / Mobilization:** Establish the ASoT repository, ITT roster, and CWBS baseline within 15 business days of award.
- **3.8.2 Sustainment, PHS&T & Supportability:** Deliver the **Product Support & Maintainability Analysis Report (DLV-16, `DI-MISC-80508B`)** and comply with `ASTM D3951` / `MIL-STD-2073-1E` PHS&T and `MIL-STD-130N` IUID marking on prototype and qualification units.
- **3.8.3 Operator & Maintenance Training — [RESERVED — Excluded from Base Contract]:** *This module is excluded from contract scope and pricing unless and until added via priced Option CLIN exercise or bilateral contract modification by the Contracting Officer (if activated, add DLV-25 `DI-ILSS-80872` and DLV-26 `DI-TMSS-80527D`).*
- **3.8.4 Peculiar Support Equipment, Site Activation & Initial Spares — [RESERVED — Excluded from Base Contract]:** *These modules (WBS 1.1.6.2, 1.1.6.3, 1.2.5) are excluded from base development scope and pricing unless added via bilateral CO modification.*

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

- **GFP / GFI / GFE Accountability (`FAR 52.245-1`):** Manage all GFP/GFE listed in the Section J GFP Attachment and any Contractor Acquired Property (CAP) per contract property clauses; inspect received GFP within 10 business days and report discrepancies to the COR.
- **Buyer-Furnished Inputs:** The Buyer will furnish host specifications/ICDs ([SPEC-SYS-001], [ICD-SUB-003]), host-system test interface fixtures (if applicable), timely ITT/Review Chair participation, and the 10-business-day CDRL review turnaround in Section 3.5.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

- **Place of Performance & Travel:** Engineering and prototyping execute primarily at the Contractor's facility, with formal reviews and witnessed tests at designated Contractor or Government test sites. Obtain written COR concurrence ≥5 business days prior to billable travel per `FAR 31.205-46` / JTR (virtual-first justification; invoiced without fee/markup per Section B).
- **Contractor Identification, Non-Personal Services & Authority:** Contractor personnel shall identify themselves as contractors in meetings and emails (`DFARS 211.106`). Technical monitoring is performed by the COR/TPM; **only the warranted Contracting Officer** may modify scope, price, schedule, or terms.
- **Key Personnel & OCI:** Notify the CO ≥10 business days prior to replacing Key Engineering Leads (Chief Engineer, Program Manager) with equally qualified personnel, and maintain compliance with any Section H OCI Mitigation requirements.

### 4.0 Performance Requirements Summary (PRS / SLA Matrix)

**[RESERVED — Not Applicable to Prescriptive SOW; Acceptance Governed by Section E & Appendix B]**

*This section number is intentionally reserved to preserve standard document numbering across SOW and PWS templates. Deliverable inspection, gate exit criteria, and acceptance are governed by Section 3.1–3.3, Section E, and Appendix B.*

### 5.0 Acronyms, Abbreviations & Definitions

| Acronym | Definition | Acronym | Definition |
| --- | --- | --- | --- |
| ASoT | Authoritative Source of Truth (`DoDI 5000.97`) | IMP / IMS | Integrated Master Plan / Schedule |
| CAP / GFP | Contractor Acquired / Gov.-Furnished Property | IPMDAR | Integrated Program Mgmt Data & Analysis Report |
| CCB | Configuration Control Board | ITT | Integrated Test Team |
| CDR / PDR | Critical / Preliminary Design Review | KIP / MOSA | Key Interface Profile / Modular Open Systems Approach |
| CDRL / DID | Contract Data Requirements List / Data Item Desc. | LRIP | Low-Rate Initial Production |
| CO / COR | Contracting Officer / CO's Representative | M&S / MRA | Modeling & Simulation / Mfg Risk & Readiness |
| CWBS | Contract Work Breakdown Structure (`MIL-STD-881F`) | OSMP | Open Systems Management Plan |
| DAL | Data Accession List (`DI-MGMT-81453C`) | PHS&T | Packaging, Handling, Storage & Transportation |
| DEMP | Digital Engineering Management Plan | PMR / PRR | Program Mgmt / Production Readiness Review |
| DMSMS | Diminishing Mfg Sources & Material Shortages | PTA / TRR | Prototype Testing Assessment / Test Readiness Review |
| DT&E | Developmental Test and Evaluation | RFA | Request for Action |
| ECP / RFV | Engineering Change Proposal / Request for Variance | RTVM | Requirements Traceability Verification Matrix |
| FCA / PCA | Functional / Physical Configuration Audit | SAR / SSHAR | Safety Assessment / System Safety Hazard Report |
| GRID | Government Rights in Data (`DFARS 252.227-7017`) | SEMP / TDP | Systems Eng. Mgmt Plan / Technical Data Package |
| HSI | Human Systems Integration (`MIL-STD-1472H`) | TIM / TRPP | Technical Interchange Meeting / Tech Review Pres. Pkg |

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F`)

| WBS Code | Level | WBS Element Name | Mapped SOW Section | Scope Status |
| --- | --- | --- | --- | --- |
| 1.0 | 1 | Power Subsystem Replacement Program | All | Program Root |
| 1.1 | 2 | Subsystem Development & Qualification (TMRR / EMD) | 3.0 | Active Contract Scope |
| 1.1.1 | 3 | Hardware Subsystem Design & Prototyping | 3.1 | Active |
| 1.1.1.1 | 4 | Phase 1: Preliminary Design, MOSA Baseline & Dev TDP | 3.1.1 | Phase 1 (PDR Gate) |
| 1.1.1.2 | 4 | Phase 2: Prototype Fabrication, Iterative DT&E & Validation | 3.1.2 | Phase 2 (PTA Gate / Opt. CLIN) |
| 1.1.1.3 | 4 | Phase 3: Detailed Product Design, Qualification & Final TDP | 3.1.3 | Phase 3 (Qual Gate / Opt. CLIN) |
| 1.1.2 | 3 | Systems Engineering, MOSA, Digital Engineering & CM | 3.2 | Active (Phases 1–3) |
| 1.1.3 | 3 | System Test & Evaluation (DT&E, M&S V&V & Producibility) | 3.3 | Active (Phases 1–3) |
| 1.1.4 | 3 | Program Management, Cyber/SCRM & Governance Controls | 3.5, 3.7, 3.10 | Active (Phases 1–3) |
| 1.1.5 | 3 | System Safety, HSI, Data Management & IP (DAL / GRID) | 3.4, 3.6 | Active (Phases 1–3) |
| 1.1.6 | 3 | Product Support, PHS&T & Modular Logistics Elements | 3.8 | Partial / Modular |
| 1.1.6.1 | 4 | Operator & Maintenance Training | 3.8.3 | [RESERVED — Excluded] |
| 1.1.6.2 | 4 | Peculiar Support Equipment & Site Activation | 3.8.4 | [RESERVED — Excluded] |
| 1.2 | 2 | Subsystem Production (LRIP / FRP) & Initial Spares | Future / 3.8.4 | Follow-On Scope |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

- **Legend:** I = Initial | U = Updated | F = Final | M = Monthly | Q = Quarterly | AR = As Required | `A` = Approval (10-bus.-day Buyer review clock) | `I` = Info

| Deliverable ID | Deliverable Title | Verified Active DID | Appr. | SOW Ref | Kickoff | PDR | PTA | CDR | TRR | FCA/PCA/PRR | Recurring / Lead Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DLV-01 | Technical Data Package (`MIL-STD-31000C` Dev → Product 3D CAD) | DI-SESS-81002F / DI-SESS-81000F | A | 3.1.1–3.1.3 | — | I | U | U | — | F | — |
| DLV-02 | Technical Risk & Trade-Off Analysis Report | DI-MISC-80508B | A | 3.1.1, 3.1.2 | — | I | U/F | — | — | — | — |
| DLV-03 | Interface Control Document (ICD — Unlimited Rights F3) | DI-SESS-81248B | A | 3.1, 3.2 | — | I | U | U | — | F | CCB / AR |
| DLV-04A | Technical Review Presentation Package (TRPP) | DI-SESS-82168 | A | 3.1, 3.2 | — | I | U | U | U | F | **10 bus. days prior** |
| DLV-04B | Meeting Agenda (TIMs, PMRs & Technical Reviews) | DI-ADMN-81249C | I | 3.1, 3.3, 3.5 | I | AR | AR | AR | AR | AR | **5 bus. days prior** |
| DLV-04C | Meeting Minutes & Action Item / RFA Closure Log | DI-ADMN-81250C | A | 3.1, 3.2, 3.5 | I | AR | AR | AR | AR | AR | **5 bus. days post** |
| DLV-04D | Presentation Material (PMR & Working TIM Slides) | DI-ADMN-81373 | I | 3.5 | I | — | — | — | — | — | Q / **3 bus. days prior** |
| DLV-04E | TIM / Conference Report (Multi-Day Working Groups) | DI-ADMN-81308A | I | 3.5 | — | — | — | — | — | — | AR (**10 bus. days post**) |
| DLV-05 | Contract Funds Status / Performance & Cost Report (CFSR) | DI-MGMT-81468B / DI-FNCL-80912A | I | 3.1, 3.5 | — | — | — | — | — | — | M |
| DLV-06 | Contract Work Breakdown Structure (CWBS) & Dictionary | DI-MGMT-81334D | A | 3.5 | I | U | U | U | — | F | AR |
| DLV-07 | Integrated Master Plan (IMP) | DI-MISC-80508B | A | 3.5 | I | U | U | U | — | F | AR |
| DLV-08 | Integrated Master Schedule (Native `.mpp`/`.xml` IPMDAR) | DI-MGMT-81861D | I | 3.5 | I | U | U | U | U | F | M (Tailored) |
| DLV-09A | Systems Engineering Management Plan (SEMP) | DI-SESS-81785B | A | 3.2 | I | U | U | F | — | — | — |
| DLV-09B | Open Systems Management Plan (OSMP — MOSA & KIPs) | DI-MGMT-82099A | A | 3.1.1, 3.2 | I | U | U | F | — | — | — |
| DLV-09C | Digital Engineering Management Plan (DEMP — `DoDI 5000.97`) | DI-SESS-82538 | A | 3.1.1, 3.2 | I | U | — | F | — | — | — |
| DLV-09D | Digital System Model (Native SysML / Open Exchange) | DI-SESS-82364 | A | 3.1.2, 3.2 | — | I | U | U | — | F | Living ASoT |
| DLV-09E | Supplier's Configuration Management Plan & ECP/RFV Control | DI-SESS-80858D / DI-SESS-80639E | A | 3.2 | I | U | — | F | — | — | ECP/RFV AR |
| DLV-10 | Requirements Traceability Verification Matrix (RTVM) | DI-MGMT-82133A | A | 3.1.3, 3.2 | — | I | U | U | U | F | — |
| DLV-11 | Test Plan (Developmental & Qualification) | DI-NDTI-80566A | A | 3.1.2, 3.3 | — | I | U | U | F | — | **15 bus. days pre-TRR** |
| DLV-12 | Test Procedures (Developmental & Qualification) | DI-NDTI-80603A | A | 3.1.2, 3.3 | — | — | I | U | F | — | **15 bus. days pre-TRR** |
| DLV-13 | Test / Inspection Report (Raw CSV Telemetry & Cyber DT&E) | DI-NDTI-80809B | A | 3.1.2, 3.3 | — | — | I | — | — | F | **10 bus. days post-test** |
| DLV-13B | Modeling & Simulation (M&S) V&V Report | DI-MSSM-81752 | A | 3.1.2, 3.3 | — | — | I | U | — | F | Where M&S credited |
| DLV-14 | System Safety Hazard Analysis Report (SSHAR — Cat I/II) | DI-SAFT-80101D | A | 3.4 | — | I | U | U | F | — | — |
| DLV-15 | Safety Assessment Report (SAR — Pre-Test Safety Release) | DI-SAFT-80102D | A | 3.1.3, 3.4 | — | — | I | U | F | — | — |
| DLV-16 | Product Support & Maintainability Analysis Report | DI-MISC-80508B | A | 3.1.3, 3.8 | — | — | — | I | — | F | — |
| DLV-17 | Assessment of Manufacturing Risk and Readiness (MRA / MRL 8) | DI-SESS-81974 | A | 3.1.2, 3.3 | — | — | I | U | — | F | Pre-PRR |
| DLV-18 | Indentured BOM & DMSMS Obsolescence Assessment | DI-MGMT-82273 | I | 3.1.3, 3.3 | — | I | U | U | — | F | Q (DMSMS health) |
| DLV-19 | Configuration Audit Summary Report & Cert (FCA / PCA) | DI-SESS-81022E | A | 3.1.3, 3.2 | — | — | — | — | — | F | At FCA/PCA |
| DLV-20A | Contractor's Risk Management Plan | DI-MGMT-81808 | A | 3.5 | I | U | — | F | — | — | — |
| DLV-20B | Risk Management Status Report (RIO Register) | DI-MGMT-81809 | I | 3.5 | — | — | — | — | — | — | M |
| DLV-21 | Cybersecurity & Program Protection Plan | DI-MGMT-82002B / DI-ADMN-81306 | A | 3.7 | I | U | — | F | — | — | AR |
| DLV-22 | Accident / Incident (Mishap) Report | DI-SAFT-81563 | I | 3.4 | — | — | — | — | — | — | AR (≤8h / ≤2d notice) |
| DLV-23 | Data Accession List (DAL — Living Internal Artifact Index) | DI-MGMT-81453C | I | 3.6 | — | I | U | U | — | F | M (5d repo access) |
| DLV-24 | Intellectual Property / Data Rights Matrix (GRID) | Contractual Attachment | A | 3.2, 3.6 | I | U | U | U | — | F | AR |
| DLV-25 | *(Optional — §3.8.3)* Training Materials | DI-ILSS-80872 | A | 3.8.3 | — | — | — | I | — | F | If Active |
| DLV-26 | *(Optional — §3.8.3)* COTS Manuals & Supplemental Data | DI-TMSS-80527D | A | 3.8.3 | — | — | — | I | — | F | If Active |

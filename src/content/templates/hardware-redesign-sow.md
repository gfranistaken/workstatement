---
title: "Hardware Subsystem Redesign — Phased Statement of Work (SOW)"
shortTitle: "1.2 Hardware Redesign (SOW)"
description: "Comprehensive phased developmental SOW with stage-gate CLIN options, MIL-STD-881F aligned WBS, MOSA, Digital Engineering (DoDI 5000.97), TRPP/RFA governance, TIM/Minutes CDRLs, and verified DIDFinder.com matrix."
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
> **Practitioner Note:** This SOW integrates modern DoW/DoD engineering governance — **MOSA** (`10 U.S.C. § 4401`), **Digital Engineering / ASoT** (`DoDI 5000.97`), **Systems Engineering** (`DoDI 5000.88`), **DT&E & M&S V&V** (`DoW Manual 5000.103`), **Producibility / MRA**, explicit **TRPP & RFA closure protocols**, and separated **Meeting Agenda / Minutes / TIM / IPMDAR** CDRLs — with 100% of DID numbers verified against active ASSIST / `DIDFinder.com` records. Tailor out any clause or CDRL that exceeds your contract dollar threshold or risk profile.
<!-- ws-meta-end -->

## STATEMENT OF WORK (SOW)

### High-Reliability Power Subsystem Redesign, Prototyping & Qualification

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background and Scope

#### 1.1 Background

[Sponsoring Organization] initiated the [Subsystem Replacement Program] to ensure the long-term sustainability and operational availability of the [Legacy Host System] through [Target Year]. The objective of this program is to design, verify, and qualify a form-fit-function (F3) replacement for the legacy [Legacy Power Subsystem Name] using a modular, high-reliability [target technology, e.g., thermal / solid-state] architecture.

#### 1.2 Scope

This Statement of Work (SOW) defines the technical, systems engineering, Modular Open Systems Approach (MOSA), digital engineering, developmental test and evaluation (DT&E), producibility, safety, data, and program management requirements for executing a rapid, iterative development effort. The Contractor shall furnish all facilities, equipment, tooling, materials, labor, and engineering services necessary to progress from preliminary design through prototype fabrication, developmental testing, qualification, and final delivery of a production-ready Product-Level Technical Data Package (TDP) supporting Low-Rate Initial Production (LRIP) readiness.

#### 1.3 Phased Program Structure (Approval Gates or Optional CLINs)

Execution of this contract is structured into three sequential phases governed by explicit technical entrance and exit criteria. Progression from one phase to the next requires written Buyer approval / proceed authorization following successful gate closure *(Tailoring Note: Phases may be executed under a single funded contract using simple technical approval gates, or structured as separate Option CLINs if incremental funding or competitive down-select off-ramps are desired)*:

- **Phase 1 (Gate 1 — PDR):** Preliminary Design, MOSA Baseline & Preliminary Developmental TDP (WBS 1.1.1.1)
- **Phase 2 (Gate 2 — PTA):** Prototype Fabrication, Iterative DT&E & Design Validation (WBS 1.1.1.2)
- **Phase 3 (Gate 3 — CDR / Qualification / FCA-PCA):** Detailed Product Design, Qualification, Producibility & Final Product TDP (WBS 1.1.1.3)

### 2.0 Applicable Documents

The following documents form a part of this SOW **solely to the extent specifically invoked in Section 3.0**. DoW/DoD handbooks and engineering guidebooks are listed for non-binding practitioner guidance unless explicitly called out as a contractual requirement below. Unless otherwise stated, the revision in effect at solicitation release applies.

#### 2.1 System & Interface Specifications

| Document ID | Document Title |
| --- | --- |
| [SPEC-SYS-001] | Host System Performance Specification for [Legacy Host System] |
| [SPEC-SUB-002] | Prime Item Performance Specification for [Replacement Power Subsystem] |
| [ICD-SUB-003] | Mechanical, Electrical, and Thermal Interface Control Document (ICD) |

#### 2.2 Engineering, MOSA, Digital Engineering, T&E & Quality Standards

| Gov / Defense Standard | Commercial / Industry Equivalent | Subject Area & Tailoring Scope |
| --- | --- | --- |
| 10 U.S.C. § 4401 / DoDI 5000.88 | IEEE 15288 / ISO/IEC 15288 | Systems Engineering & Modular Open Systems Approach (MOSA) |
| DoDI 5000.97 | ISO 10303 (STEP AP242) / SysML | Digital Engineering & Authoritative Source of Truth (ASoT) |
| DoW Manual 5000.103 | IEEE 1012 / ISO/IEC 29119 | Developmental Test & Evaluation (DT&E), M&S V&V & Cyber DT&E |
| MIL-STD-881F | PMI Practice Standard for WBS | Product-Oriented Work Breakdown Structures (WBS) |
| EIA-649C / MIL-HDBK-61B (Ref) | ANSI/EIA-649C / ISO 10007 | Configuration Management & Baseline Control |
| MIL-STD-31000C | ASME Y14.100 / ISO 10303 (STEP AP242) | Technical Data Packages (TDP) & 3D Model-Based Definition |
| MIL-STD-882E | ISO 14971 / IEC 61508 / SAE ARP4761 | System Safety & Hazard Analysis (Cat I / Cat II focus) |
| MIL-STD-461G / MIL-STD-464D | IEC 61000 / CISPR / RTCA DO-160 | Electromagnetic Compatibility & Interference (EMC/EMI) |
| MIL-STD-810H | IEC 60068 / SAE J1455 | Environmental Engineering & Laboratory Tests |
| SAE AS9100D / ISO 9001:2015 | ISO 9001:2015 / IATF 16949 | Quality Management Systems & Producibility |
| SAE AS5553D | SAE AS5553D / IEC 62668 | Counterfeit Electronic Parts Avoidance & Mitigation |
| ASTM D3951 / MIL-STD-2073-1E | ASTM D3951 / ISTA Packaging Stds | Packaging, Handling, Storage & Transportation (PHS&T) |
| MIL-STD-130N | GS1 / ISO/IEC 15459 | Unique Item Identification (IUID) & Asset Marking |

#### 2.3 Reference Guidebooks (Non-Binding Engineering Guidance)

| Reference Document | Practitioner Application |
| --- | --- |
| DoD Systems Engineering Guidebook (2022) | Technical review entry/exit criteria (SRR/PDR/CDR/TRR/PRR) & RFA discipline |
| DoD Producibility & Manufacturability Guide (2024) | Design-for-Manufacturability (DFM), MRL 8 maturity & supply-chain risk |
| DoD Modeling & Simulation (M&S) in T&E Guidebook (2025) | Empirical model-to-test correlation when M&S supports verification credit |
| DoD Cyber DT&E Guidebook V3 (2025) | Embedded firmware/controller cyber resilience & vulnerability testing |

#### 2.4 Security, Regulatory & Financial Standards

| Gov / Defense Standard | Commercial / Industry Equivalent | Subject Area |
| --- | --- | --- |
| NIST SP 800-171 / DFARS 252.204-7012 | ISO/IEC 27001 / SOC 2 Type II | Cybersecurity, CUI Protection & 72-Hour Incident Reporting |
| 29 CFR 1910 / 40 CFR 302 | OSHA 29 CFR 1910 / EPA / RoHS / REACH | Occupational Safety & Environmental Compliance |
| FAR 31.205-46 / JTR | Buyer Corporate Travel Policy | Travel Cost Allowability & Reimbursement |

### 3.0 Requirements

#### 3.1 Phased Subsystem Redesign, Prototyping & Qualification (WBS 1.1.1)

All design, prototyping, and verification work shall comply with [SPEC-SUB-002], [ICD-SUB-003], the aligned MIL-STD-881F WBS (Appendix A), and the Master Data Requirements List (Appendix B).

##### 3.1.1 Phase 1 — Preliminary Design & Developmental TDP (WBS 1.1.1.1)

The Contractor shall develop a preliminary design for the replacement subsystem demonstrating a feasible, modular, producible, safe, and affordable technical architecture.

- **Engineering & Trade Studies:** Conduct requirements decomposition, MOSA modular partitioning and architecture trade-off studies, DMSMS/parts obsolescence screening, and preliminary thermal, structural, and electrical analyses.
- **Working-Level Cadence:** Meet at least biweekly with the Buyer Program Team (GPT/TPM) via working-level Technical Interchange Meetings (TIMs) to review requirements allocation, digital design models, and trade study findings.
- **Preliminary Design Review (PDR):** Conduct a formal PDR at [Designated Location / Virtual] to establish the allocated baseline. Deliver the **PDR Technical Review Presentation Package (TRPP) (DLV-04A, `DI-SESS-82168`)** at least **10 business days prior** to PDR, the **Meeting Agenda (DLV-04B, `DI-ADMN-81249C`)** at least **5 business days prior**, and **Meeting Minutes & RFA Closure Log (DLV-04C, `DI-ADMN-81250C`)** within **5 business days post-review**. All Requests for Action (RFAs) shall be adjudicated per Section 3.2.4.
- **Phase 1 Deliverables:**
  - Developmental TDP (Preliminary Level — native STEP AP242 + drawings) sufficient to evaluate feasibility and fabricate Phase 2 prototypes (DLV-01, `DI-SESS-81002F`).
  - Technical Risk & Trade-Off Analysis Report (DLV-02, `DI-MISC-80508B`).
  - Interface Control Document (ICD) — Initial Draft with Unlimited Rights on external F3 boundaries (DLV-03, `DI-SESS-81248B`).
  - Open Systems Management Plan (OSMP) (DLV-09B, `DI-MGMT-82099A`) and Digital Engineering Management Plan (DEMP) (DLV-09C, `DI-SESS-82538`).
  - PDR TRPP (DLV-04A, `DI-SESS-82168`), Agenda (DLV-04B, `DI-ADMN-81249C`), Minutes/RFA Log (DLV-04C, `DI-ADMN-81250C`), and Cost & Funds Status Report (DLV-05, `DI-MGMT-81468B`).
- **Phase 1 Exit Criteria:**
  - Zero (0) unresolved Critical (Severity-1) RFAs from PDR and Government Review Chair-approved closure plans for all Major (Severity-2) RFAs.
  - Formal Buyer approval of the Preliminary Developmental TDP (DLV-01), OSMP (DLV-09B), ICD Draft (DLV-03), and preliminary System Safety Hazard Analysis (DLV-14).

##### 3.1.2 Phase 2 — Prototype Fabrication, Iterative DT&E & Down-Select (WBS 1.1.1.2)

Upon written Buyer Phase 1 exit approval (or Phase 2 Option exercise, if structured as Option CLINs), the Contractor shall fabricate engineering and field-representative prototypes and conduct iterative developmental testing to retire technical, safety, and producibility risks.

- **Prototype Build & Developmental Testing:** Build [Quantity, e.g., 6–10] developmental prototype units conforming to the approved Phase 1 TDP. Execute iterative developmental tests in operationally representative environments (thermal extremes, shock/vibration, electrical load profiles) in collaboration with the Integrated Test Team (ITT).
- **Design Iteration & M&S Correlation:** Update developmental drawings, native 3D CAD models, BOMs, and material processes based on empirical test findings. Correlate physics-based thermal/structural models against physical prototype test telemetry (DLV-13B).
- **Prototype Testing Assessment (PTA):** Host a formal PTA gate review (TRPP delivered 10 business days prior, DLV-04A) to evaluate prototype test evidence, design iterations, producibility/supply-chain readiness, and residual technical/cost risks prior to committing to final product-level design.
- **Phase 2 Deliverables:**
  - Updated Developmental TDP incorporating prototype redlines (DLV-01) and updated Digital System Model (DLV-09D).
  - Developmental Test Plan (DLV-11), Test Procedures (DLV-12), Developmental Test Report with raw CSV telemetry (DLV-13), and M&S V&V Correlation Report (DLV-13B).
  - Updated Technical Trade-Off Report (DLV-02) and Manufacturing Risk & Readiness Assessment (MRA) — Preliminary (DLV-17).
  - PTA TRPP (DLV-04A), Minutes/RFA Log (DLV-04C), Cost Report (DLV-05), and Native IMS (DLV-08).
- **Phase 2 Exit Criteria (Go/No-Go & Down-Select Gate):**
  - Empirical prototype test results verify compliance with core performance and interface thresholds in [SPEC-SUB-002].
  - All high/critical technical, safety, and supply-chain risks are mitigated to acceptable levels for final qualification.
  - Zero (0) unresolved Critical (Severity-1) RFAs from PTA and formal Buyer acceptance of the updated Developmental TDP.

##### 3.1.3 Phase 3 — Detailed Product Design, Qualification & Final Product TDP (WBS 1.1.1.3)

Upon written Buyer Phase 2 exit approval (or Phase 3 Option exercise, if structured as Option CLINs), the Contractor shall finalize detailed hardware/firmware build-to documentation, fabricate qualification-representative units, complete formal qualification testing, and deliver a validated Product-Level TDP ready for LRIP.

- **Critical Design Review (CDR):** Complete detailed product-level drawings, GD&T tolerances, firmware/logic specifications (if applicable), and manufacturing process specs. Conduct a formal CDR (TRPP delivered 10 business days prior, DLV-04A) to establish the build-to baseline and authorize fabrication of qualification test units.
- **Test Readiness Review (TRR) & Qualification Testing:** Fabricate [Quantity, e.g., 12–15] production-representative qualification units using intended manufacturing processes. Conduct a formal TRR to verify test article configuration, NIST-traceable instrumentation calibration, approved Safety Assessment Report (DLV-15), and approved Qualification Test Procedures (DLV-12) prior to executing full environmental, EMI/EMC, cyber (if digital/firmware-enabled), safety, and functional qualification testing.
- **Configuration Audits (FCA / PCA) & Production Readiness Review (PRR):** Conduct a Functional Configuration Audit (FCA) verifying that qualification test reports prove 100% compliance with [SPEC-SUB-002], followed by a Physical Configuration Audit (PCA) verifying that the final Product-Level TDP matches the as-built, qualified hardware (DLV-19). Conduct a PRR backed by the final Manufacturing Risk & Readiness Assessment (DLV-17) confirming MRL 8 maturity.
- **Phase 3 Deliverables:**
  - Final Product-Level TDP (Native STEP AP242 3D Models, Drawings, Associated Lists & Indentured BOM) (DLV-01, DLV-18).
  - Final Interface Control Document (DLV-03) and Requirements Verification Traceability Matrix / Verification Report (DLV-10).
  - Qualification Test Plan (DLV-11), Procedures (DLV-12), and Final Qualification Test Report with raw telemetry (DLV-13).
  - Configuration Audit Summary Report & Certification (FCA/PCA) (DLV-19) and Final MRA Package (DLV-17).
  - Product Support & Maintainability Analysis Report (DLV-16), Final SAR (DLV-15), and CDR/TRR/PRR TRPPs (DLV-04A).
- **Phase 3 Exit Criteria:**
  - Successful completion of CDR, TRR, Qualification Testing, FCA, PCA, and PRR with all Critical and Major RFAs and audit discrepancies closed.
  - Formal Buyer acceptance of the Final Product-Level TDP (DLV-01) certified ready for competitive Low-Rate Initial Production (LRIP).

#### 3.2 Systems Engineering, MOSA, Digital Engineering & Technical Reviews (WBS 1.1.2)

##### 3.2.1 Systems Engineering Management, RVTM & Configuration Control

- **Systems Engineering Management Plan (SEMP):** Develop, maintain, and execute a tailored SEMP (≤25 pages) aligned to `DoDI 5000.88` detailing technical review entry/exit criteria, Technical Performance Measures (TPMs), trade study methodology, reliability/maintainability engineering, and SAE AS5553E counterfeit parts prevention (DLV-09A, `DI-SESS-81785B`).
- **Requirements Traceability:** Maintain a bi-directional Requirements Verification Traceability Matrix (RVTM) mapping 100% of requirements in [SPEC-SUB-002] and [ICD-SUB-003] to design elements and verification methods (Test, Analysis, Inspection, Demonstration) with zero orphan requirements (DLV-10, `DI-MGMT-82133A`).
- **Configuration Control & Baseline Changes:** Implement EIA-649C configuration management under a tailored Configuration Management Plan (DLV-09E, `DI-SESS-80858D`). Following allocated (PDR) or build-to (CDR) baseline lock, any Class I change affecting form, fit, function, safety, interfaces, cost, or schedule shall be submitted via a formal **Engineering Change Proposal (ECP)** (`DI-SESS-80639E`) or **Request for Variance (RFV)** (`DI-SESS-80640E`) for Buyer Configuration Control Board (CCB) approval prior to implementation.

##### 3.2.2 Modular Open Systems Approach (MOSA) & Key Interface Architecture

- **Statutory MOSA Implementation (`10 U.S.C. § 4401`):** Partition the subsystem architecture into cohesive, loosely coupled modules separated by well-defined, widely supported consensus open standards so future technology insertion, obsolescence refreshes, or competitive re-procurement can occur at the module level without redesigning the [Legacy Host System].
- **Open Systems Management Plan (OSMP):** Deliver and maintain an OSMP (DLV-09B, `DI-MGMT-82099A`) documenting module boundaries, Key Interface Profiles (KIPs), selected open standards, and intellectual property segregation (isolating any Contractor proprietary internals behind open, Unlimited-Rights external interfaces).
- **Unlimited-Rights Form-Fit-Function Interfaces:** Define 100% of external mechanical, electrical, thermal, and digital/bus interfaces in the **Interface Control Document (ICD) (DLV-03, `DI-SESS-81248B`)** with **Unlimited Rights** (`DFARS 252.227-7013`), cross-referenced directly to the Data Rights Matrix / GRID (DLV-24).

##### 3.2.3 Digital Engineering & Authoritative Source of Truth (ASoT)

- **Digital Engineering Management Plan (DEMP) (`DoDI 5000.97`):** Deliver a tailored DEMP (DLV-09C, `DI-SESS-82538`) defining the Contractor's Authoritative Source of Truth (ASoT) repository, digital thread traceability (requirements → architecture model → 3D CAD → verification evidence), model exchange standards (STEP AP242, SysML/XMI), and continuous Government read-only enclave access credentials.
- **Digital System Model:** Maintain the authoritative **Digital System Model (DLV-09D, `DI-SESS-82364`)** in native editable and open-exchange formats. Where the Digital System Model is maintained as the live ASoT with Government read-only access, static PDF/Word narrative duplications are waived in favor of model-generated views and snapshots at formal design gates.

##### 3.2.4 Technical Reviews (PDR / PTA / CDR / TRR / PRR), Briefing Packages & RFA Protocol

- **Technical Review Presentation Packages (TRPP):** At least **10 business days prior** to each formal technical review (PDR, PTA, CDR, TRR, PRR), the Contractor shall deliver the **TRPP (DLV-04A, `DI-SESS-82168`)** in native editable slide/model format plus PDF snapshot. Each TRPP shall include an objective entry-criteria verification checklist, design maturity metrics, TPM burn-down charts, open risk/issue status, and links to underlying ASoT artifacts.
- **Request for Action (RFA) Communication & Closure Workflow:**
  1. *Submission & Logging:* Government and independent reviewers submit RFAs directly into the shared digital RFA Tracker inside the ASoT repository (or standardized electronic RFA form) during the 10-day pre-review read-ahead period and formal review sessions. Each RFA receives a unique sequential ID, owning WBS/requirement reference, and objective closure criterion.
  2. *Severity Classification:* The Government Review Chair classifies every RFA into one of three tiers:
     - **Critical (Severity 1):** Safety hazard, requirement non-compliance, interface mismatch, or technical showstopper blocking baseline lock or test start.
     - **Major (Severity 2):** Significant design, analysis, producibility, or documentation defect requiring engineering rework prior to the next milestone.
     - **Minor (Severity 3):** Editorial, formatting, or non-technical clarification item.
  3. *Contractor Disposition & Closure Clock:* The Contractor shall submit written technical dispositions, supporting evidence, or actionable closure plans within **5 business days** for Critical RFAs and **10 business days** for Major/Minor RFAs.
  4. *Formal Closure & Gate Exit:* An RFA is closed **only** upon delivery of objective verification evidence and written concurrence by the **Government Review Chair**, recorded in the official **Meeting Minutes & RFA Closure Log (DLV-04C)**. Formal review exit requires **zero (0) open Critical RFAs** and approved closure plans with committed dates for all Major RFAs.

##### 3.2.5 Producibility, Manufacturability & Supply-Chain Readiness

- **Design for Manufacturability (DFM) & Producibility:** Integrate producibility engineering from Phase 1 forward (aligned to the *DoD Producibility & Manufacturability Guide*), evaluating tolerance stack-ups, special tooling, testability, and single-source/long-lead materials.
- **Manufacturing Risk & Readiness Assessment (MRA):** Deliver an **Assessment of Manufacturing Risk and Readiness (DLV-17, `DI-SESS-81974`)** at PTA (Preliminary) and prior to PRR (Final) validating Manufacturing Readiness Level (MRL) 8 maturity, critical supplier qualification, and DMSMS obsolescence mitigations (DLV-18, `DI-MGMT-82273`).

#### 3.3 Developmental Test & Evaluation (DT&E), M&S Validation & Cyber DT&E (WBS 1.1.3)

- **Integrated Test Team (ITT) & DT&E Discipline (`DoW Manual 5000.103`):** Establish a collaborative ITT forum with Buyer engineering and independent test authorities to plan, execute, and evaluate developmental and qualification tests as a unified continuum. Hold biweekly ITT working sessions during active test phases (agendas per DLV-04B, `DI-ADMN-81249C`; minutes per DLV-04C, `DI-ADMN-81250C`).
- **Test Plans & Step-by-Step Procedures:** Deliver comprehensive **Test Plans (DLV-11, `DI-NDTI-80566A`)** and step-by-step **Test Procedures (DLV-12, `DI-NDTI-80603A`)** at least **15 business days prior to TRR**, defining RVTM traceability, test configurations, pass/fail tolerances, environmental/EMI profiles, NIST-traceable calibration requirements, safety interlocks, and anomaly/RCCA workflows.
- **Modeling & Simulation (M&S) Verification & Validation:** Whenever physics-based M&S (thermal, structural, electromagnetic) is proposed for formal requirement verification credit in lieu of or alongside physical testing, the Contractor shall deliver an **M&S Verification & Validation (V&V) Report (DLV-13B, `DI-MSSM-81752`)** demonstrating empirical correlation against physical prototype/benchtop test data and quantified uncertainty bounds.
- **Cyber DT&E & Embedded Firmware Assurance *(Tailor Out if Purely Passive/Analog Hardware)*:** For subsystems incorporating embedded microcontrollers, FPGAs, or digital communication buses, execute Cyber DT&E vulnerability assessments and firmware integrity verification (SBOM, signed boot/update verification, interface fuzzing) as part of Phase 2/3 testing and document findings in the **Test/Inspection Report (DLV-13, `DI-NDTI-80809B`)** and **Cybersecurity Implementation Plan (DLV-21, `DI-MGMT-82002B`)**.
- **Test Witnessing & Raw Data Reporting:** Provide Buyer representatives at least **10 business days advance notice** of all formal developmental and qualification tests and grant full on-site/virtual witness access. Within **10 business days of test completion**, deliver signed **Test/Inspection Reports (DLV-13, `DI-NDTI-80809B`)** containing pass/fail RVTM closure, calibration certificates, anomaly/RCCA logs, and **raw unedited telemetry datasets (`.csv`/`.parquet`)**.

#### 3.4 Program Management, TIMs, Meetings & Schedule Controls (WBS 1.1.4)

##### 3.4.1 Program Governance, TIMs, Agendas & Meeting Minutes

- **Program Kickoff & Data Guidance Conference:** Within **15 business days** of contract award (and within **10 business days** of each option exercise), conduct a Kickoff & Data Guidance Conference to align expectations on all CDRLs, ASoT repository access, and RFA workflows.
- **Recurring Governance Cadence:**
  - *Weekly/Biweekly Status Syncs:* Concise 45–60 minute working reviews covering near-term critical path, blockers, and action-item burn-down.
  - *Technical Interchange Meetings (TIMs):* Monthly (or topic-driven) working-level engineering deep dives to resolve design trades, interface boundaries, producibility issues, and test anomalies. Multi-day or formal interface TIMs shall be documented via a **TIM / Conference Report (DLV-04E, `DI-ADMN-81308A`)**.
  - *Program Management Reviews (PMRs):* Quarterly executive reviews of technical progress, IMP/IMS critical-path health, financial burn rate, risk register, and supply-chain status.
- **Separated Meeting Data Deliverables:**
  - **Meeting Agenda (DLV-04B, `DI-ADMN-81249C`):** Delivered at least **5 business days prior** to every TIM, PMR, and formal Technical Review listing topics, decision gates, and required attendees.
  - **Presentation Material (DLV-04D, `DI-ADMN-81373`):** Delivered in native slide format at least **3 business days prior** to PMRs and TIMs (PMR decks capped at ≤20 slides excluding backup).
  - **Meeting Minutes & Action Item Log (DLV-04C, `DI-ADMN-81250C`):** Delivered within **5 business days post-meeting** capturing attendance, binding decisions, open/closed action items with owners and due dates, and RFA status (verbatim transcripts waived).

##### 3.4.2 CWBS, IMP, Tailored IMS Schedule Data & Cost Controls

- **Contract Work Breakdown Structure (CWBS):** Develop and maintain a **CWBS and CWBS Dictionary (DLV-06, `DI-MGMT-81334D`)** aligned strictly to `MIL-STD-881F` (Appendix A) extending down to Level 3/4 work packages and clearly separating prime and major subcontractor scope.
- **Integrated Master Plan (IMP) & Native IMS Schedule Data:** Maintain an event-driven **IMP (DLV-07, `DI-MISC-80508B`)** and a logic-linked, critical-path **Integrated Master Schedule (IMS) (DLV-08, `DI-MGMT-81861D`)** delivered monthly under tailored **IPMDAR** in **native editable format (`.mpp`/`.xml`)** plus a concise 2-page critical-path variance and recovery narrative *(full ANSI/EIA-748 EVMS certification waived for FFP or contracts under \$20M)*.
- **Cost & Funds Reporting:** Deliver monthly **Contract Funds Status / Performance & Cost Reports (DLV-05, `DI-MGMT-81468B`)** tracking budgeted vs. actual expenditures, burn rates, and Estimate at Completion (EAC).
- **Risk Management:** Implement a **Program Risk Management Plan (DLV-20A, `DI-MGMT-81808`)** and deliver a monthly **Risk Management Status Report / RIO Register (DLV-20B, `DI-MGMT-81809`)** tracking 5×5 likelihood/consequence scores, mitigation burn-down milestones, and trigger dates.
- **Program Protection & Cybersecurity:** Implement a **Cybersecurity & Program Protection Plan (DLV-21, `DI-MGMT-82002B`)** safeguarding CUI and technical data in compliance with `NIST SP 800-171` and `DFARS 252.204-7012` (72-hour cyber incident reporting).
- **Travel Management:** Obtain written Buyer approval at least **5 business days prior** to billable travel, detailing purpose, attendees, justification over virtual alternatives, and itemized cost estimates per `FAR 31.205-46` / JTR. Travel shall be invoiced as a separate line item without fee/markup.
- **Bilateral CDRL Review Turnaround Clock:** For all Approval-coded (`A`) CDRLs in Appendix B, the Buyer shall provide consolidated written approval or specific technical defect comments within **10 business days** of receipt. Unilateral Buyer review delays beyond 10 business days shall be evaluated for day-for-day schedule impact on critical-path milestones.

#### 3.5 Safety, Data Management & Compliance (WBS 1.1.5 & 1.1.6)

- **System Safety Program:** Establish a System Safety program per `MIL-STD-882E` focusing formal hazard tracking on Catastrophic (Cat I) and Critical (Cat II) severity hazards. Deliver a **System Safety Hazard Analysis Report (SSHAR) (DLV-14, `DI-SAFT-80101D`)** prior to PDR/CDR/TRR and a **Safety Assessment Report (SAR) (DLV-15, `DI-SAFT-80102D`)** certifying safety readiness prior to prototype and qualification testing.
- **Incident & Mishap Reporting:** Notify the Contracting Officer and COR within **8 hours** of any personnel injury on Buyer facilities or property damage exceeding \$100,000 (and within **2 business days** for lesser incidents), followed by a formal **Accident/Incident Report (DLV-22, `DI-SAFT-81563`)**.
- **Data Accession List (DAL):** In lieu of proliferating static monthly paper reports, maintain and deliver a monthly **Data Accession List (DAL) (DLV-23, `DI-MGMT-81453C`)** indexing internally generated engineering studies, trade calculations, simulation models, and test logs created during execution, providing Government read-only access via the ASoT repository within **5 business days** of request.
- **Intellectual Property / Data Rights Matrix (GRID):** Provide and maintain a signed **Data Rights / IP Schedule (DLV-24)** (`DFARS 252.227-7017`) at award and at each baseline gate identifying background IP, commercial components, and foreground deliverables, ensuring zero undisclosed proprietary lock-in restricts subsystem maintenance or competitive production.
- **Packaging, Handling, Storage & Transportation (PHS&T):** Develop and follow PHS&T procedures compliant with `ASTM D3951` and applicable hazardous-materials transport regulations (e.g., thermal/energetic/battery transport classifications) documented in the SAR (DLV-15) and Product Support Analysis (DLV-16).
- **Buyer Surveillance & Property:** Technical surveillance is performed by the designated COR / TPM. Only the warranted Contracting Officer may modify scope, price, schedule, or terms. Manage any GFP/CFP or CAP strictly per contract property clauses.

#### 3.6 Modular Scope Options (Tailoring Toggles)

*(Practitioner Note: For pure Milestone A/B development contracts ending at Qualification/TDP, leave 3.6.1–3.6.4 toggled **INACTIVE / NOT REQUIRED** to prevent silent cost bloat and orphan CDRLs. Toggle **ACTIVE** only if the contract includes LRIP fielding).*

- **3.6.1 Operator & Maintenance Training (WBS 1.1.6.1):** [INACTIVE — Not required under this contract] *(If toggled Active: Add Training Materials DLV-25 and COTS Manuals DLV-26)*.
- **3.6.2 Peculiar Support & Test Equipment (WBS 1.1.6.2):** [INACTIVE — Not required under this contract].
- **3.6.3 Operational Site Activation (WBS 1.1.6.3):** [INACTIVE — Not required under this contract].
- **3.6.4 Initial Spares & Provisioning (WBS 1.2.5):** [INACTIVE — Provisioning conferences and initial spares delivery are excluded from base development; basic maintainability/supportability analysis is captured under Section 3.1.3 (DLV-16)].

### 4.0 Acronyms and Definitions

| Acronym | Definition |
| --- | --- |
| ASoT | Authoritative Source of Truth (Digital Engineering) |
| BOM | Bill of Materials |
| CAP | Contractor Acquired Property |
| CCB | Configuration Control Board |
| CDR | Critical Design Review |
| CDRL / SDRL | Contract Data Requirements List (Gov) / Supplier Data Requirements List (Commercial) |
| CLIN | Contract Line Item Number |
| CO / COR | Contracting Officer / Contracting Officer's Representative |
| CWBS | Contract Work Breakdown Structure |
| DAL | Data Accession List |
| DEMP | Digital Engineering Management Plan |
| DMSMS | Diminishing Manufacturing Sources and Material Shortages |
| DT&E | Developmental Test and Evaluation |
| ECP / RFV | Engineering Change Proposal / Request for Variance |
| EMD | Engineering and Manufacturing Development |
| F3 | Form, Fit, and Function |
| FCA / PCA | Functional Configuration Audit / Physical Configuration Audit |
| GFP / CFP | Government Furnished Property / Customer Furnished Property |
| GRID | Government Rights in Data (DFARS 252.227-7017 IP Schedule) |
| ICD | Interface Control Document |
| IMP / IMS | Integrated Master Plan / Integrated Master Schedule |
| IPMDAR | Integrated Program Management Data and Analysis Report |
| ITT | Integrated Test Team |
| KIP | Key Interface Profile |
| LRIP | Low-Rate Initial Production |
| M&S | Modeling and Simulation |
| MOSA | Modular Open Systems Approach (`10 U.S.C. § 4401`) |
| MRA / MRL | Manufacturing Risk & Readiness Assessment / Manufacturing Readiness Level |
| OSMP | Open Systems Management Plan |
| PDR | Preliminary Design Review |
| PHS&T | Packaging, Handling, Storage, and Transportation |
| PMR | Program Management Review |
| PRR | Production Readiness Review |
| PTA | Prototype Testing Assessment |
| RFA | Request for Action |
| RVTM | Requirements Verification Traceability Matrix |
| SAR / SSHAR | Safety Assessment Report / System Safety Hazard Analysis Report |
| SEMP | Systems Engineering Management Plan |
| TDP | Technical Data Package |
| TIM | Technical Interchange Meeting |
| TRPP | Technical Review Presentation Package |
| TRR | Test Readiness Review |

### Appendix A: Aligned Work Breakdown Structure (MIL-STD-881F)

| WBS Code | Level | WBS Element Name | Mapped SOW / PWS Section | Scope Status |
| --- | --- | --- | --- | --- |
| 1.0 | 1 | Power Subsystem Replacement Program | All | Program Root |
| 1.1 | 2 | Subsystem Development & Qualification (TMRR / EMD) | 3.0 | Active Contract Scope |
| 1.1.1 | 3 | Hardware Subsystem Design & Prototyping | 3.1 | Active |
| 1.1.1.1 | 4 | Phase 1: Preliminary Design, MOSA Baseline & Dev TDP | 3.1.1 | Phase 1 (PDR Gate) |
| 1.1.1.2 | 4 | Phase 2: Prototype Fabrication, Iterative DT&E & Validation | 3.1.2 | Phase 2 (PTA Gate / Opt. CLIN) |
| 1.1.1.3 | 4 | Phase 3: Detailed Product Design, Qualification & Final TDP | 3.1.3 | Phase 3 (Qual Gate / Opt. CLIN) |
| 1.1.2 | 3 | Systems Engineering, MOSA, Digital Engineering & CM | 3.2 | Active (Phases 1–3) |
| 1.1.3 | 3 | System Test & Evaluation (DT&E, M&S V&V & Cyber DT&E) | 3.3 | Active (Phases 1–3) |
| 1.1.4 | 3 | Program Management, TIMs & Schedule Controls | 3.4 | Active (Phases 1–3) |
| 1.1.5 | 3 | System Safety, Data Management & Compliance | 3.5 | Active (Phases 1–3) |
| 1.1.6 | 3 | Product Support & Modular Logistics Elements | 3.5, 3.6 | Partial / Modular |
| 1.1.6.1 | 4 | Operator & Maintenance Training | 3.6.1 | Optional Toggle (Inactive) |
| 1.1.6.2 | 4 | Peculiar Support Equipment | 3.6.2 | Optional Toggle (Inactive) |
| 1.1.6.3 | 4 | Operational Site Activation | 3.6.3 | Optional Toggle (Inactive) |
| 1.2 | 2 | Subsystem Production (LRIP / FRP) | Future | Future / Follow-On Scope |
| 1.2.1 | 3 | Primary Hardware Manufacturing | — | Follow-On |
| 1.2.2 | 3 | Production Engineering & Quality Assurance | — | Follow-On |
| 1.2.3 | 3 | Acceptance Test & Evaluation | — | Follow-On |
| 1.2.4 | 3 | Production Program Management & Data | — | Follow-On |
| 1.2.5 | 3 | Initial Spares, Repair Parts & Provisioning | 3.6.4 | Optional Toggle (Inactive) |
| 1.3 | 2 | Operations & Sustainment (O&S) | Future | Lifecycle Reference Only |

### Appendix B: Reconciled Master Data Requirements List (CDRL / SDRL Matrix)

- **Legend:** I = Initial Submittal | U = Updated Submittal | F = Final Submittal | M = Monthly | Q = Quarterly | AR = As Required / Event-Driven | `A` = Approval (10-bus.-day Buyer review clock) | `I` = Info

| Deliverable ID | Deliverable Title | Verified Active DID | Appr. | SOW Ref | Kickoff | PDR (Ph 1) | PTA (Ph 2) | CDR (Ph 3) | TRR (Ph 3) | FCA/PCA/PRR | Recurring / Lead Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DLV-01 | Technical Data Package (Developmental → Product Level 3D CAD & Lists) | DI-SESS-81002F / DI-SESS-81000F | A | 3.1.1–3.1.3 | — | I | U | U | — | F | — |
| DLV-02 | Technical Risk & Trade-Off Analysis Report | DI-MISC-80508B | A | 3.1.1, 3.1.2 | — | I | U/F | — | — | — | — |
| DLV-03 | Interface Control Document (ICD — Unlimited Rights F3 Boundaries) | DI-SESS-81248B | A | 3.1, 3.2.2 | — | I | U | U | — | F | CCB / AR |
| DLV-04A | Technical Review Presentation Package (TRPP — PDR/PTA/CDR/TRR/PRR) | DI-SESS-82168 | A | 3.1, 3.2.4 | — | I | U | U | U | F | **10 bus. days prior** |
| DLV-04B | Meeting Agenda (TIMs, PMRs & Formal Technical Reviews) | DI-ADMN-81249C | I | 3.1, 3.3, 3.4.1 | I | AR | AR | AR | AR | AR | **5 bus. days prior** |
| DLV-04C | Meeting Minutes & Action Item / RFA Closure Log | DI-ADMN-81250C | A | 3.1, 3.2.4, 3.4.1 | I | AR | AR | AR | AR | AR | **5 bus. days post** |
| DLV-04D | Presentation Material (PMR & Working TIM Slide Decks) | DI-ADMN-81373 | I | 3.4.1 | I | — | — | — | — | — | Q / **3 bus. days prior** |
| DLV-04E | TIM / Conference Report (Multi-Day Technical Working Groups) | DI-ADMN-81308A | I | 3.4.1 | — | — | — | — | — | — | AR (**10 bus. days post**) |
| DLV-05 | Contract Funds Status / Performance & Cost Report (CFSR) | DI-MGMT-81468B / DI-FNCL-80912A | I | 3.1, 3.4.2 | — | — | — | — | — | — | M |
| DLV-06 | Contract Work Breakdown Structure (CWBS) & Dictionary (MIL-STD-881F) | DI-MGMT-81334D | A | 3.4.2 | I | U | U | U | — | F | AR |
| DLV-07 | Integrated Master Plan (IMP) | DI-MISC-80508B | A | 3.4.2 | I | U | U | U | — | F | AR |
| DLV-08 | Integrated Master Schedule (IMS — Native `.mpp`/`.xml` + Narrative) | DI-MGMT-81861D | I | 3.4.2 | I | U | U | U | U | F | M (Tailored IPMDAR) |
| DLV-09A | Systems Engineering Management Plan (SEMP) | DI-SESS-81785B | A | 3.2.1 | I | U | U | F | — | — | — |
| DLV-09B | Open Systems Management Plan (OSMP — MOSA & KIPs) | DI-MGMT-82099A | A | 3.1.1, 3.2.2 | I | U | U | F | — | — | — |
| DLV-09C | Digital Engineering Management Plan (DEMP — DoDI 5000.97 ASoT) | DI-SESS-82538 | A | 3.1.1, 3.2.3 | I | U | — | F | — | — | — |
| DLV-09D | Digital System Model (Native SysML / Open Exchange) | DI-SESS-82364 | A | 3.1.2, 3.2.3 | — | I | U | U | — | F | Living ASoT |
| DLV-09E | Supplier's Configuration Management Plan & ECP/RFV Control | DI-SESS-80858D / DI-SESS-80639E | A | 3.2.1 | I | U | — | F | — | — | ECP/RFV AR |
| DLV-10 | Requirements Verification Traceability Matrix (RVTM) & Verification Report | DI-MGMT-82133A | A | 3.1.3, 3.2.1 | — | I | U | U | U | F | — |
| DLV-11 | Test Plan (Developmental & Qualification) | DI-NDTI-80566A | A | 3.1.2, 3.3 | — | I | U | U | F | — | **15 bus. days pre-TRR** |
| DLV-12 | Test Procedures (Developmental & Qualification) | DI-NDTI-80603A | A | 3.1.2, 3.3 | — | — | I | U | F | — | **15 bus. days pre-TRR** |
| DLV-13 | Test / Inspection Report (with Raw CSV Telemetry & Cyber DT&E) | DI-NDTI-80809B | A | 3.1.2, 3.3 | — | — | I | — | — | F | **10 bus. days post-test** |
| DLV-13B | Modeling & Simulation (M&S) Verification & Validation (V&V) Report | DI-MSSM-81752 | A | 3.1.2, 3.3 | — | — | I | U | — | F | Where M&S credited |
| DLV-14 | System Safety Hazard Analysis Report (SSHAR — Cat I/II) | DI-SAFT-80101D | A | 3.5 | — | I | U | U | F | — | — |
| DLV-15 | Safety Assessment Report (SAR — Pre-Test Safety Release) | DI-SAFT-80102D | A | 3.1.3, 3.5 | — | — | I | U | F | — | — |
| DLV-16 | Product Support & Maintainability Analysis Report | DI-MISC-80508B | A | 3.1.3, 3.5 | — | — | — | I | — | F | — |
| DLV-17 | Assessment of Manufacturing Risk and Readiness (MRA / MRL 8) | DI-SESS-81974 | A | 3.1.2, 3.2.5 | — | — | I | U | — | F | Pre-PRR |
| DLV-18 | Indentured Bill of Materials (BOM) & DMSMS Obsolescence Assessment | DI-MGMT-82273 | I | 3.1.3, 3.2.5 | — | I | U | U | — | F | Q (DMSMS health) |
| DLV-19 | Configuration Audit Summary Report & Certification (FCA / PCA) | DI-SESS-81022E | A | 3.1.3, 3.2.1 | — | — | — | — | — | F | At FCA/PCA |
| DLV-20A | Contractor's Risk Management Plan | DI-MGMT-81808 | A | 3.4.2 | I | U | — | F | — | — | — |
| DLV-20B | Risk Management Status Report (RIO Register) | DI-MGMT-81809 | I | 3.4.2 | — | — | — | — | — | — | M |
| DLV-21 | Cybersecurity & Program Protection Implementation Plan | DI-MGMT-82002B / DI-ADMN-81306 | A | 3.3, 3.4.2 | I | U | — | F | — | — | AR |
| DLV-22 | Accident / Incident (Mishap) Report | DI-SAFT-81563 | I | 3.5 | — | — | — | — | — | — | AR (≤8h / ≤2d notice) |
| DLV-23 | Data Accession List (DAL — Living Internal Artifact Index) | DI-MGMT-81453C | I | 3.5 | — | I | U | U | — | F | M (5d repo access) |
| DLV-24 | Intellectual Property / Data Rights Matrix (GRID — DFARS 252.227-7017) | Contractual Attachment | A | 3.2.2, 3.5 | I | U | U | U | — | F | AR |
| DLV-25 | (Optional Module) Training Materials | DI-ILSS-80872 | A | 3.6.1 | — | — | — | I | — | F | If Active |
| DLV-26 | (Optional Module) COTS Manuals & Supplemental Data | DI-TMSS-80527D | A | 3.6.1 | — | — | — | I | — | F | If Active |

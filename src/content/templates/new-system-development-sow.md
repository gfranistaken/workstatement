---
title: "Clean-Sheet New System Development (MCA TMRR / EMD / NPI) — Statement of Work (SOW)"
shortTitle: "1.5 Clean-Sheet System Development (SOW)"
description: "Canonical 3.1–3.10 clean-sheet engineering development SOW bridging TRL 4→7 from SRR/SFR through PDR, CDR, and Engineering Development Models (EDMs)—with net-new MOSA/ICD creation, ASoT digital engineering, and concurrent IPS/RAM."
archetypeCode: "1.5"
category: "Hardware Engineering & Systems Development"
format: "SOW"
groupSlug: "new-system-development"
contractTypes: "CPIF, FPIF, Phased TMRR → EMD / NPI"
typicalLength: "12–18 pages"
hasWbs: true
hasDeliverables: true
hasPrs: false
order: 2
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)**. Fills the clean-sheet engineering gap between `1.1 R&D & Concept Exploration` (TRL 2–4) and `1.3 System Integration & LRIP` (post-CDR). Unlike `1.2 Hardware Redesign`, this template creates net-new specifications, functional/allocated baselines (`SRR → SFR → PDR → CDR`), Engineering Development Models (EDMs), and concurrent Product Support (`IPS/RAM`) engineering.
<!-- ws-meta-end -->

## STATEMENT OF WORK (SOW)

### Clean-Sheet [System / Subsystem Name] — Engineering & Manufacturing Development (TMRR → EMD)

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

[Sponsoring Organization] is developing **[System Name]** as a clean-sheet, modular hardware-and-software system to fulfill **[Operational Capability Gap / Mission Need]** documented in **[CDD / Capability Needs Statement ID]**. This effort establishes the system architecture, open external and internal interfaces, verified Engineering Development Models (EDMs), and a complete `MIL-STD-31000C` Developmental Technical Data Package (TDP) ready for formal qualification and LRIP (`1.3`).

#### 1.2 Scope & Operational Boundaries

This Statement of Work (SOW) defines the systems engineering, hardware/embedded-software co-design, MOSA partitioning, Digital Engineering (`ASoT`), risk-reduction prototyping, developmental test and evaluation (DT&E), concurrent Integrated Product Support (IPS) engineering, and program management required to mature **[System Name]** from `TRL 4 / MRL 5` through `CDR` and EDM delivery (`TRL 6–7 / MRL 7`).

#### 1.3 Phased Program Structure (Approval Gates / Option CLINs)

Execution proceeds through three sequential phases governed by formal technical review exit gates *(structured as Option CLINs or written CO technical proceed gates)*:

- **Phase 1 (Base) — Requirements Synthesis & Functional Baseline (`SRR → SFR`):** Derive System/Subsystem Specifications, perform architecture trade studies, lock Key Interface Profiles (KIPs), and establish the Functional Baseline at SFR.
- **Phase 2 (Option 1) — Preliminary Design & Risk-Reduction Brassboard (`PDR → PTA`):** Establish the Allocated Baseline at PDR, fabricate and test risk-reduction brassboards in relevant environments (`TRL 6`), and validate producibility (`MRL 6`).
- **Phase 3 (Option 2) — Detailed Design, CDR & EDM Delivery (`CDR → EDMs`):** Complete detailed mechanical, electrical, and embedded software design, pass CDR, fabricate and integrate **[Qty: 4]** Engineering Development Models (EDMs), achieve `MRL 7`, and deliver the baselined Developmental TDP (`DI-SESS-81002F`).

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents listed below apply **solely to the exact sections and tailoring explicitly invoked in Section 3.0**. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Capability & External Baselines (Sec. J):** `[CDD / CNS-001]` (Capability Needs Statement), `[ICD-EXT-001]` (External System-of-Systems Interface Control Document).
- **2.2 Mandatory Tailored Standards:** `10 U.S.C. § 4401` / `DoDI 5000.88` (MOSA & SE), `DoDI 5000.97` (Digital Engineering ASoT), `DoW Manual 5000.103` (DT&E & Cyber DT&E), `DoDI 5000.61` (M&S VV&A), `MIL-STD-881F` (WBS), `MIL-STD-31000C` / `EIA-649C` (TDP & CM), `MIL-STD-810H` / `MIL-STD-461G` (Tailored Developmental Env/EMI), `MIL-STD-882E` / `MIL-STD-1472H` (Safety & HSI), `AS9100D` / `SAE AS6500A` / `AS9145` (QMS & Producibility), `SAE AS5553E` / `AS6174A` / `DFARS 252.246-7007/-7008`, `NIST SP 800-171` / `DFARS 252.204-7012`, `MIL-STD-2073-1E`, and `FAR 31.205-46`.
- **2.3 Non-Binding References:** *DoD Systems Engineering Guidebook (2022)*, *Mission Engineering Guide 2.0 (2023)*, *DoD Producibility & Manufacturability Guide (2024)*.

### 3.0 Task Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1)

##### 3.1.1 Phase 1 — Requirements Synthesis, Trade Studies & Functional Baseline (WBS 1.1.1)

The Contractor shall decompose `[CDD / CNS-001]` into a complete **System/Segment Specification (`SSS`) and Subsystem Requirements Specification Tree (`HRS`/`SRS`)** (DLV-01, `DI-IPSC-81431A`), conduct quantitative SWaP-C, reliability, and lifecycle-cost trade studies (DLV-02, `DI-MISC-80508B`), partition the design into modular Hardware and Software Configuration Items (`HWCI`/`CSCI`), and conduct **SRR** and **SFR** to lock the Functional Baseline.

##### 3.1.2 Phase 2 — Preliminary Design, Brassboard Build & Risk Reduction (WBS 1.1.2)

Upon Phase 1 exit authorization, the Contractor shall mature the preliminary mechanical, electrical, thermal, and embedded firmware/RTOS architecture to pass **PDR** (locking the Allocated Baseline), fabricate **[Qty: 2]** risk-reduction brassboards/prototypes, execute iterative developmental testing to mature critical technologies to `TRL 6` (supporting Technology Readiness Assessment), and conduct a **Prototype Testing Assessment (PTA)** prior to detailed design release.

##### 3.1.3 Phase 3 — Detailed Engineering, CDR & EDM Delivery (WBS 1.1.3)

Upon Phase 2 exit authorization, the Contractor shall complete detailed product engineering across all `HWCI` and `CSCI` modules, pass **Critical Design Review (CDR)** locking the build-to developmental baseline, fabricate and integrate **[Qty: 4]** Engineering Development Models (EDMs) with baseline embedded software (`DI-IPSC-81442A`), complete EDM developmental integration checkout, and deliver the CDR-verified **`MIL-STD-31000C` Developmental TDP** (DLV-03, `DI-SESS-81002F`) ready for formal qualification and LRIP transition.

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.2)

- **SEMP & Mission Thread Traceability (`DoDI 5000.88`, `MEG 2.0`):** Deliver and execute a **Systems Engineering Management Plan (SEMP, DLV-04A, `DI-SESS-81785B`)**. Maintain a living, bi-directional **RTVM (DLV-05, `DI-MGMT-82133A`)** linking top-level `MOS → MOE → MOP/TPM` down to every `HWCI`/`CSCI` requirement and verification method.
- **Net-New MOSA Partitioning & Open ICDs (`10 U.S.C. § 4401`):** Deliver an **Open Systems Management Plan (OSMP, DLV-04B, `DI-MGMT-82099A`)** defining modular boundaries and Key Interface Profiles (KIPs). Author and co-maintain net-new **Unlimited-Rights System & Module ICDs (DLV-06, `DI-SESS-81248B`)** and embedded software **Interface Design Descriptions (`DI-IPSC-81436A`)** through joint ICWGs.
- **Digital Engineering (`DoDI 5000.97`):** Deliver a **DEMP (DLV-04C, `DI-SESS-82538`)** and maintain a living **Digital System Model (DLV-04D, `DI-SESS-82364`, native SysML + STEP AP242 CAD)** with continuous Government read-only ASoT access from SRR onward.
- **Technical Reviews (`TRPP`) & 3-Tier RFA Closure:** Govern SRR, SFR, PDR, PTA, and CDR via a **TRPP (DLV-07A, `DI-SESS-82168`)** delivered ≥10 business days prior. Classify RFAs as **Critical (5-day disposition)**, **Major (10-day disposition)**, or **Minor**; gate exit requires **zero (0) open Critical RFAs** and written Review Chair concurrence in **Meeting Minutes (DLV-07C, `DI-ADMN-81250C`)**.
- **Configuration Management (`EIA-649C`):** Deliver a **CMP (DLV-04E, `DI-SESS-80858D`)**. Following SFR (Functional Baseline), PDR (Allocated Baseline), and CDR (Developmental Baseline), submit Class I changes via formal **ECP (`DI-SESS-80639E`)** or **RFV (`DI-SESS-80640E`)** for CCB approval.

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.3)

- **Developmental Test & Evaluation (`DoW Manual 5000.103`):** Deliver **Developmental Test Plans (DLV-08A, `DI-NDTI-80566A`)** and **Test Procedures (DLV-08B, `DI-NDTI-80603A`)** ≥15 business days prior to brassboard and EDM test events. Provide ≥10 business days' witness notice and deliver **Test Reports (DLV-08C, `DI-NDTI-80809B`)** with raw `.csv`/`.parquet` telemetry and closed-loop **FRACAS (`DI-SESS-80255B`)** root-cause tracking.
- **M&S VV&A (`DoDI 5000.61`):** Where physics-based models or SIL/HIL simulations are credited for trade studies or requirement verification, deliver an empirically correlated **M&S V&V Report (DLV-08D, `DI-MSSM-81752`)**.
- **Producibility, Design-to-Cost & `MRL 5→7`:** Operate an `AS9100D` QMS. Deliver a preliminary **`SAE AS6500A` Manufacturing Plan (DLV-09A, `DI-MGMT-81889B`)** with `AS9145` DFMEA/PFMEA, **Manufacturing Readiness Assessments (DLV-09B, `DI-SESS-81974`)** validating `MRL 5` (PDR) → `MRL 6` (PTA) → `MRL 7` (CDR), and an **Indentured BOM & DMSMS Assessment (DLV-09C, `DI-MGMT-82273`)** flagging single-source or obsolete parts prior to CDR.

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration (WBS 1.4)

- **System Safety (`MIL-STD-882E`):** Conduct Preliminary Hazard Analysis (PHA) at PDR and Subsystem/System Hazard Analysis at CDR, delivering an **SSHAR (DLV-10A, `DI-SAFT-80101D`)** covering Cat I/II hazards and a **Pre-Test Safety Assessment Report (SAR, DLV-10B, `DI-SAFT-80102D`)** prior to energized brassboard/EDM testing. Report any test mishap within **≤8 hours** (`DI-SAFT-81563`).
- **HSI & Environmental (`MIL-STD-1472H`):** Incorporate operator/maintainer human-factors evaluations during PDR and EDM checkout, and eliminate prohibited hazardous materials (`RoHS`/NEPA/49 CFR) during material selection.

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.5)

- **Governance Cadence:** Conduct Kickoff (≤15 bus. days ARO), quarterly PMRs, and targeted TIMs with separated **Agendas (DLV-07B, `DI-ADMN-81249C`)**, **Slides (DLV-07D, `DI-ADMN-81373`)**, and **Minutes (DLV-07C, `DI-ADMN-81250C`)**.
- **CWBS, Schedule, Cost & Risk:** Maintain the **CWBS & Dictionary (DLV-11A, `DI-MGMT-81334D`)**, logic-linked native **IPMDAR IMS (DLV-11B, `DI-MGMT-81861D`)**, monthly **CFSR (DLV-11C, `DI-MGMT-81468B`)** *(plus `DI-FNCL-82162` FlexFile CSDR if ≥\$20M MCA)*, and monthly **RIO Risk Register (DLV-11D, `DI-MGMT-81809`)**.
- **Bilateral Buyer Review Turnaround Clock:** Buyer will approve or return consolidated comments on Approval (`A`) CDRLs within **ten (10) business days** of compliant receipt. Unresolved delays beyond 10 business days trigger formal schedule-impact notice to the CO.

#### 3.6 Data Management, CDRLs & Intellectual Property / Data Rights (WBS 1.4)

- **Data Accession List (`DAL`):** Index internal trade studies, native CAD/FEA/thermal analyses, and firmware build scripts monthly in the **DAL (DLV-12A, `DI-MGMT-81453C`)** with 5-business-day digital repository retrieval.
- **IP & Data Rights (`DFARS 252.227-7013/-7014/-7017`):** Maintain the contract **GRID / IP Assertion Matrix (DLV-12B)** reconciled at SRR, PDR, and CDR. Deliver all system-level specifications, MOSA KIPs/ICDs, and government-funded developmental artifacts with **Unlimited Rights** (or negotiated GPR); prohibit unasserted proprietary lock-in inside open interfaces.

#### 3.7 Cybersecurity, Supply Chain Risk Management (SCRM) & Physical Security (WBS 1.5)

- **CUI & Embedded Cyber DT&E:** Safeguard all CUI/TDP data per `NIST SP 800-171` / `DFARS 252.204-7012` (72h incident reporting) under a **Cybersecurity & Program Protection Plan (DLV-13A, `DI-MGMT-82002B`)** and Section J DD Form 254 (if classified). Execute embedded firmware/bus **Cyber DT&E** (`DoW Manual 5000.103`) and deliver a machine-readable **SBOM (`DI-SCRE-82505`)** for all embedded software/firmware prior to CDR.
- **Counterfeit Prevention & SCRM:** Enforce `SAE AS5553E` / `AS6174A` (`DFARS 252.246-7007/-7008`) and `Section 889` / `DI-MGMT-82256A` SCRM controls across all sub-tier component suppliers.

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.6)

- **3.8.1 Phase-In:** Stand up ASoT repository, CWBS, and Kickoff package within 15 business days of award.
- **3.8.2 Concurrent IPS & RAM Engineering:** Unlike legacy build-to-print efforts, perform concurrent **Product Support Analysis (DLV-14, `DI-MISC-80508B`)** covering `FMECA`, preliminary Level of Repair Analysis (`LORA`), Reliability/Maintainability allocation, and PHS&T packaging (`MIL-STD-2073-1E`) for EDM deliveries, maturing supportability baselines through CDR.
- **3.8.3 Peculiar Support Equipment (PSE) & Preliminary Technical Data Planning:** Identify required `PSE/CSE` test fixtures, diagnostic interfaces, and preliminary Operator/Maintainer Technical Manual outlines at CDR to feed follow-on EMD/LRIP (`1.3`).
- **3.8.4 Operational Site Activation & Initial Spares Provisioning — [RESERVED — Excluded from Base Contract]:** *Excluded from base development scope unless exercised via priced Option CLIN or follow-on LRIP contract.*

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

Account for all Section J GFP/GFE/GFI per `FAR 52.245-1` (receipt inspection ≤10 bus. days). Buyer will furnish `[CDD / CNS-001]`, `[ICD-EXT-001]`, Government test range/host simulator access (per Section J schedule), and enforce the 10-business-day review clock in §3.5.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

Primary execution at Contractor facilities with witnessed testing at designated sites. Obtain written COR travel concurrence ≥5 bus. days prior per `FAR 31.205-46` / JTR. Enforce Non-Personal Services (`FAR 37.104`), `DFARS 211.106` contractor identification, CO-only scope-modification authority, and ≤10-business-day Key Personnel backfill with Buyer-vetted equivalents.

### 4.0 Performance Requirements Summary (PRS)

`[RESERVED — Not Applicable to Prescriptive SOW; Acceptance Governed by Section E, Phase Exit Criteria & Appendix B CDRLs]`

### 5.0 Acronyms, Abbreviations & Definitions

`ASoT` (Authoritative Source of Truth), `CCB` (Configuration Control Board), `CDD` (Capability Development Document), `CDR` (Critical Design Review), `CDRL` (Contract Data Requirements List), `CSCI` (Computer Software Configuration Item), `CWBS` (Contract Work Breakdown Structure), `DAL` (Data Accession List), `DEMP` (Digital Engineering Management Plan), `DMSMS` (Diminishing Manufacturing Sources & Material Shortages), `DT&E` (Developmental Test & Evaluation), `ECP` (Engineering Change Proposal), `EDM` (Engineering Development Model), `FMECA` (Failure Modes, Effects & Criticality Analysis), `FRACAS` (Failure Reporting, Analysis & Corrective Action System), `GFP` (Government-Furnished Property), `GRID` (Government Rights in Data), `HWCI` (Hardware Configuration Item), `ICD` (Interface Control Document), `IPS` (Integrated Product Support), `KIP` (Key Interface Profile), `LORA` (Level of Repair Analysis), `MOSA` (Modular Open Systems Approach), `MRA/MRL` (Manufacturing Readiness Assessment/Level), `OSMP` (Open Systems Management Plan), `PDR` (Preliminary Design Review), `PTA` (Prototype Testing Assessment), `RFA/RFV` (Request for Action/Variance), `RTVM` (Requirements Traceability Verification Matrix), `SAR/SSHAR` (Safety Assessment / System Safety Hazard Analysis Report), `SBOM` (Software Bill of Materials), `SEMP` (Systems Engineering Management Plan), `SFR` (System Functional Review), `SRR` (System Requirements Review), `TDP` (Technical Data Package), `TMRR` (Technology Maturation & Risk Reduction), `TRA` (Technology Readiness Assessment), `TRPP` (Technical Review Presentation Package).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F`)

| WBS Code | Level | WBS Element Title | SOW Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Prime Mission Product — Clean-Sheet System Development | 3.1 | Parent Summary |
| 1.1.1 | 3 | Phase 1: Requirements Synthesis, Trade Studies & Functional Baseline | 3.1.1 | DLV-01, DLV-02, DLV-05, DLV-06 |
| 1.1.2 | 3 | Phase 2: Preliminary Design, Brassboard Build & Risk Reduction | 3.1.2 | DLV-03, DLV-06, DLV-08A–D |
| 1.1.3 | 3 | Phase 3: Detailed Design, CDR & EDM Fabrication / Integration | 3.1.3 | DLV-03, DLV-08C, DLV-09A–C |
| 1.2 | 2 | Systems Engineering, MOSA, Digital Engineering & CM | 3.2 | DLV-04A–E, DLV-05, DLV-06, DLV-07A |
| 1.3 | 2 | System Test & Evaluation (DT&E, M&S V&V & Producibility) | 3.3 | DLV-08A–D, DLV-09A–C |
| 1.4 | 2 | System Safety, HSI, Data Management & IP (DAL / GRID) | 3.4, 3.6 | DLV-10A–B, DLV-12A–B |
| 1.5 | 2 | Program Management, Cyber/SCRM & Controls | 3.5, 3.7, 3.10 | DLV-07B–D, DLV-11A–D, DLV-13A |
| 1.6 | 2 | Concurrent Integrated Product Support (IPS / RAM / PSE) | 3.8 | DLV-14 |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

*`A (10d)` = Formal Approval subject to 10-business-day Buyer review clock; `I` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | System / Subsystem Specification Tree (`SSS`/`HRS`/`SRS`) | DI-IPSC-81431A | 1.1.1 | SRR / SFR / PDR | A (10d) |
| DLV-02 | Architecture & SWaP-C Trade-Off Analysis Report | DI-MISC-80508B | 1.1.1 | SFR / PDR | A (10d) |
| DLV-03 | Developmental Technical Data Package (`MIL-STD-31000C`) | DI-SESS-81002F | 1.1.3 | PDR / CDR / EDM | A (10d) |
| DLV-04A | Systems Engineering Management Plan (SEMP) | DI-SESS-81785B | 1.2 | Award +30d / PDR | A (10d) |
| DLV-04B | Open Systems Management Plan (OSMP — MOSA & KIPs) | DI-MGMT-82099A | 1.2 | SFR / PDR / CDR | A (10d) |
| DLV-04C | Digital Engineering Management Plan (DEMP — `5000.97`) | DI-SESS-82538 | 1.2 | SRR / PDR | A (10d) |
| DLV-04D | Digital System Model (Native SysML & STEP AP242) | DI-SESS-82364 | 1.2 | Living ASoT / Per Gate | A (10d) |
| DLV-04E | Configuration Management Plan & ECP/RFV Control | DI-SESS-80858D / DI-SESS-80639E | 1.2 | SRR / ECP AR | A (10d) |
| DLV-05 | Requirements Traceability Verification Matrix (RTVM) | DI-MGMT-82133A | 1.2 | Living + Per Gate | A (10d) |
| DLV-06 | System & Module Interface Control Documents (ICDs — Unlimited Rights) | DI-SESS-81248B / DI-IPSC-81436A | 1.2 | SFR / PDR / CDR | A (10d) |
| DLV-07A | Technical Review Presentation Package (TRPP) | DI-SESS-82168 | 1.2 | **10 bus. days pre-Gate** | A (10d) |
| DLV-07B | Meeting Agenda (PMRs, TIMs & Reviews) | DI-ADMN-81249C | 1.5 | **5 bus. days prior** | I |
| DLV-07C | Meeting Minutes & Action Item / RFA Closure Log | DI-ADMN-81250C | 1.5 | **5 bus. days post** | A (5d) |
| DLV-07D | Presentation Material (PMR & Working TIM Slides) | DI-ADMN-81373 | 1.5 | Q / **3 bus. days prior** | I |
| DLV-08A | Developmental Test Plan (Brassboard & EDM) | DI-NDTI-80566A | 1.3 | **Test - 15 bus. days** | A (10d) |
| DLV-08B | Developmental Test Procedures | DI-NDTI-80603A | 1.3 | **Test - 15 bus. days** | A (10d) |
| DLV-08C | Developmental Test Report (Raw Telemetry + FRACAS) | DI-NDTI-80809B / DI-SESS-80255B | 1.3 | **10 bus. days post-test** | A (10d) |
| DLV-08D | Modeling & Simulation (M&S) V&V Report | DI-MSSM-81752 | 1.3 | PDR / PTA / CDR | A (10d) |
| DLV-09A | Preliminary Manufacturing Plan (`SAE AS6500A` / DFMEA) | DI-MGMT-81889B | 1.3 | PDR / CDR | A (10d) |
| DLV-09B | Manufacturing Readiness Assessment (MRA — MRL 5→7) | DI-SESS-81974 | 1.3 | PDR / PTA / CDR | A (10d) |
| DLV-09C | Indentured BOM & DMSMS Obsolescence Assessment | DI-MGMT-82273 | 1.3 | Quarterly / CDR | I |
| DLV-10A | System Safety Hazard Analysis Report (SSHAR — Cat I/II) | DI-SAFT-80101D | 1.4 | PDR / CDR | A (10d) |
| DLV-10B | Pre-Test Safety Assessment Report (SAR) & Mishap Reporting | DI-SAFT-80102D / DI-SAFT-81563 | 1.4 | Pre-Test / Event ≤8h | A (10d) |
| DLV-11A | Contract Work Breakdown Structure (CWBS) & Dictionary | DI-MGMT-81334D | 1.5 | Kickoff / Per Gate | A (10d) |
| DLV-11B | Integrated Master Schedule (Native `.mpp`/`.xml` IPMDAR) | DI-MGMT-81861D | 1.5 | Monthly (5th Bus. Day) | I |
| DLV-11C | Contract Funds Status / Cost Report (CFSR) | DI-MGMT-81468B | 1.5 | Monthly | I |
| DLV-11D | Risk Management Status Report (RIO Register) | DI-MGMT-81809 | 1.5 | Monthly | I |
| DLV-12A | Data Accession List (DAL — Living Artifact Index) | DI-MGMT-81453C | 1.4 | Monthly (5d access) | I |
| DLV-12B | Intellectual Property / Data Rights Matrix (GRID) | Contractual Attachment | 1.4 | Award / SRR / PDR / CDR | A (10d) |
| DLV-13A | Cybersecurity, Program Protection & Embedded SBOM | DI-MGMT-82002B / DI-SCRE-82505 | 1.5 | Kickoff / CDR | A (10d) |
| DLV-14 | Concurrent IPS / RAM Analysis (`FMECA`, `LORA`, `PSE` Plan) | DI-MISC-80508B | 1.6 | PDR / CDR | A (10d) |

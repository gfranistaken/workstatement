---
title: "Full-Scale System Integration, Qualification & LRIP — Statement of Work (SOW)"
shortTitle: "1.3 System Integration & LRIP (SOW)"
description: "Statement of Work for integrating a completed design into qualification units, running formal environmental and cyber testing, and transitioning into Low-Rate Initial Production (LRIP)."
archetypeCode: "1.3"
category: "Hardware Engineering & Systems Development"
format: "SOW"
groupSlug: "system-integration-lrip"
contractTypes: "CPIF / FPIF (EMD) + FFP Option (LRIP)"
typicalLength: "12–18 pages"
hasWbs: true
hasDeliverables: true
hasPrs: false
order: 3
---

<!-- ws-meta-start -->
> **When to Use This Template:** Use this SOW once detailed design is finished and you are ready to build qualification units, complete formal testing, verify production readiness, and deliver your first low-rate production lot.
<!-- ws-meta-end -->

## STATEMENT OF WORK (SOW)

### Full-Scale System Integration, Qualification & Low-Rate Initial Production (LRIP)

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

[Sponsoring Organization] requires full-scale integration, qualification, and initial production transition of **[System Name]** to achieve operational readiness and establish a validated `MIL-STD-31000C` Level-3 Product Baseline for competitive production.

#### 1.2 Scope & Operational Boundaries

This Statement of Work (SOW) defines the systems engineering, MOSA, system-of-systems integration, formal qualification DT&E, Cyber DT&E, Manufacturing Readiness Level (MRL 7→8→9) maturation, and Low-Rate Initial Production (LRIP) tasks for **[System Name]**.

#### 1.3 Phased Program Structure (Approval Gates / LRIP Option)

Execution proceeds from a Base Engineering & Manufacturing Development (EMD) phase through a formal **Production Readiness Review (PRR / MRL 8)** gate into a severable Firm-Fixed-Price (FFP) LRIP phase *(structured as an LRIP Option CLIN or CO proceed gate upon PRR exit)*.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents listed in Section 2.0 are mandatory **ONLY** to the exact section, method, or tailoring explicitly invoked in Section 3.0. All other portions of referenced MIL-STDs, handbooks, and industry standards are provided for engineering guidance only and shall not be construed as binding contractual requirements. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Specifications (Sec. J):** `[SPEC-SYS-001]` (System Performance Spec), `[ICD-SYS-002]` (External Interface Control Document).
- **2.2 Mandatory Tailored Standards:** `10 U.S.C. § 4401` / `DoDI 5000.88` (MOSA & SE), `DoDI 5000.97` (Digital Engineering ASoT), `DoW Manual 5000.103` (DT&E, Cyber DT&E & Factory OT Cyber), `DoDI 5000.61` (M&S VV&A), `MIL-STD-881F` (App B & K WBS), `MIL-STD-31000C` / `EIA-649C` (TDP & CM), `MIL-STD-810H` (Methods 501.7, 502.7, 514.8, 516.8), `MIL-STD-461G` (CE102, RE102, CS114, RS103), `MIL-STD-882E` / `MIL-STD-1472H` (Safety & HSI), `AS9100D` / `AS9102C` / `AS9103B` / `SAE AS6500A` / `AS9145`, `SAE AS5553E` / `AS6174A` / `DFARS 252.246-7007/-7008`, `NIST SP 800-171` / `DFARS 252.204-7012`, `MIL-STD-2073-1E` / `MIL-STD-130N`, and `FAR 31.205-46`.
- **2.3 Non-Binding References:** *DoD Systems Engineering Guidebook (2022)*, *Mission Engineering Guide 2.0 (2023)*, *DoD Producibility & Manufacturability Guide (2024)*.

### 3.0 Task Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1)

##### 3.1.1 Base EMD — System Integration & Qualification Unit Build

The Contractor shall integrate all hardware, firmware, and embedded software subsystems into **[Qty: 6]** Production-Representative Qualification Units (QUs) conforming to the baselined CDR Developmental TDP (`DI-SESS-81002F`) and execute System Integration Laboratory (SIL) / Hardware-in-the-Loop (HIL) Mission Engineering Thread (MET) checkout prior to TRR.

##### 3.1.2 LRIP Option — FAI Hold Gate, PCA & Pilot Lot Delivery

Upon successful **PRR (MRL 8)** and written CO exercise of the LRIP Option (or proceed authorization):
- Manufacture LRIP Lot 1 Unit 1 on production tooling and complete `AS9102C` First Article Inspection/Test (DLV-04D, `DI-NDTI-82326`) prior to fabricating Units 2–[25] (**Mandatory Production Hold Gate** subject to the 10-day Buyer review clock in §3.5).
- Conduct a Buyer-witnessed **Physical Configuration Audit (PCA — MRL 9)** on as-built LRIP production hardware (DLV-03A, `DI-SESS-81022E`) to lock and deliver the final `MIL-STD-31000C` Level-3 Product TDP (DLV-03B, `DI-SESS-81000F`).
- Manufacture, acceptance-test (ATP), serialize, and deliver **[Qty: 25]** LRIP units with Acceptance Test Data & Certificates of Conformance via DD Form 250 / WAWF (DLV-04E, `DI-NDTI-80809B`, coded `Info` with DCMA/QAR acceptance).

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.3)

- **MOSA, ICWGs & Mission Threads (`10 U.S.C. § 4401`, `MEG 2.0`):** Maintain an **Open Systems Management Plan (OSMP, DLV-01B, `DI-MGMT-82099A`)** defining Key Interface Profiles (KIPs) and co-chair ICWGs maintaining **Unlimited-Rights ICDs (DLV-01C, `DI-SESS-81248B`)**. Maintain a bi-directional **RTVM (DLV-02A, `DI-MGMT-82133A`)** flowing down **Mission Outcome Success (MOS) → MOE → MOP/CTP** across external System-of-Systems nodes.
- **Digital Engineering (`DoDI 5000.97`):** Maintain continuous Government read-only access to the ASoT digital engineering repository linking requirements, 3D CAD, and verification telemetry.
- **Technical Reviews (TRPP) & RFA Closure Protocol:** Govern TRR, FCA, PRR, and PCA via a **TRPP (DLV-01A, `DI-SESS-82168`)** delivered ≥10 business days prior. Classify RFAs as **Critical (5-day disposition)**, **Major (10-day disposition)**, or **Minor**; gate exit requires **zero (0) open Critical RFAs** and written Government Review Chair closure concurrence in **Meeting Minutes (DLV-06C, `DI-ADMN-81250C`)**.
- **Configuration Management & Audits:** Enforce `EIA-649C` baseline control and an `AS9100D` QCP. Post-CDR Class I changes require formal **ECP (`DI-SESS-80639E`)** or **RFV (`DI-SESS-80640E`)** CCB approval. Conduct **FCA** on EMD QUs and **PCA** on LRIP production hardware (DLV-03A, `DI-SESS-81022E`), maintaining serialized **CSA (`DI-SESS-81253E`)**.

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.5 & 1.3)

- **Formal DVT, Environmental, EMI & Reliability Growth:** Deliver **Qualification Test Plans (DLV-02B, `DI-NDTI-80566A`)** and **Test Procedures (DLV-02C, `DI-NDTI-80603A`)** ≥15 business days prior to TRR. Execute `MIL-STD-810H`, `MIL-STD-461G`, Mission Thread, and **Reliability Growth Testing (DLV-02E, `DI-SESS-81628`)** (distinct from manufacturing ESS). Deliver signed **Qualification Test Reports (DLV-02D, `DI-NDTI-80809B`)** with raw CSV telemetry and 100% RTVM closure. Where M&S/SIL is credited for verification, deliver an empirically correlated **M&S V&V Report (`DI-MSSM-81752`)** per `DoDI 5000.61`.
- **Closed-Loop FRACAS:** Operate a closed-loop **FRACAS (DLV-02G, `DI-SESS-80255B`)** driving 100% of QU and LRIP anomalies to verified root cause and hardware/process corrective action.
- **Producibility, MRL 7→8→9 & `AS9102C` FAI:** Deliver a **`SAE AS6500A` Manufacturing Plan (DLV-04A, `DI-MGMT-81889B`)** with `AS9145` PFMEA/Control Plans, a **Producibility Analysis Report (DLV-04B, `DI-MGMT-80797A`)** defining **`AS9103B` Key Characteristics**, **MSA/Gage R&R (`P/T ≤ 0.25`)**, and **`Cpk ≥ 1.33`**, and staged **MRAs (DLV-04C, `DI-SESS-81974`)** validating MRL 7 (CDR) → **MRL 8 (PRR LRIP entry gate)** → MRL 9 (LRIP). Enforce sub-tier `AS9102C` FAI flowdown and Delta-FAI triggers (facility move, supplier/tooling/CNC/firmware change, or >12-month hiatus).

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration (WBS 1.3)

- **System Safety (`MIL-STD-882E`):** Deliver **SSHAR (DLV-02F, `DI-SAFT-80101D`)** and pre-test **Safety Assessment Report (SAR, `DI-SAFT-80102D`)** at least 15 business days prior to TRR certifying safety clearance for destructive/EMI testing.
- **Mishap Reporting, Environmental & HSI:** Notify the CO/COR within **8 hours** of injuries or major property damage ≥\$100k (≤2 bus. days minor, `DI-SAFT-81563`). Comply with OSHA, EPA/hazmat regulations, and `MIL-STD-1472H` human-factors maintainability standards.

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.4)

- **Governance Cadence & Meetings:** Deliver **Meeting Agendas (DLV-06B, `DI-ADMN-81249C`)** ≥5 bus. days prior and **Meeting Minutes & RFA Logs (DLV-06C, `DI-ADMN-81250C`)** ≤5 bus. days post for all TIMs, ICWGs, PMRs, and formal reviews.
- **CWBS, Tailored IPMDAR & Cost Reporting:** Maintain a `MIL-STD-881F` **CWBS & Dictionary (DLV-06A, `DI-MGMT-81334D`)** spanning EMD and LRIP uniformly, monthly **Tailored IPMDAR (DLV-06D, `DI-MGMT-81861D`, native `.mpp`/`.xml` IMS, narrative & SRA)**, and **FlexFile Cost & Hour Report (DLV-06E, `DI-FNCL-82162`)** where CSDR thresholds apply.
- **Bilateral Buyer Review Turnaround Clock:** The Buyer will provide consolidated written approval or specific defect comments (via Comment Resolution Matrix) on all Approval-coded (`A`) deliverables within **10 business days** of receipt; unilateral Buyer delays exceeding 10 business days entitle the Contractor to day-for-day schedule relief on affected critical-path milestones.

#### 3.6 Data Management, Repository Access (DAL) & Intellectual Property / Data Rights (GRID) (WBS 1.7)

- **Upfront Data Rights (`DFARS 252.227-7017` GRID):** Adjudicate all pre-award IP assertions at award and update at FCA/PCA confirming Unlimited Rights on external Form-Fit-Function ICDs and final Level-3 Product TDP deliverables. *(Government rights in part drawings do not convey rights to contractor manufacturing processes or tooling unless separately contracted).*
- **Data Accession List (DAL):** Maintain a monthly **DAL (`DI-MGMT-81453C`)** indexing internal engineering/manufacturing artifacts accessible within 5 business days of request (`DFARS 252.227-7027`).

#### 3.7 Security, Cybersecurity, OPSEC, DD 254 & Supply Chain Risk Management (WBS 1.3)

- **Cyber DT&E & Factory OT Assurance (`DoW Manual 5000.103`):** Execute iterative contractor Cyber DT&E on embedded firmware, Non-IP/embedded buses, and Cyber-EMSO interfaces using `DoDD 8140.01`-qualified testers prior to Government Acceptance Cyber T&E. Grant Government Cyber DT&E teams unobstructed physical/logical access to dev, **manufacturing**, test, and SIL/HIL environments; deliver attack-surface data, STIG/SwA outputs (`DI-MGMT-82002B`, DLV-05A), and track deficiencies in JDRS/eMASS.
- **CUI, DD 254, Counterfeit & SCRM:** Safeguard CUI per `NIST SP 800-171` / `DFARS 252.204-7012` (72-hour reporting) and any Section J DD Form 254. Enforce `SAE AS5553E` (electronics), `SAE AS6174A` (mechanical), `DFARS 252.246-7007/-7008`, GIDEP screening, and deliver a **SCRM Plan & Supply Chain Illumination (DLV-05B, `DI-MGMT-82256A`)** plus semi-annual **DMSMS Health Assessments (`DI-MGMT-82273`)**.

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.1 & 1.7)

- **3.8.1 Phase-In:** Align CDR TDP baseline, SIL/HIL readiness, and CWBS within 15 business days of award.
- **3.8.2 PHS&T, IUID & ST/STE:** Mark all LRIP units per `MIL-STD-130N` and package per `MIL-STD-2073-1E`; maintain a serialized Special Tooling/Test Equipment (`ST/STE`) ledger.
- **3.8.3 Operator & Maintainer Training — [RESERVED — Excluded from Base Contract]:** *Excluded unless activated via Option CLIN or bilateral CO modification.*
- **3.8.4 Initial Spares & Provisioning — [RESERVED — Excluded from Base Contract]:** *Excluded unless activated via Option CLIN or bilateral CO modification.*

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

- **GFP / GFI Accountability (`FAR 52.245-1`):** Inspect received Section J GFP/GFE (e.g., companion SoS test assets) within 10 business days and maintain custody/calibration per contract clauses. The Buyer will furnish host specs/ICDs, SIL companion interfaces, timely ITT/Cyber DT&E participation, and the 10-business-day review clock in §3.5.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

- **Site, Travel & Authority:** Primary execution at Contractor integration/manufacturing facilities with witnessed testing at designated test labs. Obtain written COR travel concurrence ≥5 bus. days prior per `FAR 31.205-46`/JTR. Enforce Contractor ID (`DFARS 211.106`), Non-Personal Services, CO-only modification authority, and ≤10-business-day Key Personnel backfill.

### 4.0 Performance Requirements Summary (PRS / SLA Matrix)

**[RESERVED — Not Applicable to Prescriptive SOW; Acceptance Governed by Section E & Appendix B]**

*This section number is intentionally reserved to preserve standard document numbering across SOW and PWS templates.*

### 5.0 Acronyms, Abbreviations & Definitions

| Acronym | Definition | Acronym | Definition |
| --- | --- | --- | --- |
| CSA | Configuration Status Accounting | MRL / MRA | Manufacturing Readiness Level / Assessment |
| CTP / MOE / MOP | Critical Technical Parameter / MOE / MOP | MSA | Measurement System Analysis (Gage R&R) |
| DT&E | Developmental Test & Evaluation | OSMP | Open Systems Management Plan |
| ECP / RFV | Engineering Change Proposal / Request for Variance | PCA / FCA | Physical / Functional Configuration Audit |
| FAI / FAT | First Article Inspection / First Article Test | PRR | Production Readiness Review |
| FRACAS | Failure Reporting, Analysis & Corrective Action | RFA | Request for Action |
| ICWG / ICD | Interface Control Working Group / Document | RTVM | Requirements Traceability Verification Matrix |
| IPMDAR | Integrated Program Mgmt Data & Analysis Report | SAR / SSHAR | Safety Assessment / System Safety Hazard Report |
| KC | Key Characteristic (`AS9103B`) | SIL / HIL | System / Hardware-in-the-Loop |
| LRIP | Low-Rate Initial Production | TDP | Technical Data Package (`MIL-STD-31000C`) |
| MET / MOS | Mission Engineering Thread / Mission Outcome Success | TRPP / TRR | Technical Review Presentation Pkg / Test Readiness |

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F` App B & K)

| WBS Code | Level | WBS Element Title (`MIL-STD-881F`) | SOW Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.0 | 1 | [System Name] Acquisition Program | All | All |
| 1.1 | 2 | Prime Mission Product (IAT&C, Qualification Units & LRIP Units) | 3.1, 3.8 | DLV-04D, DLV-04E |
| 1.3 | 2 | Systems Engineering (MOSA/ICWG, Producibility, Safety, HSI, Cyber & SCRM) | 3.2, 3.3, 3.4, 3.7 | DLV-01A–C, DLV-02F, DLV-04A–C, DLV-05A–B |
| 1.4 | 2 | Program Management (Reviews, CWBS, Tailored IPMDAR, Cost & Governance) | 3.5, 3.10 | DLV-06A–E |
| 1.5 | 2 | System Test & Evaluation (DT&E, Mission Threads/SIL, RGT, FRACAS, FCA/PCA) | 3.3 | DLV-02A–E, DLV-02G, DLV-03A |
| 1.7 | 2 | Data (Level-3 Product TDP, CSA, Data Rights/GRID & DAL) | 3.6, 3.8 | DLV-03B |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

| ID | Deliverable Title | Verified Active DID | WBS | SOW Ref | Due / Cadence | Appr. |
| --- | --- | --- | --- | --- | --- | --- |
| DLV-01A | Technical Review Presentation Package (TRPP — TRR/FCA/PRR/PCA) | DI-SESS-82168 | 1.3 | 3.2 | **10 bus. days prior** | A (10d) |
| DLV-01B | Open Systems Management Plan (OSMP — MOSA & KIPs) | DI-MGMT-82099A | 1.3 | 3.2 | Award +30d / PRR | A (10d) |
| DLV-01C | Interface Control Document (ICD — Unlimited Rights) | DI-SESS-81248B | 1.3 | 3.2 | CDR / FCA / PCA | A (10d) |
| DLV-02A | Requirements Traceability Verification Matrix (RTVM — MOS→CTP) | DI-MGMT-82133A | 1.5 | 3.2 | TRR / FCA | A (10d) |
| DLV-02B | Qualification & Cyber DT&E Test Plan | DI-NDTI-80566A | 1.5 | 3.3 | **TRR - 15 bus. days** | A (10d) |
| DLV-02C | Qualification Test Procedures | DI-NDTI-80603A | 1.5 | 3.3 | **TRR - 15 bus. days** | A (10d) |
| DLV-02D | Qualification & Cyber DT&E Test Report (Raw CSV Telemetry) | DI-NDTI-80809B | 1.5 | 3.3 | **FCA - 10 bus. days** | A (10d) |
| DLV-02E | Reliability Growth / RAM Test Report | DI-SESS-81628 | 1.5 | 3.3 | FCA - 10 bus. days | A (10d) |
| DLV-02F | System Safety Hazard Analysis (SSHAR) & Safety Assessment (SAR) | DI-SAFT-80101D / DI-SAFT-80102D | 1.3 | 3.4 | **TRR - 15 bus. days** | A (10d) |
| DLV-02G | Closed-Loop FRACAS / Failure Summary & Analysis Report | DI-SESS-80255B | 1.5 | 3.3 | Monthly (DVT & LRIP) | I |
| DLV-03A | Configuration Audit Summary Report & Cert (FCA on QUs; PCA on LRIP) | DI-SESS-81022E | 1.5 | 3.1, 3.2 | FCA / LRIP PCA +10d | A (10d) |
| DLV-03B | Final `MIL-STD-31000C` Level-3 Product TDP, CSA & DAL | DI-SESS-81000F / DI-SESS-81253E / DI-MGMT-81453C | 1.7 | 3.1, 3.6 | LRIP PCA +10d / M | A (10d) / I |
| DLV-04A | Manufacturing Plan (`SAE AS6500A` / PFMEA / Control Plans) | DI-MGMT-81889B | 1.3 | 3.3 | **PRR - 15 bus. days** | A (10d) |
| DLV-04B | Producibility Analysis Report (`AS9103B` KCs / Gage R&R / `Cpk`) | DI-MGMT-80797A | 1.3 | 3.3 | CDR / PRR - 15d | A (10d) |
| DLV-04C | Assessment of Manufacturing Risk & Readiness (MRL 7 → 8 → 9) | DI-SESS-81974 | 1.3 | 3.3 | CDR / PRR / LRIP | A (10d) |
| DLV-04D | `AS9102C` First Article Inspection & FAT Report (LRIP Lot 1 Hold Gate) | DI-NDTI-82326 | 1.1 | 3.1.2 | **Prior to Units 2–25** | A (10d) |
| DLV-04E | LRIP Acceptance Test Data & Certificate of Conformance (DD 250 / WAWF) | DI-NDTI-80809B | 1.1 | 3.1.2 | Per Unit Shipment | I (DCMA) |
| DLV-05A | Cybersecurity Implementation Plan & STIG/SwA Artifacts | DI-MGMT-82002B | 1.3 | 3.7 | TRR / PRR | A (10d) |
| DLV-05B | Supply Chain Risk Management (SCRM) & DMSMS Health Report | DI-MGMT-82256A / DI-MGMT-82273 | 1.3 | 3.7 | PRR / Semi-Annual | A (10d) / I |
| DLV-06A | Contract Work Breakdown Structure (CWBS) & Dictionary | DI-MGMT-81334D | 1.4 | 3.5 | Award +30d / AR | A (10d) |
| DLV-06B | Meeting Agenda (TIMs, ICWGs, Formal Reviews) | DI-ADMN-81249C | 1.4 | 3.5 | **5 bus. days prior** | I |
| DLV-06C | Meeting Minutes & Action Item / RFA Closure Log | DI-ADMN-81250C | 1.4 | 3.2, 3.5 | **5 bus. days post** | A (5d) |
| DLV-06D | Tailored IPMDAR (Native `.mpp`/`.xml` IMS, Narrative & SRA) | DI-MGMT-81861D | 1.4 | 3.5 | Monthly (5th Bus. Day) | I |
| DLV-06E | Cost & Hour Report (FlexFile — where CSDR applies) | DI-FNCL-82162 | 1.4 | 3.5 | Per CSDR Schedule | I |

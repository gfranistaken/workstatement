---
title: "Full-Scale System Integration, Qualification & LRIP — Statement of Work (SOW)"
shortTitle: "1.3 System Integration & LRIP (SOW)"
description: "Prescriptive EMD-through-LRIP SOW with correct PRR (MRL 8) → LRIP → FAI/PCA gate sequence, MEG 2.0 Mission Threads, MOSA, FRACAS/RGT, DoW Manual 5000.103 Cyber DT&E, and MIL-STD-881F WBS."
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
> **Practitioner Note:** Integrates the **DoD Producibility & Manufacturability Guide (2024)**, **DoD Systems Engineering Guidebook (2022)**, **Mission Engineering Guide 2.0 (2023)**, **DoW Manual 5000.103 (Feb 2026)**, and **MIL-STD-881F Appendix B/K**. Enforces the doctrinally correct acquisition gate sequence: **Base EMD (Integration → TRR → DVT/Cyber DT&E → FCA → PRR [MRL 8])** unlocks the **FFP LRIP Option (Lot 1 Unit 1 AS9102C FAI Hold Gate → PCA [MRL 9] locking the MIL-STD-31000C Level-3 Product TDP → LRIP Lot Delivery)**.
<!-- ws-meta-end -->

## STATEMENT OF WORK (SOW)

### Full-Scale System Integration, Qualification & Low-Rate Initial Production (LRIP)

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background and Scope

This Statement of Work (SOW) defines the systems engineering, Modular Open Systems Approach (MOSA), system-of-systems integration, formal developmental/qualification test and evaluation (DT&E), Cyber DT&E, Manufacturing Readiness Level (MRL 7→8→9) maturation, and Low-Rate Initial Production (LRIP) requirements for **[System Name]**. The contract is structured as a Base Engineering & Manufacturing Development (EMD) CLIN transitioning—strictly upon successful **Production Readiness Review (PRR / MRL 8)**—to a severable Firm-Fixed-Price (FFP) LRIP Option CLIN.

### 2.0 Applicable Documents

Documents listed below apply **solely to the exact sections and tailoring explicitly invoked in Section 3.0**:

| Standard / Policy | Tailored Application in Section 3.0 |
| --- | --- |
| [SPEC-SYS-001] / [ICD-SYS-002] | Authoritative System Performance Specification & External Interface Baselines |
| 10 U.S.C. § 4401 / DoDI 5000.88 | Statutory MOSA, Key Interface Profiles (KIPs) & Systems Engineering Governance |
| DoW Manual 5000.103 (Feb 2026) | Developmental Test & Evaluation (DT&E), Cyber DT&E, Non-IP/EMSO & Factory OT Cyber |
| MIL-STD-881F (Appendix B & K) | Product-Oriented Work Breakdown Structure (spanning EMD & LRIP uniformly) |
| MIL-STD-31000C / EIA-649C | Level-3 Product Technical Data Package (TDP) & Baseline Configuration Management |
| MIL-STD-810H (Methods 501.7, 502.7, 514.8, 516.8) | Environmental Qualification Testing |
| MIL-STD-461G (CE102, RE102, CS114, RS103) | Electromagnetic Interference / Compatibility (EMI/EMC) Qualification |
| MIL-STD-882E | System Safety Hazard Analysis (Cat I/II) & Pre-Test Safety Assessment (SAR) |
| AS9100D / AS9102C / AS9103B / SAE AS6500A | Aerospace QMS, First Article Inspection (FAI), Key Characteristics SPC & Mfg Planning |
| SAE AS5553E / SAE AS6174A / DFARS 252.246-7007/-7008 | Counterfeit Electronic & Mechanical Materiel Prevention & GIDEP Screening |

*(Non-binding engineering references: DoD Systems Engineering Guidebook [2022], Mission Engineering Guide 2.0 [2023], DoD Producibility & Manufacturability Guide [2024]).*

### 3.0 Requirements

#### 3.1 System Integration, Mission Threads & MOSA Baseline (WBS 1.1 & 1.3)

- **Production-Representative Integration:** Integrate all hardware, firmware, and embedded software subsystems into **[Qty: 6]** Production-Representative Qualification Units (QUs) conforming to the baselined Critical Design Review (CDR) Developmental TDP (`DI-SESS-81002F`).
- **MOSA & Interface Control (`10 U.S.C. § 4401`):** Maintain an **Open Systems Management Plan (OSMP, DLV-01B)** defining modular partitioning and Key Interface Profiles (KIPs), and co-chair **Interface Control Working Groups (ICWGs)** maintaining baselined **ICDs (DLV-01C)** with **Unlimited Rights** (`DFARS 252.227-7013/-7014`) adjudicated upfront via the signed pre-award GRID (`DFARS 252.227-7017`). *(Note: Government rights in part drawings do not automatically convey rights to contractor manufacturing tooling or processes unless separately contracted).*
- **Mission Engineering Thread Validation (`MEG 2.0`):** Maintain a bi-directional **Requirements Traceability Verification Matrix (RTVM, DLV-02A)** flowing down **Mission Outcome Success (MOS) → Measures of Effectiveness (MOE) → Measures of Performance (MOP) / Critical Technical Parameters (CTP)** across external companion System-of-Systems (SoS) nodes via System Integration Laboratory (SIL) / Hardware-in-the-Loop (HIL) Mission Engineering Threads (METs).

#### 3.2 Formal Qualification DT&E, Reliability Growth & Cyber DT&E (WBS 1.5)

- **TRR & Pre-Test Safety Clearance:** Deliver the **Qualification Test Plan (`DI-NDTI-80566A`, DLV-02B)** and **Test Procedures (`DI-NDTI-80603A`, DLV-02C)** at least **15 business days prior to TRR**, alongside a **TRPP (`DI-SESS-82168`, DLV-01A)** (**10 business days prior**) and a **MIL-STD-882E Safety Assessment Report (`DI-SAFT-80102D`, DLV-02F)** certifying pre-test safety clearance.
- **Environmental, EMI/EMC & Reliability Growth (Not ESS):** Upon written Buyer TRR exit authorization, execute full DVT/Qualification Testing (`MIL-STD-810H`, `MIL-STD-461G`, functional, and SoS Mission Thread tests) plus formal **Reliability Growth / RAM Testing (`DI-SESS-81628`, DLV-02E)**—distinct from manufacturing Environmental Stress Screening (ESS). Deliver the signed **Qualification Test Report (`DI-NDTI-80809B`, DLV-02D)** with raw unedited CSV telemetry and 100% RTVM closure.
- **Closed-Loop FRACAS / RCCA:** Operate a closed-loop **Failure Reporting, Analysis, and Corrective Action System (`DI-SESS-80255B`, DLV-02G)** across 100% of QU and LRIP anomalies, driving every test failure to verified root cause and hardware/process corrective action prior to FCA.
- **Cyber DT&E & Supply-Chain/OT Assurance (`DoW Manual 5000.103`):** Execute iterative contractor Cyber DT&E and regression testing on all embedded firmware, Non-IP/embedded buses, and integrated Cyber-EMSO interfaces using `DoDD 8140.01`-qualified personnel prior to Government Acceptance Cyber T&E. Grant Government Cyber DT&E teams unobstructed physical and logical access to development, **manufacturing**, test, and SIL/HIL environments; deliver attack-surface data, **Supply Chain Illumination (`DI-MGMT-82256A`, DLV-05B)**, STIG/SwA automated scan outputs (`DI-MGMT-82002B`, DLV-05A), and track deficiencies in JDRS/eMASS.

#### 3.3 Producibility Maturation, FCA & Pre-LRIP PRR Gate (WBS 1.3 & 1.5)

- **Producibility & Manufacturing Planning:** Mature a **Manufacturing Plan (`DI-MGMT-81889B`, DLV-04A)** aligned to `SAE AS6500A` and `AS9145` (PFMEA and Control Plans) and a **Producibility Analysis Report (`DI-MGMT-80797A`, DLV-04B)** defining **`AS9103B` Key Characteristics (KCs)**, **Measurement System Analysis / Gage R&R** (`P/T ≤ 0.25` max, `≤ 0.10` goal per `AS13003`), and **`Cpk ≥ 1.33`** process capability targets.
- **Functional Configuration Audit (FCA):** Upon DVT/Qualification completion on EMD Qualification Units, host a Buyer-witnessed **FCA** verifying 100% RTVM requirement closure and deliver the **FCA Audit Summary Report (`DI-SESS-81022E`, DLV-03A)**.
- **Production Readiness Review (PRR — MRL 8 LRIP Entry Gate):** Prior to and as a strict **condition precedent** for Contracting Officer exercise of the LRIP Option CLIN, complete a formal **PRR** backed by a **Manufacturing Risk & Readiness Assessment (`DI-SESS-81974`, DLV-04C)** verifying **MRL 8** maturity (progressing from MRL 7 at CDR), supplier readiness, counterfeit/DMSMS controls (`SAE AS5553E`, `SAE AS6174A`, `DI-MGMT-82273`), and factory OT cyber security.

#### 3.4 LRIP Option: FAI Hold Gate, PCA Product Baseline & Lot Delivery (WBS 1.1 & 1.7)

- **AS9102C First Article Inspection & Mandatory Production Hold Gate:** Upon written CO exercise of the LRIP Option CLIN, manufacture LRIP Lot 1 Unit 1 on production tooling and execute full **`AS9102C` Forms 1–3 First Article Inspection & First Article Test (`DI-NDTI-82326`, DLV-04D)** including sub-tier detail/sub-assembly FAI flowdown. **Mandatory Production Hold:** Fabrication of LRIP Units 2–[25] prior to written Buyer approval of the FAI/FAT Report is strictly at the Contractor's sole financial risk *(subject to the 10-business-day Buyer review SLA in §3.5)*. Facility moves, major sub-tier swaps, tooling/CNC/firmware changes, or a >12-month hiatus trigger a mandatory **Delta-FAI**.
- **Physical Configuration Audit (PCA — MRL 9) & Final Product TDP:** Conduct a Buyer-witnessed **PCA** on as-built **LRIP production hardware** (validating actual production tooling and processes, never EMD lab units) to lock the Product Baseline (`DI-SESS-81022E`, DLV-03A; `DI-SESS-81253E` CSA). Deliver the final **`MIL-STD-31000C` Level-3 Product TDP (`DI-SESS-81000F`, DLV-03B)** in native editable 3D CAD (STEP AP242 + native), schematics, indented BOM, and firmware build scripts.
- **LRIP Acceptance & Delivery:** Mature production processes to **MRL 9** (`DI-SESS-81974`), execute Acceptance Test Procedures (ATP) on **[Qty: 25]** LRIP units, and deliver serialized units with **Acceptance Test Data & Certificates of Conformance (DLV-04E)** submitted via DD Form 250 / WAWF (coded `Info` with DCMA/QAR acceptance to avoid per-unit approval bottlenecks).

#### 3.5 Technical Reviews, RFA Protocol, Configuration Control & Bilateral Governance (WBS 1.4)

- **Technical Reviews & RFA Closure:** Govern TRR, FCA, PRR, and PCA via a **TRPP (`DI-SESS-82168`, DLV-01A)** (T-10 bus. days), **Meeting Agendas (`DI-ADMN-81249C`, DLV-06B)** (T-5 bus. days), and **Meeting Minutes & RFA Log (`DI-ADMN-81250C`, DLV-06C)** (T+5 bus. days). Classify RFAs as Critical (5-day disposition), Major (10-day disposition), or Minor; review exit requires **zero (0) open Critical RFAs** and written closure concurrence by the **Government Technical Review Chair**.
- **Post-CDR Configuration Control:** Submit any Class I change affecting form, fit, function, safety, interfaces, cost, or schedule via formal **ECP (`DI-SESS-80639E`)** or **RFV (`DI-SESS-80640E`)** for Government CCB approval prior to implementation.
- **CWBS, Tailored IPMDAR & Cost Reporting:** Deliver a `MIL-STD-881F` **CWBS & Dictionary (`DI-MGMT-81334D`, DLV-06A)** spanning both EMD and LRIP, monthly **Tailored IPMDAR (`DI-MGMT-81861D`, DLV-06D)** (native `.mpp`/`.xml` IMS, critical-path variance narrative, and Schedule Risk Assessment), and **FlexFile Cost & Hour Report (`DI-FNCL-82162`, DLV-06E)** where CSDR thresholds apply.
- **Bilateral Buyer Review Turnaround Clock:** The Buyer shall provide consolidated written approval or specific defect comments (via Comment Resolution Matrix) on all Approval-coded (`A`) deliverables within **10 business days** of receipt. Unilateral Buyer review delays exceeding 10 business days shall entitle the Contractor to day-for-day schedule relief on affected critical-path milestones.

### 4.0 Acronyms

| Acronym | Definition | Acronym | Definition |
| --- | --- | --- | --- |
| CSA | Configuration Status Accounting | MRL / MRA | Manufacturing Readiness Level / Assessment |
| CTP / MOE / MOP | Critical Technical Parameter / Measure of Effectiveness / Performance | MSA | Measurement System Analysis (Gage R&R) |
| DT&E | Developmental Test & Evaluation | OSMP | Open Systems Management Plan |
| ECP / RFV | Engineering Change Proposal / Request for Variance | PCA / FCA | Physical / Functional Configuration Audit |
| FAI / FAT | First Article Inspection / First Article Test | PRR | Production Readiness Review |
| FRACAS | Failure Reporting, Analysis & Corrective Action System | RFA | Request for Action |
| ICWG / ICD | Interface Control Working Group / Document | RTVM | Requirements Traceability Verification Matrix |
| IPMDAR | Integrated Program Management Data & Analysis Report | SAR | Safety Assessment Report (`MIL-STD-882E`) |
| KC | Key Characteristic (`AS9103B`) | SIL / HIL | System / Hardware-in-the-Loop |
| LRIP | Low-Rate Initial Production | TDP | Technical Data Package (`MIL-STD-31000C`) |
| MET / MOS | Mission Engineering Thread / Mission Outcome Success | TRPP / TRR | Technical Review Presentation Package / Test Readiness Review |

### 5.0 Synchronized `MIL-STD-881F` WBS & CDRL Matrix

#### 5.1 Aligned Product-Oriented WBS (`MIL-STD-881F` Appendix B & K)

*(Same product-oriented CWBS spans Base EMD and LRIP Option uniformly—no illegal phase or audit buckets).*

| WBS Code | Level | WBS Element Title (`MIL-STD-881F`) | SOW Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.0 | 1 | [System Name] Acquisition Program | All | All |
| 1.1 | 2 | Prime Mission Product (Integration, Assembly, Test & Checkout [IAT&C], QUs & LRIP Units) | 3.1, 3.4 | DLV-04D, DLV-04E |
| 1.3 | 2 | Systems Engineering (Core SE, MOSA/ICWG, Producibility/Mfg Eng, Safety & Cyber SE) | 3.1, 3.2, 3.3 | DLV-01A–C, DLV-02F, DLV-04A–C, DLV-05A–B |
| 1.4 | 2 | Program Management (Technical Reviews, CWBS, Tailored IPMDAR & Cost Controls) | 3.5 | DLV-06A–E |
| 1.5 | 2 | System Test & Evaluation (DT&E, Mission Threads/SIL, RGT, FRACAS, Cyber DT&E & FCA/PCA) | 3.2, 3.3, 3.4 | DLV-02A–E, DLV-02G, DLV-03A |
| 1.7 | 2 | Data (Level-3 Product TDP, CSA, Data Rights/GRID & DAL) | 3.4, 3.5 | DLV-03B |

#### 5.2 Master Deliverables Matrix (Verified Active ASSIST DIDs)

| ID | Deliverable Title | Verified Active DID | WBS | SOW Ref | Due / Cadence | Appr. |
| --- | --- | --- | --- | --- | --- | --- |
| DLV-01A | Technical Review Presentation Package (TRPP — TRR/FCA/PRR/PCA) | DI-SESS-82168 | 1.3 | 3.2, 3.5 | **10 bus. days prior** | A (10d) |
| DLV-01B | Open Systems Management Plan (OSMP — MOSA & KIPs) | DI-MGMT-82099A | 1.3 | 3.1 | Award +30d / PRR | A (10d) |
| DLV-01C | Interface Control Document (ICD — Unlimited Rights) | DI-SESS-81248B | 1.3 | 3.1 | CDR / FCA / PCA | A (10d) |
| DLV-02A | Requirements Traceability Verification Matrix (RTVM — MOS→CTP) | DI-MGMT-82133A | 1.5 | 3.1, 3.3 | TRR / FCA | A (10d) |
| DLV-02B | Qualification & Cyber DT&E Test Plan | DI-NDTI-80566A | 1.5 | 3.2 | **TRR - 15 bus. days** | A (10d) |
| DLV-02C | Qualification Test Procedures | DI-NDTI-80603A | 1.5 | 3.2 | **TRR - 15 bus. days** | A (10d) |
| DLV-02D | Qualification & Cyber DT&E Test Report (with Raw CSV Telemetry) | DI-NDTI-80809B | 1.5 | 3.2 | **FCA - 10 bus. days** | A (10d) |
| DLV-02E | Reliability Growth / RAM Test Report | DI-SESS-81628 | 1.5 | 3.2 | FCA - 10 bus. days | A (10d) |
| DLV-02F | System Safety Hazard Analysis (SSHAR) & Safety Assessment Report (SAR) | DI-SAFT-80101D / DI-SAFT-80102D | 1.3 | 3.2 | **TRR - 15 bus. days** | A (10d) |
| DLV-02G | Closed-Loop FRACAS / Failure Summary & Analysis Report | DI-SESS-80255B | 1.5 | 3.2 | Monthly (DVT & LRIP) | I |
| DLV-03A | Configuration Audit Summary Report & Cert (FCA on QUs; PCA on LRIP) | DI-SESS-81022E | 1.5 | 3.3, 3.4 | FCA / LRIP PCA +10d | A (10d) |
| DLV-03B | Final `MIL-STD-31000C` Level-3 Product TDP & CSA | DI-SESS-81000F / DI-SESS-81253E | 1.7 | 3.4 | LRIP PCA +10d | A (10d) |
| DLV-04A | Manufacturing Plan (`SAE AS6500A` / PFMEA / Control Plans) | DI-MGMT-81889B | 1.3 | 3.3 | **PRR - 15 bus. days** | A (10d) |
| DLV-04B | Producibility Analysis Report (`AS9103B` KCs / Gage R&R / `Cpk`) | DI-MGMT-80797A | 1.3 | 3.3 | CDR / PRR - 15d | A (10d) |
| DLV-04C | Assessment of Manufacturing Risk & Readiness (MRL 7 → 8 → 9) | DI-SESS-81974 | 1.3 | 3.3, 3.4 | CDR / PRR / LRIP | A (10d) |
| DLV-04D | `AS9102C` First Article Inspection & FAT Report (LRIP Lot 1 Hold Gate) | DI-NDTI-82326 | 1.1 | 3.4 | **Prior to Units 2–25** | A (10d) |
| DLV-04E | LRIP Acceptance Test Data & Certificate of Conformance (DD 250 / WAWF) | DI-NDTI-80809B | 1.1 | 3.4 | Per Unit Shipment | I (DCMA) |
| DLV-05A | Cybersecurity Implementation Plan & STIG/SwA Artifacts | DI-MGMT-82002B | 1.3 | 3.2 | TRR / PRR | A (10d) |
| DLV-05B | Supply Chain Risk Management (SCRM) & DMSMS Health Report | DI-MGMT-82256A / DI-MGMT-82273 | 1.3 | 3.2, 3.3 | PRR / Semi-Annual | A (10d) / I |
| DLV-06A | Contract Work Breakdown Structure (CWBS) & Dictionary | DI-MGMT-81334D | 1.4 | 3.5 | Award +30d / AR | A (10d) |
| DLV-06B | Meeting Agenda (TIMs, ICWGs, Formal Reviews) | DI-ADMN-81249C | 1.4 | 3.5 | **5 bus. days prior** | I |
| DLV-06C | Meeting Minutes & Action Item / RFA Closure Log | DI-ADMN-81250C | 1.4 | 3.5 | **5 bus. days post** | A (5d) |
| DLV-06D | Tailored IPMDAR (Native `.mpp`/`.xml` IMS, Narrative & SRA) | DI-MGMT-81861D | 1.4 | 3.5 | Monthly (5th Bus. Day) | I |
| DLV-06E | Cost & Hour Report (FlexFile — where CSDR applies) | DI-FNCL-82162 | 1.4 | 3.5 | Per CSDR Schedule | I |

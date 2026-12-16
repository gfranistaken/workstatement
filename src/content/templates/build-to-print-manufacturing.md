---
title: "Full-Rate Build-to-Print Manufacturing — Statement of Work (SOW)"
shortTitle: "1.4 Build-to-Print Manufacturing (SOW)"
description: "Canonical 3.1–3.10 configuration-locked FRP build-to-print SOW with 30-day TDP Verification Gate, FAR 52.209-3 AS9102C FAI Hold Gate + 10-day Buyer SLA, MIL-STD-1916, AS9103B Gage R&R/Cpk, AS5553E/AS6174A counterfeit & GIDEP, and ST/STE governance."
archetypeCode: "1.4"
category: "Hardware Engineering & Systems Development"
format: "SOW"
groupSlug: "build-to-print-manufacturing"
contractTypes: "Firm-Fixed-Price (FFP) Production Lots"
typicalLength: "10–14 pages"
hasWbs: true
hasDeliverables: true
hasPrs: false
order: 11
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)**. Enforces a **30-day Post-Award TDP Verification Gate**, **FAR 52.209-3 `AS9102C` FAI Production Hold Gate** paired with a **bilateral 10-business-day Buyer approval clock**, **`MIL-STD-1916`**, **`AS9103B` + MSA/Gage R&R (`P/T ≤ 0.25`)**, **`SAE AS5553E`/`AS6174A` + GIDEP**, and **`ST/STE` ownership/buyout rights**.
<!-- ws-meta-end -->

## STATEMENT OF WORK (SOW)

### Full-Rate Build-to-Print Manufacturing & Lot Acceptance

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

[Sponsoring Organization] requires repeatable, configuration-locked full-rate production of **[Item Name, Part Number(s), Revision Level]** against a validated `MIL-STD-31000C` Level-3 Product TDP.

#### 1.2 Scope & Operational Boundaries

The Contractor shall perform turnkey build-to-print procurement, manufacturing, assembly, inspection, Contractor First Article Inspection/Testing (`FAR 52.209-3`), Lot Acceptance Testing (LAT), IUID serialization, packaging, and delivery of **[Base Quantity + Option Quantities]** conforming units strictly per the Government-furnished TDP.

#### 1.3 Production Gate & Lot Structure

Execution progresses through: (1) **30-Day Post-Award TDP Verification Gate**, (2) **Production Readiness Review (PRR)**, (3) **`AS9102C` FAI/FAT Mandatory Production Hold Gate**, and (4) **Full-Rate Production Lot Deliveries** (with optional follow-on production lot CLINs).

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents listed below apply **solely to the extent explicitly invoked in Section 3.0**. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Baseline (Sec. J):** `MIL-STD-31000C` Product-Level TDP `[TDP-ID, Rev X]`, Indented BOM `[BOM-ID]`, Acceptance Test Specification `[ATS-ID]`.
- **2.2 Mandatory Tailored Standards:** `AS9100D` (Prime) / `AS9003` (Sub-Tier Build-to-Print), `AS9102C` & `FAR 52.209-3`, `MIL-STD-1916` & `SAE AS9138`, `AS9103B` & `SAE AS13003` / `ASME B89.7.3.1`, `SAE AS6500A` & `AS9145`, `ISO/IEC 17025` / `ANSI Z540.3` & `MIL-A-70625A`, `SAE AS5553E` & `SAE AS6174A` (`DFARS 252.246-7007/-7008`), `IPC-A-610` / `J-STD-001 Class 3`, `NIST SP 800-171` / `DFARS 252.204-7012`, `MIL-STD-130N` & `MIL-STD-2073-1E`, `OSHA 29 CFR 1910`, and `MIL-STD-881F` (App B & K).
- **2.3 Non-Binding Reference:** *DoD Producibility & Manufacturability Guide (2024)*.

### 3.0 Task Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1)

- **Strict Build-to-Print Fabrication:** Manufacture, assemble, acceptance-test (100% End-of-Line ATP), serialize, and deliver **[Qty]** conforming units strictly to baselined TDP revisions.
- **First Article Build & Mandatory Production Hold Gate:** Fabricate **[Qty: 3–5]** First Article units on exact production tooling, sub-tier suppliers, and manufacturing processes. Fabrication of Full-Rate Production (FRP) lots prior to written Buyer approval of `DLV-MFG-03B` (`DI-NDTI-82326`) is strictly at the Contractor's sole financial risk *(subject to the bilateral 10-business-day Buyer approval clock in §3.5)*.

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.3)

- **30-Day Post-Award TDP Verification Gate:** Within **30 calendar days of award** (prior to bulk material buy), audit the Government-furnished TDP, GD&T/PMI (`ASME Y14.5`/`Y14.41`), and BOM for completeness or drawing conflicts, delivering a **TDP Verification & Producibility Feedback Report (DLV-MFG-01A, `DI-MISC-80508B`)** without authorizing unilateral design drift.
- **Zero Class I Authority & MRB Lock:** **Zero (0) part substitutions, material swaps, PCB/CAM edits, or dimensional changes** are permitted without written CO/CCB approval. Contractor holds **zero Class I ECP approval authority** and **zero unilateral "Use-As-Is" / "Repair" MRB authority**; submit Class I proposals or VECPs (`FAR 52.248-1`) via **ECP (`DI-SESS-80639E`)** or **RFV (`DI-SESS-80640E`, DLV-MFG-01B)**. Maintain serialized **CSA (`DI-SESS-81253E`)**.
- **72-Hour Post-Delivery Defect Alert (`DFARS 252.246-7003`):** Notify the PCO and DCMA QAR within **72 hours** of discovering suspect or non-conforming materiel affecting delivered lots per `DFARS 252.246-7003` (*Notification of Potential Safety Issues*).
- **Contractor QMS & PRR:** Maintain `AS9100D` (`AS9003` sub-tier flowdown) and deliver a **`SAE AS6500A` Manufacturing Plan (DLV-MFG-02A, `DI-MGMT-81889B`)** and **Quality Program Plan (DLV-MFG-02B, `DI-QCIC-81722`)** ≥10 bus. days prior to PRR detailing PFMEA/Control Plans (`AS9145`) and validated automated test equipment (`MIL-A-70625A`).

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.5 & 1.3)

- **`AS9102C` FAI / FAT Execution (`FAR 52.209-3`):** Deliver **FAT-IPP (DLV-MFG-03A, `DI-NDTI-82327`)** ≥20 bus. days pre-FAT and provide ≥15 bus. days advance witness notice. Execute 100% ballooned `AS9102C` Forms 1–3 verification (with sub-tier FAI flowdown and loaded firmware checksums) plus functional/environmental FAT (**DLV-MFG-03B**, `DI-NDTI-82326`). Facility moves, major sub-tier swaps, OCM die shrinks, tooling/CNC/firmware edits, or >12-month hiatus trigger a mandatory **Delta-FAI**.
- **MSA / Gage R&R & `AS9103B` SPC (`Cpk ≥ 1.33`):** Validate Key Characteristic gages via **MSA / Gage R&R (`SAE AS13003`, `P/T ≤ 0.25`)** prior to SPC reliance. Track initial `Pp/Ppk` (`≥ 1.67 / 1.33`) and ongoing **`Cpk ≥ 1.33`**, reported monthly via **MQASR (DLV-MFG-04A, `DI-QCIC-82323A`)**. Any KC < `Cpk 1.33` triggers immediate 100% containment and 8D RCCA (`DI-SESS-80255B`).
- **Homogeneous Production Lots & `MIL-STD-1916` LAT:** Execute 100% End-of-Line ATP plus **`MIL-STD-1916`** / destructive **Lot Acceptance Testing (DLV-MFG-06A, `DI-NDTI-80809B`)** on homogeneous raw-material heat/date-code lots. Failed LAT lots trigger immediate quarantine, 100% screening/8D RCCA, and re-qualification at Contractor cost.

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration (WBS 1.3)

- **Factory Safety & Environmental Compliance:** Maintain OSHA (`29 CFR 1910`), EPA/hazmat disposal, and ESD/workmanship (`IPC-A-610`/`J-STD-001 Class 3`) compliance across all manufacturing lines; notify CO/COR within 8 hours of any reportable facility mishap impacting Government property or personnel.

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.4)

- **Production Line of Balance (LOB) & Reviews:** Deliver monthly **Production Line of Balance Status (DLV-MFG-04B, `DI-MGMT-80034`)** tracking cumulative planned vs. actual deliveries, sub-tier receipts, and bottleneck recovery plans, reviewed at monthly production syncs.
- **Bilateral Buyer Review Turnaround Clock:** The Buyer will issue written approval or consolidated defect comments on `DLV-MFG-03B` (FAI/FAT Hold Gate) and all other Approval-coded (`A`) deliverables within **10 business days** of receipt; unilateral Buyer delays beyond 10 business days grant day-for-day delivery schedule relief.

#### 3.6 Data Management, Repository Access (DAL) & Intellectual Property / Data Rights (GRID) (WBS 1.7)

- **Data Accession List (DAL) & Tooling Data Rights:** Maintain a quarterly **DAL (DLV-MFG-06C, `DI-MGMT-81453C`)** providing 5-business-day access to ST/STE calibration logs, raw inspection data, and serialized lot genealogy (`DFARS 252.227-7027`). All as-built CSA, LAT, and FAI data are delivered with Unlimited Rights.

#### 3.7 Security, Cybersecurity, OPSEC, DD 254 & Supply Chain Risk Management (WBS 1.3)

- **Dual Electronic & Mechanical Counterfeit Control + GIDEP:** Deliver a **Counterfeit Prevention Plan (DLV-MFG-05A, `DI-MISC-81832`)** enforcing **`SAE AS5553E`** (electronics), **`SAE AS6174A`** (mechanical/metals), `DFARS 252.246-7007/-7008` authorized sourcing, and 30-day **GIDEP Alert/Response (`DI-QCIC-80126B`)** screening.
- **CUI TDP Protection, SCRM & Factory OT Integrity (`DoW Manual 5000.103`):** Safeguard CUI TDPs per `NIST SP 800-171` / `DFARS 252.204-7012` (72-hour reporting) and any Section J DD Form 254. Maintain a **SCRM Plan (DLV-MFG-05C, `DI-MGMT-82256A`)** covering sub-tier illumination, FOCI/Section 889 vetting, and cryptographic checksum verification of CAM/CNC files and loaded firmware images.

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.1 & 1.8)

- **3.8.1 Special Tooling / Test Equipment (`ST/STE`) Governance (`FAR 52.245-1`):** Maintain a serialized ST/STE Asset Ledger specifying Government vs. Contractor title, end-of-contract Government buyout rights, `ISO 17025` calibration, and post-FAI configuration lock.
- **3.8.2 DMSMS, IUID & Preservation/Delivery:** Deliver semi-annual **DMSMS Health Assessments (DLV-MFG-05B, `DI-MGMT-82273`)** covering both the product BOM and factory ST/STE. Permanently mark every unit per `MIL-STD-130N` (`DI-MGMT-81804A`), package per `MIL-STD-2073-1E` (`DI-PACK-80120D`), and ship with signed CoC (`FAR 52.246-15`), As-Built CSA (`DI-SESS-81253E`), and DD Form 250 / WAWF Receiving Report (**DLV-MFG-06B**).
- **3.8.3 Operator & Maintainer Training — [RESERVED — Excluded from Base Contract]:** *Excluded from build-to-print production scope.*
- **3.8.4 Transition-Out:** Upon contract completion, transfer Government-owned/bought-out ST/STE, final CSA lot genealogy, and archived FAI/LAT records within 30 calendar days.

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

- **GFP / GFI Accountability (`FAR 52.245-1`):** Inspect Government-furnished TDP (`GFI`) and any Section J GFP tooling/test fixtures within 10 business days of receipt and maintain custody/calibration per contract clauses. The Buyer will adjudicate §3.2 TDP feedback, provide DCMA/QAR witness attendance, and honor the 10-business-day FAI approval clock in §3.5.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

- **Facility, Access & Authority:** Production executes at Contractor's `AS9100D`-certified facility with unrestricted DCMA/Buyer QAR inspection access during normal operating hours. Enforce Contractor ID, Non-Personal Services, CO-only modification authority, and ≥10-business-day notice prior to replacing Quality or Manufacturing Engineering Leads.

### 4.0 Performance Requirements Summary (PRS / SLA Matrix)

**[RESERVED — Not Applicable to Prescriptive SOW; Acceptance Governed by Section E & Appendix B]**

*This section number is intentionally reserved to preserve standard document numbering across SOW and PWS templates.*

### 5.0 Acronyms, Abbreviations & Definitions

| Acronym | Definition | Acronym | Definition |
| --- | --- | --- | --- |
| ATP / ATS | Acceptance Test Procedure / Specification | LAT | Lot Acceptance Testing |
| CoC | Certificate of Conformance | LOB | Line of Balance |
| CSA | Configuration Status Accounting | MQASR | Manufacturing & Quality Assurance Status Report |
| DMSMS | Diminishing Mfg Sources & Material Shortages | MRB | Material Review Board |
| ECP / RFV | Engineering Change Proposal / Request for Variance | MSA | Measurement System Analysis (Gage R&R) |
| FAI / FAT | First Article Inspection / First Article Test | PFMEA | Process Failure Mode & Effects Analysis |
| FPY | First Pass Yield | PRR | Production Readiness Review |
| GIDEP | Government-Industry Data Exchange Program | RCCA | Root Cause & Corrective Action |
| IUID | Item Unique Identification (`MIL-STD-130N`) | SPC | Statistical Process Control (`AS9103B`) |
| KC | Key Characteristic | ST / STE | Special Tooling / Special Test Equipment |

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F` App B & K)

| WBS Code | Level | WBS Element Title (`MIL-STD-881F`) | SOW Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.0 | 1 | [Hardware Item] Full-Rate Production Program | All | All |
| 1.1 | 2 | Prime Mission Product (Fabrication, Assembly, FAT/FAI Units, ATP & Delivery) | 3.1, 3.8 | DLV-MFG-03B, DLV-MFG-06B |
| 1.3 | 2 | Systems / Manufacturing Eng. (TDP Audit, CM, Producibility, SPC, Safety & SCRM) | 3.2, 3.3, 3.4, 3.7 | DLV-MFG-01A–B, 02A–B, 04A, 05A–C |
| 1.4 | 2 | Program Management (Production LOB, Sub-Tier Supply & Governance) | 3.5, 3.10 | DLV-MFG-04B |
| 1.5 | 2 | System Test & Evaluation (FAT Plan/Witnessing & Lot Acceptance Testing [LAT]) | 3.3 | DLV-MFG-03A, DLV-MFG-06A |
| 1.7 | 2 | Data (As-Built CSA Genealogy, IUID/Packaging Data & DAL) | 3.6, 3.8 | DLV-MFG-06B, DLV-MFG-06C |
| 1.8 | 2 | Peculiar Support Equipment / Special Tooling & Test Equipment (`ST/STE`) | 3.8.1 | DLV-MFG-06C |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

| ID | Deliverable Title | Verified Active DID | WBS | SOW Ref | Milestone / Cadence | Appr. |
| --- | --- | --- | --- | --- | --- | --- |
| DLV-MFG-01A | Post-Award TDP, GD&T & BOM Verification Feedback Report | DI-MISC-80508B | 1.3 | 3.2 | **Award + 30 cal. days** | A (10d) |
| DLV-MFG-01B | Engineering Change Proposal (ECP) / Request for Variance (RFV) | DI-SESS-80639E / DI-SESS-80640E | 1.3 | 3.2 | Event-Driven (Pre-Change) | A (10d) |
| DLV-MFG-02A | Manufacturing Plan (`SAE AS6500A`, PFMEA, Control Plans & ST/STE) | DI-MGMT-81889B | 1.3 | 3.2 | **10 bus. days pre-PRR** | A (10d) |
| DLV-MFG-02B | Quality Program Plan (`AS9100D` / `MIL-STD-1916` / `AS9003`) | DI-QCIC-81722 | 1.3 | 3.2 | 10 bus. days pre-PRR | A (10d) |
| DLV-MFG-03A | First Article Test / Inspection Plan & Procedures (FAT-IPP) | DI-NDTI-82327 | 1.5 | 3.3 | **20 bus. days pre-FAT** | A (10d) |
| DLV-MFG-03B | `AS9102C` First Article Inspection (FAI) & FAT Report (Hold Gate) | DI-NDTI-82326 | 1.1 | 3.1, 3.3 | **Pre-FRP Hold Gate** | A (10d) |
| DLV-MFG-04A | Manufacturing & Quality Assurance Status Report (MQASR — FPY/SPC/MSA) | DI-QCIC-82323A | 1.3 | 3.3 | Monthly (5th Bus. Day) | I |
| DLV-MFG-04B | Production Line of Balance (LOB) Status Report | DI-MGMT-80034 | 1.4 | 3.5 | Monthly (5th Bus. Day) | I |
| DLV-MFG-05A | Counterfeit Prevention Plan (`AS5553E`/`AS6174A`) & GIDEP Response | DI-MISC-81832 / DI-QCIC-80126B | 1.3 | 3.7 | Pre-PRR / 30d GIDEP | A (10d) / I |
| DLV-MFG-05B | DMSMS Health Assessment Report (BOM & Factory ST/STE) | DI-MGMT-82273 | 1.3 | 3.8.2 | Semi-Annual | I |
| DLV-MFG-05C | Supply Chain Risk Management (SCRM) Plan (Illumination & OT) | DI-MGMT-82256A | 1.3 | 3.7 | Pre-PRR / Annual | A (10d) |
| DLV-MFG-06A | Lot Acceptance Test (LAT) & Closed-Loop 8D RCCA Report | DI-NDTI-80809B / DI-SESS-80255B | 1.5 | 3.3 | Per Production Lot / Event | A (5d) / I |
| DLV-MFG-06B | CoC, As-Built CSA Genealogy, IUID & Packaging Data (DD 250 / WAWF) | DI-SESS-81253E / DI-MGMT-81804A / DI-PACK-80120D | 1.1 | 3.8.2 | Every Shipment | I (DCMA) |
| DLV-MFG-06C | Data Accession List (ST/STE Ledger, Calibration Certs & Raw Logs) | DI-MGMT-81453C | 1.7 | 3.6 | Quarterly (5d access) | I |

---
title: "Full-Rate Build-to-Print Manufacturing — Statement of Work (SOW)"
shortTitle: "1.4 Build-to-Print Manufacturing (SOW)"
description: "Strict configuration-locked FRP build-to-print SOW with 30-day TDP Verification Gate, FAR 52.209-3 AS9102C FAI Hold Gate + 10-day Buyer SLA, MIL-STD-1916, AS9103B Gage R&R/Cpk, AS5553E/AS6174A counterfeit & GIDEP, and ST/STE governance."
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
> **Practitioner Note:** Aligned to the **DoD Producibility & Manufacturability Guide (2024)**, **DoW Manual 5000.103 (Feb 2026)**, **MIL-STD-31000C**, **MIL-STD-1916**, **AS9102C**, **AS9103B**, **SAE AS5553E / AS6174A**, and **MIL-STD-881F Appendix B/K**. Fixes common build-to-print contract traps: adds a **30-day Post-Award TDP Verification Gate** before bulk material buy, pairs the **FAR 52.209-3 FAI Production Hold Gate** with a **bilateral 10-business-day Buyer approval clock**, replaces superseded `ANSI/ASQ Z1.4` and misapplied `DI-MGMT-80258` with `MIL-STD-1916` and verified `DI-QCIC-82323A` (MQASR) + `DI-MGMT-80034` (LOB), and locks down Special Tooling/Test Equipment (`ST/STE`) ownership.
<!-- ws-meta-end -->

## STATEMENT OF WORK (SOW)

### Full-Rate Build-to-Print Manufacturing & Lot Acceptance

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background and Scope

[Sponsoring Organization] requires turnkey build-to-print procurement, manufacturing, assembly, inspection, Contractor-executed First Article Inspection/Testing (`FAR 52.209-3`), Lot Acceptance Testing (LAT), IUID serialization, and delivery of **[Item Name, Part Number(s), Revision Level]** strictly in accordance with the Government-furnished `MIL-STD-31000C` Level-3 Product Technical Data Package (TDP). The Contractor shall furnish all certified raw materials, electronic/mechanical components, calibrated inspection equipment, and facilities required to manufacture and deliver **[Base Quantity + Option Quantities]** conforming units.

### 2.0 Applicable Manufacturing, Quality & Supply-Chain Standards

Documents listed below apply **solely to the extent explicitly invoked in Section 3.0**:

| Standard / Clause | Tailored Application in Section 3.0 |
| --- | --- |
| Product-Level TDP `[TDP-ID, Rev X]` & `[ATS-ID]` | Authoritative build-to-print geometry, BOM, and Acceptance Test Specification |
| AS9100D (Prime) / AS9003 (Sub-Tier Build-to-Print) | Aerospace Quality Management System & sub-tier inspection flowdown |
| AS9102C (June 2023) & FAR 52.209-3 | First Article Inspection (Forms 1–3), sub-tier FAI flowdown & Contractor FAT |
| MIL-STD-1916 & SAE AS9138 | Preferred defect-prevention acceptance sampling (replaces AQL `ANSI/ASQ Z1.4`) |
| AS9103B & SAE AS13003 / ASME B89.7.3.1 | Variation Management of Key Characteristics (KCs), SPC (`Cpk`) & MSA/Gage R&R |
| SAE AS6500A & AS9145 | Manufacturing Management Program, APQP, PFMEA & Control Plans |
| ISO/IEC 17025 / ANSI Z540.3 & MIL-A-70625A | Calibration traceability & automated inspection/test equipment validation |
| SAE AS5553E (Electronics) & SAE AS6174A (Mechanical) | Counterfeit prevention, `DFARS 252.246-7007/-7008` & `AS6171` lab authentication |
| IPC-A-610 / J-STD-001 Class 3 | High-reliability electronic assembly workmanship |
| MIL-STD-130N & MIL-STD-2073-1E / ASTM D3951 | IUID permanent marking, ESD/moisture-barrier preservation & packaging |
| MIL-STD-881F (Appendix B & K) | Product-oriented production WBS |

### 3.0 Manufacturing, Quality & Acceptance Requirements

#### 3.1 Post-Award TDP Verification Gate, Configuration Lock & ECP/RFV Control (WBS 1.1 & 1.3)

- **30-Day Post-Award TDP & Producibility Verification Gate:** Within **30 calendar days of contract award** (and prior to bulk material procurement), the Contractor shall audit the Government-furnished TDP, GD&T/PMI (`ASME Y14.5`/`Y14.41`), and indented BOM for completeness, drawing conflicts, or obsolete components, delivering a **TDP Verification & Producibility Feedback Report (`DI-MISC-80508B`, DLV-MFG-01A)**. This review identifies baseline errors for Government adjudication without authorizing any unilateral design drift.
- **Strict Configuration Lock & Zero Class I Authority:** The Contractor shall manufacture 100% of assemblies strictly to the baselined TDP revisions. **Zero (0) part substitutions, material grade swaps, PCB/CAM edits, or dimensional changes** are permitted without prior written Contracting Officer / CCB approval. The Contractor holds **zero Class I ECP approval authority** and may only *propose* Class I changes or Value Engineering Change Proposals (`FAR 52.248-1`) via **ECP (`DI-SESS-80639E`)** or **RFV (`DI-SESS-80640E`, DLV-MFG-01B)**.
- **72-Hour Post-Delivery Non-Conformance Alert (`DFARS 252.246-7003`):** If suspect or non-conforming materiel is discovered that may affect previously delivered lots, the Contractor shall notify the PCO and DCMA QAR **within 72 hours** and submit a formal **Deficiency Report (`DI-PSSS-81535B`)**.

#### 3.2 Manufacturing Readiness, `AS9102C` FAI/FAT Hold Gate & Bilateral Review Clock (WBS 1.1 & 1.5)

- **Production Readiness Review (PRR):** Prior to fabricating First Article units, host an on-site or virtual PRR backed by a tailored **`SAE AS6500A` Manufacturing Plan (`DI-MGMT-81889B`, DLV-MFG-02A)** and **Quality Program Plan (`DI-QCIC-81722`, DLV-MFG-02B)** demonstrating frozen shop travelers, PFMEA/Control Plans (`AS9145`), validated automated test equipment (`MIL-A-70625A`), and calibrated fixtures.
- **First Article Plan, Witness Notice & `AS9102C` Execution (`FAR 52.209-3`):** Submit the **FAT/Inspection Plan (`DI-NDTI-82327`, DLV-MFG-03A)** at least **20 business days prior** to testing and provide **15 business days advance witness notice** to the Buyer/DCMA QAR. Fabricate **[Qty: 3–5]** First Article units on **exact production tooling, sub-tier suppliers, and manufacturing processes**, executing 100% ballooned characteristic verification (`AS9102C` Forms 1–3, including mandatory sub-tier detail/sub-assembly FAI flowdown and loaded firmware checksum verification) plus full functional/environmental FAT per `[ATS-ID]` (**DLV-MFG-03B**, `DI-NDTI-82326`).
- **Mandatory Production Hold Gate & Bilateral 10-Day Buyer Approval SLA:** Fabrication of Full-Rate Production (FRP) lots prior to written Buyer approval of `DLV-MFG-03B` is strictly at the Contractor's sole financial risk. **Bilateral Protection:** The Buyer shall provide written FAI/FAT approval or consolidated defect comments within **10 business days** of receipt; unilateral Buyer delays exceeding 10 business days shall grant day-for-day delivery schedule relief.
- **Mandatory Delta-FAI Triggers:** Any facility relocation, major sub-tier vendor change, OCM die/fab shrink, tooling/CNC G-code edit, embedded firmware revision, test-station swap, or production hiatus exceeding **12 months** triggers a mandatory partial or full **Delta-FAI**.

#### 3.3 Full-Rate Production, Key Characteristics (`AS9103B`), MSA/SPC & MRB Control (WBS 1.1 & 1.3)

- **MSA / Gage R&R Precondition & `Cpk ≥ 1.33` SPC:** Prior to relying on SPC data for any drawing Key Characteristic (KC), validate measurement systems via **Measurement System Analysis / Gage R&R (`SAE AS13003`)** achieving **`P/T ≤ 0.25`** (`≤ 0.10` goal). Track initial **`Pp/Ppk` (`≥ 1.67 / 1.33`)** and ongoing **`Cpk ≥ 1.33`** on all KCs per **`AS9103B`**, reported monthly via the **Manufacturing & Quality Assurance Status Report (`DI-QCIC-82323A`, DLV-MFG-04A)** alongside the **Production Line of Balance (`DI-MGMT-80034`, DLV-MFG-04B)**. Any KC dropping below `Cpk = 1.33` triggers immediate 100% containment inspection and closed-loop 8D RCCA (`DI-SESS-80255B`).
- **Material Review Board (MRB) Restriction:** The Contractor has **zero (0) unilateral "Use-As-Is" or "Repair" MRB authority** on non-conforming characteristics affecting form, fit, function, safety, reliability, or interchangeability. Non-conforming materiel shall be physically quarantined in a locked cage and dispositioned strictly as Scrap, Rework-to-Print, or submitted via RFV (`DI-SESS-80640E`).

#### 3.4 Counterfeit Prevention (`AS5553E`/`AS6174A`), GIDEP, DMSMS & Factory OT Integrity (WBS 1.3)

- **Dual Electronic & Mechanical Counterfeit Control:** Implement a **Counterfeit Prevention Plan (`DI-MISC-81832`, DLV-MFG-05A)** enforcing **`SAE AS5553E`** (electronics), **`SAE AS6174A`** (mechanical hardware, fasteners, specialty metals), and `DFARS 252.246-7007/-7008`. Procure 100% of parts exclusively from OCMs, OEMs, or OCM-Authorized Franchised Distributors; broker purchases are prohibited without prior written CO waiver and `SAE AS6171` authentication testing.
- **GIDEP Screening & Proactive DMSMS:** Screen and respond to **GIDEP Alerts/Safe-Alerts** within **30 calendar days** (`DI-QCIC-80125B` / `DI-QCIC-80126B`). Deliver semi-annual **DMSMS Health Assessments (`DI-MGMT-82273`, DLV-MFG-05B)** proactively monitoring obsolescence across **both the product BOM and factory Special Tooling / Test Equipment (ST/STE)**.
- **Supply Chain Illumination & CAM/Firmware Integrity (`DoW Manual 5000.103`):** Maintain a **SCRM Plan (`DI-MGMT-82256A`, DLV-MFG-05C)** providing sub-tier supply-chain illumination, FOCI/Section 889 vetting, and cryptographic checksum verification of CAM/CNC files and loaded firmware images to prevent manufacturing OT data corruption.

#### 3.5 Special Tooling / Test Equipment (`ST/STE`), LAT, IUID & Delivery (WBS 1.1, 1.5 & 1.8)

- **Special Tooling & Special Test Equipment (`ST/STE`) Governance (`FAR 52.245-1`):** Maintain a serialized **ST/STE Asset Ledger** specifying Government vs. Contractor title, end-of-contract Government buyout rights, periodic `ISO 17025` calibration logs, and strict **post-FAI configuration lock** (no unapproved fixture edits without Delta-FAI), accessible on demand via the **Data Accession List (`DI-MGMT-81453C`, DLV-MFG-06C)**.
- **Homogeneous Production Lots, `MIL-STD-1916` & LAT:** Define each **Production Lot** as units fabricated from homogeneous raw-material heat/date-code lots under frozen processes and continuous production runs. Perform 100% functional End-of-Line ATP plus **`MIL-STD-1916`** / destructive **Lot Acceptance Testing (`DI-NDTI-80809B`, DLV-MFG-06A)**. Any LAT failure triggers immediate lot quarantine, 100% screening/RCCA (`DI-SESS-80255B`), and re-qualification at Contractor expense.
- **IUID Serialization, Preservation & Shipment Release:** Permanently mark every unit per **`MIL-STD-130N`** (`DI-MGMT-81803A`/`81804A`), preserve/package with ESD/moisture-barrier protection per **`MIL-STD-2073-1E`** (`DI-PACK-80120D`), and include a signed **Certificate of Conformance (`FAR 52.246-15`), As-Built Serialized CSA Genealogy (`DI-SESS-81253E`), and DD Form 250 / WAWF Receiving Report (DLV-MFG-06B)** with every shipment.

### 4.0 Acronyms

| Acronym | Definition | Acronym | Definition |
| --- | --- | --- | --- |
| ATP / ATS | Acceptance Test Procedure / Specification | LAT | Lot Acceptance Testing |
| CoC | Certificate of Conformance | LOB | Line of Balance |
| CSA | Configuration Status Accounting | MQASR | Manufacturing & Quality Assurance Status Report |
| DMSMS | Diminishing Manufacturing Sources & Material Shortages | MRB | Material Review Board |
| ECP / RFV | Engineering Change Proposal / Request for Variance | MSA | Measurement System Analysis (Gage R&R) |
| FAI / FAT | First Article Inspection / First Article Test | PFMEA | Process Failure Mode & Effects Analysis |
| FPY | First Pass Yield | PRR | Production Readiness Review |
| GIDEP | Government-Industry Data Exchange Program | RCCA | Root Cause & Corrective Action |
| IUID | Item Unique Identification (`MIL-STD-130N`) | SPC | Statistical Process Control (`AS9103B`) |
| KC | Key Characteristic | ST / STE | Special Tooling / Special Test Equipment |

### 5.0 Synchronized `MIL-STD-881F` WBS & CDRL Matrix

#### 5.1 Aligned Product-Oriented WBS (`MIL-STD-881F` Appendix B & K)

*(Per `MIL-STD-881F §K.3.1`, recurring manufacturing, tooling setup, receiving inspection, FAT, and ATP roll under Prime Mission Product / IAT&C—never separate phase or nonrecurring/recurring buckets).*

| WBS Code | Level | WBS Element Title (`MIL-STD-881F`) | SOW Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.0 | 1 | [Hardware Item] Full-Rate Production Program | All | All |
| 1.1 | 2 | Prime Mission Product (Fabrication, Assembly, FAT/FAI Units, ATP & Delivery) | 3.1, 3.2, 3.3, 3.5 | DLV-MFG-03B, DLV-MFG-06B |
| 1.3 | 2 | Systems / Manufacturing Engineering (TDP Audit, CM, Producibility, SPC, Counterfeit & SCRM) | 3.1, 3.2, 3.3, 3.4 | DLV-MFG-01A–B, DLV-MFG-02A–B, DLV-MFG-04A, DLV-MFG-05A–C |
| 1.4 | 2 | Program Management (Production LOB, Sub-Tier Supply Controls & Bilateral Reviews) | 3.3 | DLV-MFG-04B |
| 1.5 | 2 | System Test & Evaluation (FAT Plan/Witnessing & Lot Acceptance Testing [LAT]) | 3.2, 3.5 | DLV-MFG-03A, DLV-MFG-06A |
| 1.7 | 2 | Data (As-Built CSA Genealogy, IUID/Packaging Data & DAL) | 3.5 | DLV-MFG-06B, DLV-MFG-06C |
| 1.8 | 2 | Peculiar Support Equipment / Special Tooling & Test Equipment (`ST/STE`) | 3.5 | DLV-MFG-06C |

#### 5.2 Build-to-Print Production Deliverables (Verified Active ASSIST DIDs)

| ID | Deliverable Title | Verified Active DID | WBS | SOW Ref | Milestone / Cadence | Appr. |
| --- | --- | --- | --- | --- | --- | --- |
| DLV-MFG-01A | Post-Award TDP, GD&T & BOM Verification Feedback Report | DI-MISC-80508B | 1.3 | 3.1 | **Award + 30 cal. days** | A (10d) |
| DLV-MFG-01B | Engineering Change Proposal (ECP) / Request for Variance (RFV) | DI-SESS-80639E / DI-SESS-80640E | 1.3 | 3.1 | Event-Driven (Pre-Change) | A (10d) |
| DLV-MFG-02A | Manufacturing Plan (`SAE AS6500A`, PFMEA, Control Plans & ST/STE) | DI-MGMT-81889B | 1.3 | 3.2 | **10 bus. days pre-PRR** | A (10d) |
| DLV-MFG-02B | Quality Program Plan (`AS9100D` / `MIL-STD-1916` / `AS9003`) | DI-QCIC-81722 | 1.3 | 3.2 | 10 bus. days pre-PRR | A (10d) |
| DLV-MFG-03A | First Article Test / Inspection Plan & Procedures (FAT-IPP) | DI-NDTI-82327 | 1.5 | 3.2 | **20 bus. days pre-FAT** | A (10d) |
| DLV-MFG-03B | `AS9102C` First Article Inspection (FAI) & FAT Report (Hold Gate) | DI-NDTI-82326 | 1.1 | 3.2 | **Pre-FRP Hold Gate** | A (10d) |
| DLV-MFG-04A | Manufacturing & Quality Assurance Status Report (MQASR — FPY/SPC/MSA) | DI-QCIC-82323A | 1.3 | 3.3 | Monthly (5th Bus. Day) | I |
| DLV-MFG-04B | Production Line of Balance (LOB) Status Report | DI-MGMT-80034 | 1.4 | 3.3 | Monthly (5th Bus. Day) | I |
| DLV-MFG-05A | Counterfeit Prevention Plan (`AS5553E`/`AS6174A`) & GIDEP Response | DI-MISC-81832 / DI-QCIC-80126B | 1.3 | 3.4 | Pre-PRR / 30d GIDEP | A (10d) / I |
| DLV-MFG-05B | DMSMS Health Assessment Report (BOM & Factory ST/STE) | DI-MGMT-82273 | 1.3 | 3.4 | Semi-Annual | I |
| DLV-MFG-05C | Supply Chain Risk Management (SCRM) Plan (Illumination & OT) | DI-MGMT-82256A | 1.3 | 3.4 | Pre-PRR / Annual | A (10d) |
| DLV-MFG-06A | Lot Acceptance Test (LAT) & Closed-Loop 8D RCCA Report | DI-NDTI-80809B / DI-SESS-80255B | 1.5 | 3.5 | Per Production Lot / Event | A (5d) / I |
| DLV-MFG-06B | CoC, As-Built CSA Genealogy, IUID & Packaging Data (DD 250 / WAWF) | DI-SESS-81253E / DI-MGMT-81804A / DI-PACK-80120D | 1.1 | 3.5 | Every Shipment | I (DCMA) |
| DLV-MFG-06C | Data Accession List (ST/STE Ledger, Calibration Certs & Raw Logs) | DI-MGMT-81453C | 1.7 | 3.5 | Quarterly (5d access) | I |

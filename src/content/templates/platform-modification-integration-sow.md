---
title: "Platform Modification, Fleet Retrofit & Mission Systems Integration (A-Kit / B-Kit) — SOW"
shortTitle: "1.9 Platform Mod & A/B-Kit Integration (SOW)"
description: "Canonical 3.1–3.10 SOW for aircraft, vessel, vehicle, or industrial fleet modifications—partitioning Group A (host provisions) vs. Group B (mission LRUs), Trial Kit/KITPROOF, Bailment & GFRC (DFARS 252.228-7001), Airworthiness/ShipAlt/TCTO, E3/RF spectrum, and Found-on-Arrival defect boundaries."
archetypeCode: "1.9"
category: "Hardware Engineering & Systems Development"
format: "SOW"
groupSlug: "platform-modification-integration"
contractTypes: "CPIF / FPIF (NRE & Trial Kit) + FFP (Production Kits & Fleet Install)"
typicalLength: "11–16 pages"
hasWbs: true
hasDeliverables: true
hasPrs: false
order: 1
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)**. Unlike `1.2 Hardware Redesign` (which prohibits host modifications), this template governs **host-platform modifications and fleet retrofits** (`A-Kit` permanent host structural/power/cooling/harness provisions + `B-Kit` modular C4ISR/EW/sensor/avionics LRUs), including Trial Kit (`KITPROOF`), Bailment/GFRC, Airworthiness/ShipAlt/TCTO certification, and Found-on-Arrival host defect boundaries.
<!-- ws-meta-end -->

## STATEMENT OF WORK (SOW)

### [Host Platform / Fleet Name] — Mission Systems Integration & A-Kit / B-Kit Fleet Modification

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Platform Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Operational Context *(Non-Binding)*

[Sponsoring Organization] is integrating **[Mission System / Sensor / C4ISR / EW Suite]** onto the operational **[Host Aircraft / Vessel / Ground Vehicle / Industrial Fleet]** to deliver upgraded mission capability without procuring a new host platform.

#### 1.2 Scope & Operational Boundaries

This Statement of Work (SOW) defines the host-platform survey, **Group A (`A-Kit`)** structural/electrical/cooling/wiring modification design, **Group B (`B-Kit`)** modular mission-equipment integration, Trial Kit Installation (`KITPROOF`), Airworthiness / Platform Safety Certification, **Technical Directive (`TCTO` / `ShipAlt` / `MWO`)** authoring, production kit fabrication, and Field Modification Team (FMT) fleet installation across **[Qty: X]** operational assets.

#### 1.3 Phased Modification Structure (Trial Kit Gate → Fleet Rollout)

- **Phase 1 (Base) — Platform Survey, A/B-Kit Design & Trial Kit (`KITPROOF`):** Survey representative host asset(s), complete A-Kit/B-Kit integration design (`PDR → CDR`), fabricate **[Qty: 1–2]** Trial Kits, execute **Trial Kit Installation (`KITPROOF`)** on Government-bailed host asset(s), and obtain Platform Airworthiness / Operational Safety Release and approved `TCTO`/`MWO` installation instructions.
- **Phase 2 (Option) — Production Kit Fabrication & Fleet Retrofit Rollout:** Fabricate **[Qty: X]** production A-Kits and B-Kits (`AS9102C` FAI on Kit 1), execute fleet installation via Contractor FMTs or depot induction within scheduled asset downtime windows, and update serialized Tail/Hull/VIN Configuration Status Accounting (`CSA`).

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents below apply **solely to the exact sections and tailoring invoked in Section 3.0**. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Platform Baselines (Sec. J):** `[HOST-SPEC-001]` (Host Platform SWaP-C, Power & Structural Envelope), `[ICD-MISSION-002]` (Mission Bus / Open Architecture ICD — e.g., `SOSA` / `CMOSS` / `FACE` / `OMS`).
- **2.2 Mandatory Tailored Standards:** `10 U.S.C. § 4401` (MOSA Open A/B-Kit Interfaces), `MIL-STD-881F` (Host Commodity Appendix + `WBS 1.9` Platform Activation), `MIL-HDBK-516C` (Airworthiness — *or `NAVSEA` ShipAlt / `MIL-DTL-901E` / Ground Vehicle Safety as applicable*), `MIL-STD-464D` (Platform E3 / HERO / HERF / EMP), `MIL-STD-810H` / `MIL-STD-461G`, `MIL-STD-882E`, `MIL-STD-31000C` / `EIA-649C` (Kit TDP & CM), `AS9100D` / `AS9102C`, `DFARS 252.228-7001` (Ground and Flight Risk Clause, if aircraft), `NIST SP 800-171` / `DFARS 252.204-7012`, `MIL-STD-130N` (IUID), and `FAR 31.205-46`.

### 3.0 Task Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1)

##### 3.1.1 Phase 1 — Physical Platform Survey & A-Kit / B-Kit Design (WBS 1.1.1)

The Contractor shall perform a physical laser-scan / wiring-harnesses **As-Is Host Platform Survey** on **[Qty: 1–2]** representative tail/hull/chassis numbers to reconcile legacy drawing drift prior to design freeze. Partition all hardware cleanly into:
- **Group A (`A-Kit`):** Permanent host-platform structural mounts, racks, cooling plenums, power distribution, RF coax/antennas, and wiring harnesses.
- **Group B (`B-Kit`):** Modular, removable mission LRUs, processors, sensors, and displays compliant with `[ICD-MISSION-002]`.

Deliver integrated **Weight & Balance / Mass Properties**, thermal/power load, and structural stress analyses (DLV-02, `DI-MISC-80508B`) through **PDR** and **CDR**.

##### 3.1.2 Phase 1 — Trial Kit Installation (`KITPROOF`) & Certification (WBS 1.1.2)

Upon CDR exit, fabricate and install **[Qty: 1]** Trial A-Kit and B-Kit onto a Government-furnished host asset (**`KITPROOF`**) to validate 100% physical fit, harness routing, accessibility, and zero interference with existing host flight/safety-critical systems. Redline and verify all **Kit Installation Drawings (`MIL-STD-31000C`, DLV-01, `DI-SESS-81000F`)** and draft **`TCTO` / `ShipAlt` / `MWO` Technical Directives** (DLV-09, `DI-TMSS-80527D` tailored) prior to Phase 2 production release.

##### 3.1.3 Phase 2 — Production Kits & Fleet Rollout Installation (WBS 1.1.3)

Upon Phase 1 certification and Option exercise, complete `AS9102C` First Article Inspection on Production Kit 1 (DLV-06B, `DI-NDTI-82326`), fabricate **[Qty: X]** production A/B-Kits, and execute fleet modification via Field Modification Teams (FMTs) or depot lines within **[Y] calendar days max downtime per asset**. Complete functional post-mod acceptance checkout and deliver signed asset handover sheets per Tail/Hull/VIN.

#### 3.2 Systems Engineering, MOSA, Configuration & Tail/Hull CSA (WBS 1.2)

- **Open A/B-Kit Interfaces (`10 U.S.C. § 4401`):** Maintain **Unlimited-Rights A-Kit/B-Kit Interface Control Documents (DLV-03, `DI-SESS-81248B`)** so future B-Kit sensor/compute upgrades swap into installed A-Kits without host re-modification.
- **Technical Reviews & RFA Closure:** Govern PDR, CDR, `KITPROOF` Readiness Review, and Ground/Flight Readiness Review (`FRR`) via a **TRPP (DLV-04A, `DI-SESS-82168`)** delivered ≥10 bus. days prior; gate exit requires **zero (0) open Critical RFAs** documented in **Meeting Minutes (DLV-04C, `DI-ADMN-81250C`)**.
- **Serialized Tail/Hull/VIN Configuration Control:** Maintain `EIA-649C` baseline control and a serialized **Configuration Status Accounting (CSA) Ledger (DLV-05, `DI-SESS-81253E`)** recording exact A-Kit/B-Kit part numbers, firmware versions, `IUID` tags, and redline variances installed on every modified asset.

#### 3.3 Platform Integration Testing, E3/RF Spectrum & Quality Assurance (WBS 1.3)

- **Ground/Flight Integration & E3 Verification:** Deliver **Integration & Ground/Flight Test Plans (DLV-06A, `DI-NDTI-80566A`)** ≥15 bus. days pre-test. Execute platform-level Electromagnetic Environmental Effects (`MIL-STD-464D` E3, HERO/HERP/HERF, co-site interference), structural/vibration, and mission-thread operational tests, delivering **Test Reports (DLV-06C, `DI-NDTI-80809B`)** with raw telemetry and closed-loop **FRACAS (`DI-SESS-80255B`)**.
- **RF Spectrum & Frequency Allocation:** Where transmitting emitters or datalinks are integrated, prepare technical data supporting **`DD Form 1494` / JF-12** spectrum certification prior to live RF radiation.

#### 3.4 Platform Airworthiness, Safety Release & Human Factors (WBS 1.4)

- **Platform Certification & Safety (`MIL-HDBK-516C` / `MIL-STD-882E`):** Deliver an **SSHAR (DLV-07A, `DI-SAFT-80101D`)** and **Platform Safety / Airworthiness Substantiation Package (`SAR`, DLV-07B, `DI-SAFT-80102D`)** verifying zero degradation to host flight/hull/crew safety prior to first powered ground/flight/sea trial. Report any mishap or host-asset damage within **≤4 hours** (`DI-SAFT-81563`).
- **Crew Station / HSI:** Validate operator ergonomics, night-vision/lighting compatibility, and emergency egress clearances (`MIL-STD-1472H`) during `KITPROOF`.

#### 3.5 Program Management, Fleet Schedule & Review Clock (WBS 1.5)

- **Governance & Controls:** Conduct Kickoff, quarterly PMRs, and FMT scheduling reviews (`DLV-04B/C/D`), maintaining the **CWBS (DLV-08A, `DI-MGMT-81334D`)**, logic-linked **Native IMS (DLV-08B, `DI-MGMT-81861D`)** synchronized to host-asset induction slots, monthly **CFSR (`DI-MGMT-81468B`)**, and **RIO Risk Register (`DI-MGMT-81809`)**.
- **Bilateral Buyer Review Clock:** Buyer will approve or return consolidated comments on Approval (`A`) CDRLs within **ten (10) business days** of compliant receipt.

#### 3.6 Data Management, DAL & Intellectual Property / Data Rights (WBS 1.4)

Index stress analyses, wire-list databases, and FMT checkout sheets in the **DAL (DLV-10A, `DI-MGMT-81453C`)**. Maintain the **IP / Data Rights Matrix (DLV-10B, `GRID`)** per `DFARS 252.227-7013/-7017`, delivering A-Kit installation drawings (`DLV-01`), `TCTO`/`MWO` directives (`DLV-09`), and A/B-Kit Open ICDs (`DLV-03`) with **Unlimited Rights** so Government depots can install or maintain kits organically.

#### 3.7 Cybersecurity, COMSEC / TEMPEST & Counterfeit Prevention (WBS 1.5)

Protect CUI per `NIST SP 800-171` / `DFARS 252.204-7012` under a **Cybersecurity & Platform RMF Package (DLV-11, `DI-MGMT-82001A` / `DI-MGMT-82002B`)** covering host-bus isolation, `COMSEC`/`TEMPEST`/Cross-Domain Solution (`CDS`) accreditation boundaries, embedded `SBOM` (`DI-SCRE-82505`), and non-waivable `SAE AS5553E`/`AS6174A` counterfeit controls.

#### 3.8 Technical Directives, Fleet Training & Transition (WBS 1.6)

- **3.8.1 Phase-In & Site Readiness:** Complete hangar/bay/pier safety and tooling readiness within 15 bus. days prior to `KITPROOF`.
- **3.8.2 Technical Directives & Manuals:** Deliver validated **`TCTO` / `ShipAlt` / `MWO` Installation Directives** and supplemental Operator/Maintainer Manual updates (**DLV-09, `DI-TMSS-80527D`**) plus kit packaging per `MIL-STD-2073-1E`.
- **3.8.3 Maintainer & Operator Familiarization:** Provide hands-on kit installation/removal training to Government depot/unit technicians during `KITPROOF` and initial fleet rollout.
- **3.8.4 Spares Provisioning:** Deliver an optional Priced Initial Spares & Peculiar Support Equipment list upon Option exercise (`DI-PSSS-82301`).

#### 3.9 Host Platform Bailment, GFRC & "Found-on-Arrival" Host Defect Boundary (Non-CWBS)

- **Bailment & Ground/Flight Risk (`FAR 52.245-1` / `DFARS 252.228-7001`):** Government-furnished host aircraft, vessels, or vehicles inducted for `KITPROOF` or retrofit are governed by Section J Bailment and `DFARS 252.228-7001` (for aircraft). Contractor shall execute a joint **Pre-Induction Host Condition Inspection** within 48 hours of asset arrival.
- **Found-on-Arrival (Pre-Existing Host Defect) Boundary:** Pre-existing host corrosion, undocumented wiring changes, or unserviceable host systems discovered during induction inspection are **excluded from FFP retrofit scope** and shall be documented immediately to the CO/COR for Government repair or bilateral Over-and-Above authorization—protecting both parties from hidden-defect disputes.

#### 3.10 Place of Performance, Travel, Non-Personal Services & Key Personnel

Design and kit manufacturing at Contractor facilities; `KITPROOF` and FMT installations at designated Government bases/depots/shipyards. Obtain COR travel concurrence ≥5 bus. days prior (`FAR 31.205-46` / JTR); enforce Non-Personal Services (`FAR 37.104`), `DFARS 211.106` identification, CO-only modification authority, and ≤10-business-day Key Lead backfill.

### 4.0 Performance Requirements Summary (PRS)

`[RESERVED — Not Applicable to Prescriptive SOW; Acceptance Governed by Section E, KITPROOF/Airworthiness Certification & Appendix B CDRLs]`

### 5.0 Acronyms, Abbreviations & Definitions

`A-Kit` (Group A Permanent Host Provisions), `B-Kit` (Group B Modular Mission LRUs), `CCB` (Configuration Control Board), `CDR` (Critical Design Review), `CDS` (Cross-Domain Solution), `COMSEC` (Communications Security), `CSA` (Configuration Status Accounting), `CWBS` (Contract Work Breakdown Structure), `DAL` (Data Accession List), `E3` (Electromagnetic Environmental Effects), `FAI` (First Article Inspection), `FMT` (Field Modification Team), `FRACAS` (Failure Reporting, Analysis & Corrective Action System), `FRR` (Flight/Functional Readiness Review), `GFP` (Government-Furnished Property), `GFRC` (Ground and Flight Risk Clause), `GRID` (Government Rights in Data), `HERO/HERF` (Hazards of Electromagnetic Radiation to Ordnance/Fuel), `ICD` (Interface Control Document), `IUID` (Item Unique Identification), `KITPROOF` (Trial Kit Installation Verification), `LRU` (Line Replaceable Unit), `MOSA` (Modular Open Systems Approach), `MWO` (Modification Work Order), `PDR` (Preliminary Design Review), `SAR/SSHAR` (Safety Assessment / System Safety Hazard Analysis Report), `ShipAlt` (Ship Alteration), `SWaP-C` (Size, Weight, Power & Cooling), `TCTO` (Time Compliance Technical Order), `TDP` (Technical Data Package), `TRPP` (Technical Review Presentation Package).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F`)

| WBS Code | Level | WBS Element Title | SOW Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Platform Modification Kits & Fleet Integration | 3.1 | Parent Summary |
| 1.1.1 | 3 | Host Survey, Group A (`A-Kit`) & Group B (`B-Kit`) Engineering | 3.1.1 | DLV-01, DLV-02, DLV-03 |
| 1.1.2 | 3 | Trial Kit Fabrication & `KITPROOF` Installation Verification | 3.1.2 | DLV-01, DLV-06C, DLV-09 |
| 1.1.3 | 3 | Production Kits (`FAI`) & FMT Fleet Rollout Installation | 3.1.3 | DLV-05, DLV-06B |
| 1.2 | 2 | Systems Engineering, MOSA A/B-Kit ICDs & Tail/Hull CSA | 3.2 | DLV-03, DLV-04A, DLV-05 |
| 1.3 | 2 | Ground/Flight Integration Test, E3/RF Spectrum & QA | 3.3 | DLV-06A–C |
| 1.4 | 2 | Airworthiness / Platform Safety, HSI & Data/IP (`DAL`/`GRID`) | 3.4, 3.6 | DLV-07A–B, DLV-10A–B |
| 1.5 | 2 | Program Management, Cyber/COMSEC & Fleet Schedule | 3.5, 3.7, 3.10 | DLV-04B–D, DLV-08A–B, DLV-11 |
| 1.6 | 2 | Technical Directives (`TCTO`/`MWO`), Training & Spares | 3.8 | DLV-09 |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

*`A (10d)` = Formal Approval subject to 10-business-day Buyer review clock; `I` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | A-Kit / B-Kit Installation Drawings & TDP (`MIL-STD-31000C` — Unlimited Rights) | DI-SESS-81000F | 1.1.1 | CDR / Post-KITPROOF | A (10d) |
| DLV-02 | Host Survey, Weight & Balance, Thermal/Power & Structural Analysis Report | DI-MISC-80508B | 1.1.1 | PDR / CDR | A (10d) |
| DLV-03 | A-Kit / B-Kit Open Interface Control Document (ICD — Unlimited Rights) | DI-SESS-81248B | 1.2 | PDR / CDR / KITPROOF | A (10d) |
| DLV-04A | Technical Review Presentation Package (TRPP — PDR, CDR, KITPROOF, FRR) | DI-SESS-82168 | 1.2 | **10 bus. days pre-Gate** | A (10d) |
| DLV-04B | Meeting Agenda (PMRs, TIMs & Induction Reviews) | DI-ADMN-81249C | 1.5 | **5 bus. days prior** | I |
| DLV-04C | Meeting Minutes & Action Item / RFA Closure Log | DI-ADMN-81250C | 1.5 | **5 bus. days post** | A (5d) |
| DLV-04D | Presentation Material (PMR & FMT Rollout Slides) | DI-ADMN-81373 | 1.5 | Q / **3 bus. days prior** | I |
| DLV-05 | Serialized Tail / Hull / VIN Configuration Status Accounting (`CSA`) Ledger | DI-SESS-81253E | 1.2 | Per Modified Asset | I |
| DLV-06A | Ground / Flight Integration & E3 Test Plan | DI-NDTI-80566A | 1.3 | **Test - 15 bus. days** | A (10d) |
| DLV-06B | Production Kit 1 `AS9102C` First Article Inspection Report | DI-NDTI-82326 | 1.1.3 | Pre-Lot Delivery | A (10d) |
| DLV-06C | Integration, E3 & Post-Mod Acceptance Test Report (+ FRACAS) | DI-NDTI-80809B / DI-SESS-80255B | 1.3 | **10 bus. days post-Test** | A (10d) |
| DLV-07A | Platform System Safety Hazard Analysis Report (`SSHAR`) | DI-SAFT-80101D | 1.4 | PDR / CDR | A (10d) |
| DLV-07B | Airworthiness / Platform Safety Release (`SAR`) & Mishap Notice | DI-SAFT-80102D / DI-SAFT-81563 | 1.4 | Pre-Trial / Event ≤4h | A (10d) |
| DLV-08A | Contract Work Breakdown Structure (`CWBS`) & Dictionary | DI-MGMT-81334D | 1.5 | Kickoff / CDR | A (10d) |
| DLV-08B | Integrated Master Schedule (Native `.mpp`/`.xml` IPMDAR) & Risk/Cost Tracker | DI-MGMT-81861D / DI-MGMT-81809 | 1.5 | Monthly | I |
| DLV-09 | `TCTO` / `ShipAlt` / `MWO` Kit Installation Directives & Manual Supplements | DI-TMSS-80527D | 1.6 | Post-KITPROOF | A (10d) |
| DLV-10A | Data Accession List (DAL — Wire Lists, Stress Models, FMT Checksheets) | DI-MGMT-81453C | 1.4 | Monthly (5d access) | I |
| DLV-10B | Intellectual Property / Data Rights Matrix (`GRID`) | Contractual Attachment | 1.4 | Award / CDR | A (10d) |
| DLV-11 | Platform Cybersecurity, RMF / COMSEC Boundary & Embedded SBOM | DI-MGMT-82001A / DI-SCRE-82505 | 1.5 | CDR / Pre-FRR | A (10d) |

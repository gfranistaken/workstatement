---
title: "Depot Maintenance, Repair & Overhaul (MRO) — Performance Work Statement (PWS)"
shortTitle: "3.1 Depot MRO & Sustainment (PWS)"
description: "Performance Work Statement for depot-level maintenance, repair, and overhaul—covering unit intake, turnaround-time SLAs, repair-cost caps, obsolescence tracking, and failure analysis."
archetypeCode: "3.1"
category: "Sustainment, Operations & Managed Services"
format: "PWS"
groupSlug: "depot-mro-sustainment"
contractTypes: "FFP Per-Unit + T&M O&A CLIN, PBL"
typicalLength: "9–13 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 6
---

<!-- ws-meta-start -->
> **When to Use This Template:** Use this template for off-site repair and refurbishment of returned hardware units, with built-in cost caps for heavily damaged items. For fleet-wide uptime guarantees with field technicians, use the CLS & Fleet Availability PBL template instead.
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### Depot Maintenance, Repair, Overhaul (MRO) & Sustainment

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

[Sponsoring Organization] requires depot-level Maintenance, Repair, Overhaul (MRO), failure analysis, obsolescence monitoring, and supply support for **[Fleet / Equipment Family Name, Part Numbers]** to sustain Operational Availability (`Ao`) and Turnaround Time (`TAT`).

#### 1.2 Outcome Scope & Over-and-Above Boundary

The Contractor shall furnish certified technicians, depot facilities, calibrated test benches, authorized replacement parts, and quality systems to induct, inspect, repair, test, certify, and return serviceable ("A-Condition") assets. Abnormal damage outside standard overhaul scope is strictly controlled via pre-authorized **Over-and-Above (O&A)** (`DFARS 252.217-7028`) and **Beyond Economical Repair (BER)** dispositions.

#### 1.3 Contract Structure

Base Year plus Option Years structured as FFP per-unit standard overhaul CLINs paired with a pre-authorized O&A CLIN.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents listed in Section 2.0 are mandatory **ONLY** to the exact section, method, or tailoring explicitly invoked in Section 3.0. All other portions of referenced MIL-STDs, handbooks, and industry standards are provided for engineering guidance only and shall not be construed as binding contractual requirements. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Technical Manuals (Sec. J):** `[OEM Maintenance Manual / Technical Order Series XX-XX-XXX]`.
- **2.2 Mandatory Tailored Standards:** `AS9110C` (Aerospace MRO QMS), `ISO/IEC 17025` / `ANSI Z540.3` (Calibration), `SAE AS5553E` & `AS6174A` (`DFARS 252.246-7007/-7008` Counterfeit), `NIST SP 800-171` / `DFARS 252.204-7012` (CUI Technical Orders), `MIL-STD-2073-1E` / `ASTM D3951` (PHS&T), `MIL-STD-130N` (IUID), `OSHA 29 CFR 1910` / `49 CFR` (Hazmat), `FAR 52.245-1` (GFP), and `MIL-STD-881F`.
- **2.3 Non-Binding Reference:** *DoD Product Support Manager (PSM) Guidebook*.

### 3.0 Performance Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1 & 1.2)

- **3.1.1 Induction, Standard Overhaul & Return-to-Service:** Log inbound F-Condition reparables into the **Asset Tracking Portal (DLV-MRO-01, `DI-MGMT-81991`)** within ≤2 business days. Complete standard overhaul and ship certified A-Condition assets within **≤30 calendar days** (Routine) and **≤10 calendar days** (Mission-Critical / AOG), excluding Buyer O&A hold days.
- **3.1.2 BER & Over-and-Above (O&A) Governance (`DFARS 252.217-7028`):** When teardown reveals estimated repair cost >**65%** of replacement value, halt work and submit a **Teardown & BER Disposition Request (DLV-MRO-02)** within 5 business days. For abnormal damage outside standard scope, submit an FFP O&A quote with photographic evidence—**zero (0) O&A labor or material costs** shall be incurred prior to written Contracting Officer authorization.

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.4)

- **Sustaining Engineering, T.O. Redlines & QMS:** Maintain `AS9110C` certification and strict configuration control over Technical Order revisions; submit recommended T.O. redlines or Class I variance requests (`DI-SESS-80640E`) for Buyer approval prior to altering baseline repair specs.

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.1 & 1.4)

- **Acceptance Testing, Calibration & Closed-Loop FRACAS:** Execute final functional acceptance testing on `ISO/IEC 17025`-calibrated test benches, achieving **≥98% zero-defect return acceptance** and **<2% 90-day early repeat failure rate** (accompanied by signed **Certificate of Conformance / DD 250 / FAA 8130-3, DLV-MRO-05**). Log 100% of inducted faults in a closed-loop **FRACAS (`DI-SESS-80255B`, DLV-MRO-04)**, triggering formal Engineering RCCA whenever an identical failure mode recurs ≥3 times in 90 days.

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration (WBS 1.4)

- **Depot Safety & Hazmat Compliance:** Comply with `OSHA 29 CFR 1910`, EPA/RCRA chemical/battery disposal, and `49 CFR` hazmat transport regulations; notify CO/COR within 8 hours of any reportable mishap affecting Government personnel or GFP.

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.4)

- **WIP Tracking, Reviews & Bilateral Clock:** Deliver weekly **WIP & Serialized Asset Status (DLV-MRO-01, `DI-MGMT-81991`)** and conduct monthly TAT/FRACAS reviews (`DI-ADMN-81250C`). **Buyer Review Clock:** Buyer will issue written disposition or approval on O&A/BER quotes (DLV-MRO-02) and Approval-coded (`A`) deliverables within **10 business days** of receipt (hold days beyond clock excluded from TAT).

#### 3.6 Data Management, Repository Access (DAL) & Intellectual Property / Data Rights (GRID) (WBS 1.4)

- **FRACAS, Repair Data & DAL:** All serialized repair histories, FRACAS root-cause data, and CoC records are delivered with Unlimited Rights (`DFARS 252.227-7013`), indexed via quarterly **DAL (`DI-MGMT-81453C`)**.

#### 3.7 Security, Cybersecurity, OPSEC, DD 254 & Supply Chain Risk Management (WBS 1.3)

- **Counterfeit Prevention, GIDEP & CUI Protection:** Maintain authorized-distributor CoC traceability for 100% of installed parts per **`SAE AS5553E`** (electronics), **`SAE AS6174A`** (mechanical), `DFARS 252.246-7007/-7008`, and 30-day GIDEP screening. Safeguard CUI Technical Orders per `NIST SP 800-171` / `DFARS 252.204-7012` (72h reporting) and maintain physical depot access security.

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.3)

- **3.8.1 Phase-In (30 Days):** Stand up depot tooling, calibrated test benches, and bonded spares buffer within 30 calendar days.
- **3.8.2 Spares Buffer, DMSMS, PHS&T & IUID:** Deliver quarterly **DMSMS & Spares Health Reports (DLV-MRO-03, `DI-MGMT-82273`)** flagging EOL components ≥6 months prior to depletion. Preserve/ship assets in reusable SPI containers per `MIL-STD-2073-1E` / `ASTM D3951` and verify `MIL-STD-130N` IUID markings.
- **3.8.3 Training — [RESERVED — Excluded from Base Contract].**
- **3.8.4 Phase-Out (60 Days):** Complete WIP repair closeout, reconcile 100% of Government-owned reparables/spares, and transfer complete FRACAS/serialized histories 30 days prior to contract end.

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

- **GFP Reparables & Test Benches (`FAR 52.245-1`):** Maintain strict `FAR 52.245-1` custody, IUID registry updates, and loss/damage reporting for all inducted F-Condition reparables and Section J GFE test benches. The Buyer will furnish current Technical Orders (`GFI`), timely O&A/BER funding dispositions, and the 10-business-day review clock in §3.5.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

- **Depot Site & Authority:** Execute at Contractor's `AS9110C`-certified depot with unrestricted Buyer/DCMA QAR access. Enforce Contractor ID, Non-Personal Services, CO-only scope/O&A authorization, and ≥10-day notice for Depot Program Manager changes.

### 4.0 Performance Requirements Summary (PRS / SLA Matrix)

*(Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| Objective | Metric | Acceptable Quality Level (AQL) | Surveillance Method | Remedy / Incentive |
| --- | --- | --- | --- | --- |
| **PO-1 (3.1.1):** Routine & Urgent TAT | Calendar days induction-to-ship (less Buyer hold days) | ≥95% on-time (≤30d Routine; ≤10d Critical/AOG) | Weekly Audit of DLV-MRO-01 & Shipping | 2% per-unit credit/week late (cap 10%); incentive ≥99% |
| **PO-2 (3.3):** Repair Quality & Reliability | Zero-defect receipt & 90-day survival rate | ≥98% defect-free return; <2% 90-day repeat failure | Quality Audits & FRACAS Tracking | Free expedited warranty rework + two-way freight |
| **PO-3 (3.1.2):** O&A & BER Compliance | Timely teardown quotes & 0 unauthorized O&A | 100% quotes ≤5 bus. days; 0 unapproved O&A charges | 100% CO/COR Invoice Review | Disallowance of unapproved O&A charges |
| **PO-4 (3.7, 3.9):** Counterfeit & GFP Custody | Authorized parts & 100% GFP reconciliation | 0 counterfeit parts; 100% GFP accountability | Audit of CoCs & Property Ledger | Quarantine/replacement & GFP liability per `52.245-1` |

### 5.0 Acronyms, Abbreviations & Definitions

`Ao` (Operational Availability) · `AOG` (Aircraft-on-Ground) · `BER` (Beyond Economical Repair) · `CoC` (Certificate of Conformance) · `DMSMS` (Diminishing Mfg Sources & Material Shortages) · `FRACAS` (Failure Reporting, Analysis & Corrective Action System) · `GFP/GFE/GFI` (Gov.-Furnished Property/Equipment/Info) · `IUID` (Item Unique Identification) · `MRO` (Maintenance, Repair & Overhaul) · `O&A` (Over-and-Above) · `PBL` (Performance-Based Logistics) · `PHS&T` (Packaging, Handling, Storage & Transportation) · `RCCA` (Root Cause & Corrective Action) · `TAT` (Turnaround Time) · `T.O.` (Technical Order).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F`)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Standard Depot Induction, Overhaul & Acceptance Testing | 3.1.1, 3.3 | DLV-MRO-01, DLV-MRO-05 |
| 1.2 | 2 | Over-and-Above (O&A) Non-Standard Repairs & BER Dispositions | 3.1.2 | DLV-MRO-02 |
| 1.3 | 2 | Repair Parts Supply Chain, Counterfeit, PHS&T & DMSMS | 3.7, 3.8 | DLV-MRO-03 |
| 1.4 | 2 | Sustaining Eng, FRACAS, Safety, Data & Program Management | 3.2–3.6, 3.10 | DLV-MRO-04 |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

| ID | Deliverable Title | Verified Active DID | WBS | Frequency | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-MRO-01 | Depot Induction, WIP & Serialized Asset Status Report | DI-MGMT-81991 | 1.1 | Weekly / Live Portal | I |
| DLV-MRO-02 | Teardown Inspection, O&A Quote & BER Disposition Request | DI-MISC-80508B | 1.2 | Event (≤5 Bus. Days) | A (10d) |
| DLV-MRO-03 | Spares Inventory & DMSMS / Obsolescence Health Report | DI-MGMT-82273 | 1.3 | Quarterly | I |
| DLV-MRO-04 | FRACAS Reliability Trend & RCCA Failure Analysis Report | DI-SESS-80255B | 1.4 | Quarterly + AR | A (10d) |
| DLV-MRO-05 | Certificate of Conformance / Return-to-Service Tag (DD 250 / 8130-3) | DI-NDTI-80809B | 1.1 | Per Shipped Unit | I (DCMA) |

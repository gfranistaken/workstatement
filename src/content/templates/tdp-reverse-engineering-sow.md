---
title: "TDP Reverse Engineering & Second-Source Qualification — Statement of Work (SOW)"
shortTitle: "1.11 TDP Reverse Engineering & Second-Source (SOW)"
description: "Canonical 3.1–3.10 SOW for breaking sole-source OEM monopolies—covering Golden-Sample GFP bailment, nondestructive-first 3D/CT metrology, metallurgical/chemical assay, Clean-Room IP clearance, MIL-STD-31000C Level-3 TDP creation, Prove-Out FAI, and SAR/ESA second-source qualification."
archetypeCode: "1.11"
category: "Hardware Engineering & Systems Development"
format: "SOW"
groupSlug: "tdp-reverse-engineering"
contractTypes: "FFP Phased (Teardown → TDP → Prove-Out FAI), FPIF, DLA / Depot Breakout"
typicalLength: "10–14 pages"
hasWbs: true
hasDeliverables: true
hasPrs: false
order: 1
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)**. Built for **spares breakout and competitive re-procurement** (DLA, organic depots, FAA PMA aftermarket, and legacy industrial parts) where no usable OEM manufacturing drawings exist. Enforces strict **non-destructive-first** Golden-Sample bailment gates, **Clean-Room IP clearance**, and a mandatory physical **Prove-Out First Article Build** verifying the newly created `MIL-STD-31000C` Level-3 TDP actually builds a conforming part.
<!-- ws-meta-end -->

## STATEMENT OF WORK (SOW)

### [Legacy Part / Assembly Name & NSN/PN] — Reverse Engineering, Level-3 TDP Recreation & Second-Source Qualification

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Engineering Support Activity (ESA)]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Competitive Breakout Context *(Non-Binding)*

[Sponsoring Organization] currently procures **[Legacy Assembly / LRU / Mechanical or Electronic Part, NSN/PN]** on a sole-source basis due to missing, incomplete, or proprietary OEM manufacturing drawings. This effort legally recreates a complete, Unlimited-Rights **`MIL-STD-31000C` Level-3 Product Technical Data Package (TDP)** and qualifies an alternate manufacturing source through the cognizant **Engineering Support Activity (ESA)** / **Source Approval Request (SAR)** process.

#### 1.2 Scope & Operational Boundaries

The Contractor shall inspect and characterize Government-furnished Golden Sample(s), execute non-destructive metrology and authorized destructive metallurgical/chemical/electronic assays, perform GD&T tolerance stack-up and functional engineering analysis, generate an Unlimited-Rights `MIL-STD-31000C` Level-3 Product TDP, manufacture and test **[Qty: 2–3]** **Prove-Out First Articles** strictly from the new TDP, and deliver a complete **SAR / Second-Source Qualification Package**.

#### 1.3 Phased Breakout Structure (Teardown Gate → TDP → Prove-Out FAI)

- **Phase 1 (Base) — Golden-Sample Inspection, Metrology & Material Assay:** Perform non-destructive 3D CMM/CT scanning and functional baseline characterization of Golden Sample(s); obtain written CO/ESA authorization prior to any destructive teardown/metallurgical sectioning; establish Clean-Room IP documentation.
- **Phase 2 (Option 1) — Engineering Reconstruction & Draft Level-3 TDP (`CDR`):** Reconstruct 3D native CAD (`STEP AP242`), `ASME Y14.5`/`Y14.41` GD&T drawings, tolerance stack-ups, PCB schematics/netlists (if electronic), material/process specs, and Acceptance Test Procedures (`ATP`); pass TDP Design Review.
- **Phase 3 (Option 2) — Prove-Out First Article Build, F3I Equivalence & `SAR` Qualification (`PCA`):** Manufacture **[Qty: 2–3]** Prove-Out articles strictly using the Phase 2 TDP (zero tribal knowledge), complete `AS9102C` First Article Inspection (`FAI`), execute back-to-back **Form-Fit-Function-Interface (`F3I`) Equivalence Testing** against an intact Golden Sample, pass Physical Configuration Audit (`PCA`), and deliver the finalized Level-3 Product TDP + `SAR` package.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents below apply **solely to the exact sections invoked in Section 3.0**. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Part & ESA Baselines (Sec. J):** `[PART-BASELINE-001]` (NSN/PN, Criticality/CSI Code & Host Interface Envelope), `[ESA-SAR-GUIDE-002]` (Cognizant ESA Source Approval Request Checklist).
- **2.2 Mandatory Tailored Standards:** `MIL-STD-31000C` (Level-3 Product TDP + Option Selection Worksheet), `ASME Y14.5` / `ASME Y14.41` (GD&T & Digital Product Definition), `ISO 10303 STEP AP242`, `AS9100D` / `AS9102C` (FAI), `ISO/IEC 17025` (Accredited Metrology & Metallurgical Testing Labs), `ASTM E112` / `ASTM E415` (Metallography & Chemical Assay, as applicable), `SAE AS5553E` / `AS6174A`, `DFARS 252.227-7013` / `10 U.S.C. § 3771` (Reverse Engineering Data Rights), `NIST SP 800-171` / `DFARS 252.204-7012`, and `FAR 31.205-46`.

### 3.0 Task Requirements

#### 3.1 Core Reverse Engineering, TDP Creation & Prove-Out Delivery (WBS 1.1)

##### 3.1.1 Phase 1 — Non-Destructive Characterization & Authorized Assay (WBS 1.1.1)

The Contractor shall execute baseline functional/performance testing and non-destructive dimensional metrology (CMM, structured-light 3D scan, industrial CT/X-ray) on **[Qty: 2]** Government-furnished Golden Samples (retaining at least one sample intact in `A-Condition` for Phase 3 comparative testing). **No destructive sectioning, depopulation, or chemical stripping may occur without written CO/ESA Teardown Authorization.** Upon authorization, perform `ISO/IEC 17025`-accredited alloy/chemical composition, hardness, heat-treat/temper, surface-coating, and PCB layer-by-layer depopulation/netlist assays (DLV-02, `DI-MISC-80508B`).

##### 3.1.2 Phase 2 — Engineering Reconstruction & Draft Level-3 TDP (WBS 1.1.2)

The Contractor shall perform independent engineering tolerance stack-up, stress/thermal/circuit analysis (deriving functional datums rather than blindly copying worn-part nominal measurements), and author a complete **`MIL-STD-31000C` Level-3 Product TDP (DLV-01, `DI-SESS-81000F`)** including native 3D CAD + `STEP AP242`, 2D `ASME Y14.5` manufacturing drawings, indentured BOM, special process specs (heat-treat, plating, NDT, conformal coat), and unit `ATP`.

##### 3.1.3 Phase 3 — Prove-Out Build, F3I Equivalence & `SAR` Package (WBS 1.1.3)

To prove the TDP is 100% build-to-print self-sufficient, the Contractor shall manufacture **[Qty: 2–3]** **Prove-Out First Articles** strictly from `DLV-01`, execute `AS9102C` **First Article Inspection (DLV-05B, `DI-NDTI-82326`)**, conduct back-to-back **`F3I` Comparative Equivalence Testing** against the intact Golden Sample (DLV-05C, `DI-NDTI-80809B`), redline any drawing discrepancies discovered during build, pass **PCA (DLV-06, `DI-SESS-81022E`)**, and deliver the complete **ESA Source Approval Request (`SAR`) Qualification Package (DLV-03)**.

#### 3.2 Engineering Discipline, Tolerance Integrity & Configuration Control (WBS 1.2)

- **Design Intent Over Blind Scanning:** Verify that all reconstructed dimensions, geometric tolerances, material specs, and surface finishes satisfy host functional/interchangeability envelopes (`DLV-04`, `DI-SESS-81248B`) across worst-case tolerance stack-ups—not merely duplicating a single sample's as-measured wear.
- **Technical Reviews & PCA:** Govern Teardown Authorization Review, Draft TDP Review (`CDR`), and `PCA` via a **TRPP (DLV-07A, `DI-SESS-82168`)** delivered ≥10 bus. days prior; zero open Critical RFAs required in **Minutes (DLV-07C, `DI-ADMN-81250C`)**.

#### 3.3 Accredited Metrology, Assay Labs & `F3I` Equivalence Testing (WBS 1.3)

All dimensional metrology, metallurgical/chemical assays, and `F3I` comparative environmental/functional tests shall be performed by **`ISO/IEC 17025`-accredited laboratories** with NIST-traceable calibration certificates. Deliver **Equivalence Test Plans (DLV-05A, `DI-NDTI-80566A`)** ≥15 bus. days pre-test and **Test Reports (DLV-05C, `DI-NDTI-80809B`)** with raw comparative datasets.

#### 3.4 Critical Safety Item (`CSI`) & Hazard Verification (WBS 1.4)

Where the target assembly is designated a **Critical Safety Item (`CSI`) / Flight-Critical Part**, conduct a **Failure Modes & Hazard Equivalence Analysis (DLV-08, `DI-SAFT-80101D` tailored)** verifying zero new failure modes, fatigue-life degradation, or prohibited hazardous materials (`RoHS`/chromate/cadmium handling) relative to the OEM baseline.

#### 3.5 Program Management, Schedule & Review Clock (WBS 1.5)

Maintain a concise **CWBS (`DI-MGMT-81334D`)**, logic-linked **Native IMS (DLV-09, `DI-MGMT-81861D` tailored)**, and monthly progress/risk briefs (`DLV-07B/C/D`).
- **Bilateral Buyer Review Clock:** Buyer/ESA will approve or return consolidated comments on Approval (`A`) CDRLs (including Teardown Authorization and Draft TDP) within **ten (10) business days** of receipt.

#### 3.6 Clean-Room IP Clearance, `DAL` & Unlimited-Rights TDP (WBS 1.4)

- **Clean-Room / Lawful Reverse Engineering Protocol:** Document lawful acquisition of Golden Samples, independent measurement/assay records, and clean-room engineering provenance in the **DAL (DLV-10A, `DI-MGMT-81453C`)** confirming **zero (0) unauthorized use of restricted OEM proprietary drawings or trade secrets** (`10 U.S.C. § 3771` / `FAA PMA` / commercial fair-use standards).
- **Unlimited-Rights Level-3 TDP (`DFARS 252.227-7013`):** Deliver the finalized **`MIL-STD-31000C` Level-3 Product TDP (DLV-01)** and `SAR` package with **100% Unlimited Rights** (zero restrictive legends) so the Buyer may competitively solicit any qualified manufacturer worldwide.

#### 3.7 CUI Protection & Counterfeit Prevention (WBS 1.5)

Safeguard all CUI/export-controlled TDP data per `NIST SP 800-171` / `DFARS 252.204-7012` (72h reporting) and enforce `SAE AS5553E` / `AS6174A` authorized sourcing for all raw materials and electronic components used in Prove-Out builds.

#### 3.8 Packaging, Preservation & Golden-Sample Return (WBS 1.6)

- **3.8.1 Phase-In:** Receive, photograph, and log Golden Samples within 5 business days of delivery.
- **3.8.2 PHS&T & Sample Return:** Package and return intact `A-Condition` Golden Sample(s), sectioned assay coupons, and Prove-Out First Articles per `MIL-STD-2073-1E` / `ASTM D3951` with `MIL-STD-130N` `IUID` markings on Prove-Out units.
- **3.8.3–3.8.4 Training & Provisioning — [RESERVED — Excluded from Base Contract].**

#### 3.9 Golden-Sample GFP Bailment & Buyer Obligations (Non-CWBS)

Account for all Government-furnished Golden Samples per `FAR 52.245-1` (receipt inspection ≤5 bus. days). Buyer will furnish Golden Sample(s), `[PART-BASELINE-001]`, ESA review participation, written Teardown Authorization, and enforce the 10-business-day review clock.

#### 3.10 Place of Performance, Travel, Non-Personal Services & Key Personnel

Reverse engineering, metrology, and prove-out manufacturing at Contractor/accredited lab facilities; COR travel concurrence ≥5 bus. days prior (`FAR 31.205-46`); Non-Personal Services (`FAR 37.104`), CO-only modification authority, and ≤10-business-day Lead Reverse-Engineering / Materials Engineer backfill.

### 4.0 Performance Requirements Summary (PRS)

`[RESERVED — Not Applicable to Prescriptive SOW; Acceptance Governed by Section E, Prove-Out FAI/PCA & ESA SAR Approval]`

### 5.0 Acronyms, Abbreviations & Definitions

`ATP` (Acceptance Test Procedure), `CDR` (Critical Design Review), `CMM` (Coordinate Measuring Machine), `CSI` (Critical Safety Item), `CT` (Computed Tomography), `DAL` (Data Accession List), `ESA` (Engineering Support Activity), `F3I` (Form-Fit-Function-Interface), `FAI` (First Article Inspection), `GD&T` (Geometric Dimensioning & Tolerancing), `GFP` (Government-Furnished Property), `ICD` (Interface Control Document), `IUID` (Item Unique Identification), `NDT` (Non-Destructive Testing), `NSN` (National Stock Number), `PCA` (Physical Configuration Audit), `SAR` (Source Approval Request), `TDP` (Technical Data Package), `TRPP` (Technical Review Presentation Package).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F`)

| WBS Code | Level | WBS Element Title | SOW Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Reverse Engineering, TDP Creation & Prove-Out Build | 3.1 | Parent Summary |
| 1.1.1 | 3 | Phase 1: Golden-Sample Inspection, 3D/CT Metrology & Assay | 3.1.1 | DLV-02 |
| 1.1.2 | 3 | Phase 2: Tolerance Stack-Up, CAD Reconstruction & Draft TDP | 3.1.2 | DLV-01, DLV-04 |
| 1.1.3 | 3 | Phase 3: Prove-Out Build, `FAI`, `F3I` Testing & `SAR` Package | 3.1.3 | DLV-03, DLV-05B–C, DLV-06 |
| 1.2 | 2 | Engineering Discipline, Interface Verification & `PCA` | 3.2 | DLV-04, DLV-06, DLV-07A |
| 1.3 | 2 | Accredited Lab Metrology, Assay & `F3I` Equivalence Test | 3.3 | DLV-05A–C |
| 1.4 | 2 | `CSI` Safety Equivalence, Clean-Room IP & Unlimited-Rights TDP | 3.4, 3.6 | DLV-08, DLV-10A |
| 1.5 | 2 | Program Management, Cyber & Counterfeit Prevention | 3.5, 3.7, 3.10 | DLV-07B–D, DLV-09 |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

*`A (10d)` = Formal Approval subject to 10-business-day Buyer/ESA review clock; `I` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | `MIL-STD-31000C` Level-3 Product TDP (Native CAD, STEP AP242, BOM, ATP — Unlimited Rights) | DI-SESS-81000F | 1.1.2 | Draft CDR / Final PCA | A (10d) |
| DLV-02 | Metrology, 3D/CT Scan, Metallurgical/Chemical Assay & Tolerance Stack-Up Report | DI-MISC-80508B | 1.1.1 | Phase 1 Exit | A (10d) |
| DLV-03 | ESA Source Approval Request (`SAR`) Second-Source Qualification Package | DI-MISC-80508B | 1.1.3 | Phase 3 Exit (PCA) | A (10d) |
| DLV-04 | Host Interface & Interchangeability Verification Document (`ICD`) | DI-SESS-81248B | 1.2 | Phase 2 / PCA | A (10d) |
| DLV-05A | `F3I` Comparative Equivalence Test Plan | DI-NDTI-80566A | 1.3 | **Test - 15 bus. days** | A (10d) |
| DLV-05B | Prove-Out Article `AS9102C` First Article Inspection (`FAI`) Report | DI-NDTI-82326 | 1.1.3 | Pre-F3I / PCA | A (10d) |
| DLV-05C | `F3I` Back-to-Back Equivalence Test Report (Accredited Lab Data) | DI-NDTI-80809B | 1.3 | **10 bus. days post-Test** | A (10d) |
| DLV-06 | Physical Configuration Audit (`PCA`) Summary Report & Certification | DI-SESS-81022E | 1.2 | Phase 3 Exit | A (10d) |
| DLV-07A | Technical Review Presentation Package (`TRPP` — Teardown, CDR, PCA) | DI-SESS-82168 | 1.2 | **10 bus. days pre-Gate** | A (10d) |
| DLV-07B | Meeting Agenda (Reviews & ESA Checkpoints) | DI-ADMN-81249C | 1.5 | **5 bus. days prior** | I |
| DLV-07C | Meeting Minutes & Action Item / RFA Closure Log | DI-ADMN-81250C | 1.5 | **5 bus. days post** | A (5d) |
| DLV-07D | Presentation Material (Monthly Status & Technical Briefs) | DI-ADMN-81373 | 1.5 | Monthly | I |
| DLV-08 | `CSI` Safety & Failure-Mode Equivalence Assessment (`SSHAR` Tailored) | DI-SAFT-80101D | 1.4 | Phase 2 / PCA | A (10d) |
| DLV-09 | Contract Work Breakdown Structure & Native `IMS` Schedule | DI-MGMT-81334D / DI-MGMT-81861D | 1.5 | Kickoff / Monthly | I |
| DLV-10A | Data Accession List (`DAL` — Raw Point Clouds, Lab Certs & Clean-Room IP Log) | DI-MGMT-81453C | 1.4 | Monthly (5d access) | I |

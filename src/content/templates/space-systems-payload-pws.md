---
title: "Space Systems, Proliferated LEO & Commercial-Derived Space — PWS"
shortTitle: "1.12 Space Systems & Payload Integration (PWS)"
description: "Canonical 3.1–3.10 outcome-based PWS for Proliferated LEO (pLEO / SDA PWSA) and commercial-derived space constellations—using FFP Payable Milestones, commercial bus heritage, open optical/RF standards, automated on-orbit checkout holdbacks, and lean 6-deliverable oversight."
archetypeCode: "1.12"
category: "Hardware Engineering & Systems Development"
format: "PWS"
groupSlug: "space-systems-payload"
contractTypes: "FFP Payable Milestones (w/ On-Orbit Holdback), MTA / Commercial Space"
typicalLength: "8–11 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 2
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)** on **`MIL-STD-881F Appendix F`** for **Proliferated LEO (`pLEO` / SDA PWSA / NewSpace)** constellations. Replaces Class-A space paperwork with **FFP Payable Milestones**, commercial bus/parts heritage (risk-tolerant 3–5 yr constellation refresh), open optical/RF link interoperability, and **20–25% On-Orbit Checkout (`OOC`) payment holdbacks** that align contractor profit directly with on-orbit mission performance. *(Keep the Government's QASP as a separate Section E/J companion artifact).*
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [Constellation / Tranche Name] — Proliferated LEO (`pLEO`) Space Vehicles & On-Orbit Delivery

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Space Development Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Proliferated Architecture Context *(Non-Binding)*

[Sponsoring Organization] is fielding a resilient, proliferated Low Earth Orbit (`pLEO`) tranche of **[Qty: 10–20]** commercial-derived space vehicles delivering **[Optical Mesh Transport / Tracking / ISR / PNT]** capability on an accelerated **24–30 month** delivery schedule.

#### 1.2 Scope & Operational Boundaries

The Contractor shall design, manufacture, acceptance-test, integrate with the designated Launch Service Provider, execute `LEOP`, and demonstrate **On-Orbit Checkout (`OOC`)** performance across **[Qty: X]** space vehicles compliant with Attachment 1 open cross-link/ground interoperability standards and `DoDI 3100.12` orbital debris rules.

#### 1.3 FFP Payable Milestone Structure (With On-Orbit Holdback)

- **MS 1 (`15%`, Month 5):** Open Interface Lock & Preliminary Design Gate (`PDR`).
- **MS 2 (`20%`, Month 10):** Critical Design Gate (`CDR`) & FlatSat / Ground-Link Compatibility Demo.
- **MS 3 (`25%`, Month 18):** First-Article Vehicle Acceptance (`TVAC`/Vib) & Production Readiness (`PSR`).
- **MS 4 (`20%`, Month 24):** Tranche Shipment, Launch Integration (`CLA`/`LRR`) & Launch.
- **MS 5 (`20%` Holdback, Launch + 60–90 Days):** Verified **On-Orbit Checkout (`OOC`)** & Interoperability Pass across ≥90% of launched vehicles.

### 2.0 Applicable Documents & Tailored Commercial-Space Baselines

Documents below apply **solely to the exact sections invoked in Section 3.0**. Order of precedence follows `FAR 52.215-8`. Heavyweight Class-A `TOR`/`EEE-INST-002` part-by-part screening is **waived** in favor of Contractor-assumed commercial heritage backed by the **MS 5 On-Orbit Holdback**.

- **2.1 Governing Mission Baselines (Sec. J):** `[PLEO-SPEC-001]` (Orbit, Link Budget, Latency & Design Life Thresholds), `[OPT-RF-ICD-002]` (Open Optical Inter-Satellite Link / RF Ground Standard), `[LV-ICD-003]` (Launch Dispenser ICD).
- **2.2 Mandatory Tailored Standards:** `MIL-STD-881F Appendix F` (Tailored Level 2–3), `10 U.S.C. § 4401` (Open Optical/RF/Ground ICDs), `DoDI 3100.12` (≤5-Yr LEO De-Orbit & Debris Mitigation), `SPD-5` (Space Cyber & Command Auth), `SAE AS5553E` / `Section 889` (FOCI/Counterfeit), `NIST SP 800-171` / `DFARS 252.204-7012`, and `FAR 31.205-46`.

### 3.0 Performance Requirements

#### 3.1 Core Constellation Delivery & On-Orbit Performance (`App F` — WBS 1.1)

##### 3.1.1 Space Vehicle Production & Open Interoperability (WBS 1.1.1)

- **Required Result:** Deliver **[Qty: X]** space vehicles meeting `[PLEO-SPEC-001]` mission performance and plug-and-play optical/RF interoperability with other tranche vendors.
- **Performance Standards:** **100%** of delivered vehicles pass FlatSat/ground link compatibility and open-interface interoperability tests (`[OPT-RF-ICD-002]`, DLV-01) prior to `PSR`; meet tranche delivery schedule within ≤30 days of Launch Window lock.

##### 3.1.2 Launch Integration, `LEOP` & On-Orbit Checkout (`OOC`) (WBS 1.1.2)

- **Required Result:** Safely integrate onto the launch vehicle, deploy on orbit, and prove operational mission performance before final milestone release.
- **Performance Standards:** Deliver `CLA` FEM models on schedule; pass `LRR`; complete `LEOP` and **On-Orbit Checkout (`OOC`, DLV-02)** verifying **100% of Attachment 1 Threshold mission metrics** (link throughput, pointing/tracking accuracy, encrypted TT&C) across **≥90%** of launched tranche vehicles.

#### 3.2 Open Space Interfaces & Lean Configuration Visibility (WBS 1.2)

- **Required Result:** Guarantee multi-vendor constellation interoperability without imposing Class-A SE paperwork.
- **Performance Standards:** Formal `SEMP`, `DEMP`, and `CMP` binders are **waived**. Deliver **Unlimited-Rights Optical/RF/Ground Open ICDs (DLV-01, `DI-SESS-81248B`)** and maintain continuous Buyer read-only access to the Contractor's digital baseline (`DAL`, DLV-05) and flight-software release tags (`DI-IPSC-81442A`).

#### 3.3 Commercial-Derived Environmental Acceptance & Witnessing (WBS 1.3)

- **Required Result:** Validate workmanship and flight survivability using risk-tailored commercial-space acceptance testing.
- **Performance Standards:** Execute proto-qualification on Unit 1 and workmanship acceptance (`TVAC` cycles, random vibration, functional baseline) on all flight units per Contractor's commercial-space QMS; provide ≥5 bus. days' witness notice and deliver **Acceptance & `OOC` Telemetry Reports (DLV-02, `DI-NDTI-80809B`)**.

#### 3.4 Launch Range Safety & 5-Year Orbital Debris Disposal (WBS 1.4)

- **Required Result:** Satisfy launch-range safety authorities and responsible space stewardship.
- **Performance Standards:** Obtain Range Safety approval and deliver a compliant **Orbital Debris Assessment & 5-Year De-Orbit Plan (`ODAR` / `SAR`, DLV-03, `DI-SAFT-80102D`)** prior to `LRR - 90 days`; verify active end-of-life passivation/de-orbit propellant margin.

#### 3.5 Lean Tranche Controls & 5-Day Review Clock (WBS 1.5)

- **Required Result:** Track tranche build velocity against the fixed launch manifest with zero reporting drag.
- **Performance Standards:** Deliver a concise monthly **Tranche Production, Launch-Readiness & Top-5 Risk Tracker (DLV-04, `DI-ADMN-81373` tailored)** (`IPMDAR`/`CFSR` waived). Buyer reviews Approval (`A`) deliverables within **five (5) business days**.

#### 3.6 Commercial Bus IP vs. Open Interoperability Rights (`DAL`) (WBS 1.4)

- **Required Result:** Protect commercial spacecraft bus IP while securing Government interoperability and ground-command rights.
- **Performance Standards:** Contractor retains Background IP in commercial spacecraft bus hardware (`DFARS 252.227-7015`); Government receives **Unlimited Rights** in Open Optical/RF/Ground ICDs (`DLV-01`), command/telemetry databases, and `OOC` performance data, with supporting test evidence indexed in the **DAL (DLV-05, `DI-MGMT-81453C`)**.

#### 3.7 `SPD-5` Space Cyber, Command Auth & FOCI-Free Supply Chain (WBS 1.5)

- **Required Result:** Harden spacecraft command links and supply chains against adversarial takeover.
- **Performance Standards:** Implement `SPD-5` encrypted/authenticated TT&C, signed on-orbit `FSW` updates, **zero (0) `Section 889`/FOCI prohibited components**, and deliver a concise **Space Cyber Attestation & CycloneDX `SBOM` (DLV-06, `DI-MGMT-82001A` / `DI-SCRE-82505`)** prior to `FRR`.

#### 3.8 Operations Handover & Commercial Manuals (WBS 1.6)

- **3.8.1 Kickoff:** Stand up digital repo (`DAL`) and ICD sync within 10 bus. days of award.
- **3.8.2–3.8.4 Operations Transition:** Deliver commercial **Flight Ops & Command Guides** (`DI-TMSS-80527D` via DAL), conduct joint `LEOP` rehearsals, and provide optional on-orbit anomaly engineering support post-`OOC`.

#### 3.9 Government Launch Manifest & Buyer Obligations (Non-CWBS)

Buyer coordinates Launch Service Provider manifest/dispenser access, `COMSEC`/crypto keys (if applicable), ITU/spectrum filings, Ground TT&C test windows, and enforces the **5-business-day** review clock.

#### 3.10 Place of Performance, Travel & Key Personnel

Contractor factory/test facilities, launch range, and Mission Operations Center; travel is milestone-inclusive; enforce Non-Personal Services (`FAR 37.104`) and CO-only modification authority.

### 4.0 Performance Requirements Summary (PRS / Payable Milestone & `OOC` Holdback Matrix)

*(Note: Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| PWS Ref & WBS | Payable Milestone / Objective | Performance Standard | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Holdback |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1, 3.2) | MS 1–2: Open ICD, CDR & FlatSat | Open Optical/RF/Ground ICD locked; FlatSat proves link compatibility | 100% `[OPT-RF-ICD-002]` compliance; 0 Crit RFAs | Witnessed FlatSat + DLV-01 | Hold MS 1/2 invoice until interface gaps closed |
| PO-2 (3.1.1, 3.3) | MS 3–4: Tranche AI&T & Launch | Flight units pass acceptance (`TVAC`/Vib), `ODAR`, `SPD-5` & `LRR` | 100% flight units pass ATP; Range & Cyber cleared | Witnessed ATP + DLV-02, 03, 06 | Hold shipment/MS 3–4 invoice; rework at Contractor cost |
| PO-3 (3.1.2) | MS 5: On-Orbit Checkout (`OOC` Holdback) | Tranche completes `LEOP` & passes 100% Threshold mission metrics on orbit | ≥90% launched vehicles pass 100% `OOC` thresholds | Live `OOC` Telemetry (DLV-02) | **20% Contract Price Holdback** pro-rated or forfeited for dead-on-arrival vehicles |
| PO-4 (3.5, 3.7) | Schedule Transparency & FOCI/Cyber | Monthly launch-readiness tracker; zero FOCI/§889 parts or cyber failures | ≥95% on-time tracker; 0 §889 parts; 0 Crit CVEs | Audit of DLV-04, 05, 06 | Quarantine & replace non-compliant hardware at Contractor cost |

### 5.0 Acronyms, Abbreviations & Definitions

`AI&T` (Assembly, Integration & Test), `ATP` (Acceptance Test Procedure), `CDR` (Critical Design Review), `CLA` (Coupled Loads Analysis), `DAL` (Data Accession List), `FOCI` (Foreign Ownership, Control or Influence), `FRR` (Flight Readiness Review), `FSW` (Flight Software), `ICD` (Interface Control Document), `LEOP` (Launch & Early Orbit Operations), `LRR` (Launch Readiness Review), `ODAR` (Orbital Debris Assessment Report), `OOC` (On-Orbit Checkout), `PDR` (Preliminary Design Review), `pLEO` (Proliferated Low Earth Orbit), `PRS` (Performance Requirements Summary), `PSR` (Pre-Ship Review), `PWSA` (Proliferated Warfighter Space Architecture), `QASP` (Quality Assurance Surveillance Plan), `SBOM` (Software Bill of Materials), `SPD-5` (Space Policy Directive 5), `TT&C` (Telemetry, Tracking & Command), `TVAC` (Thermal Vacuum).

### Appendix A: Aligned Product-Oriented WBS (`MIL-STD-881F Appendix F` Tailored)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Proliferated Space Vehicles & Launch/On-Orbit Delivery | 3.1 | Parent Summary |
| 1.1.1 | 3 | Commercial-Derived Space Vehicles & Open Interoperability | 3.1.1 | DLV-01, DLV-02 |
| 1.1.2 | 3 | Launch Integration (`CLA`), `LEOP` & On-Orbit Checkout (`OOC`) | 3.1.2 | DLV-02, DLV-03 |
| 1.2 | 2 | Open Optical/RF/Ground Interfaces & Digital Baseline | 3.2 | DLV-01, DLV-05 |
| 1.3 | 2 | Commercial-Space Acceptance (`TVAC`/Vib) & `OOC` Verification | 3.3 | DLV-02 |
| 1.4 | 2 | Range Safety, Orbital Debris (`ODAR`) & Data/IP (`DAL`) | 3.4, 3.6 | DLV-03, DLV-05 |
| 1.5 | 2 | Tranche Controls, `SPD-5` Space Cyber & Operations Handover | 3.5, 3.7, 3.8 | DLV-04, DLV-06 |

### Appendix B: Streamlined Space Deliverable Schedule (6 Lean Deliverables)

*`A (5d)` = Formal Approval subject to **5-business-day** Buyer review clock; `I` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | Open Optical/RF Inter-Satellite, Launch & Ground ICD (Unlimited Rights) | DI-SESS-81248B | 1.2 | MS 1 / MS 2 | A (5d) |
| DLV-02 | Vehicle Acceptance (`TVAC`/Vib) & On-Orbit Checkout (`OOC`) Telemetry Report | DI-NDTI-80809B | 1.3 | MS 3 / MS 5 (`OOC`) | A (5d) |
| DLV-03 | Launch Range Safety (`SAR`) & 5-Year Orbital Debris Assessment (`ODAR`) | DI-SAFT-80102D | 1.4 | LRR - 90d | A (5d) |
| DLV-04 | Monthly Tranche Production, Launch-Readiness & Top-5 Risk Tracker | DI-ADMN-81373 | 1.5 | Monthly | I |
| DLV-05 | Data Accession List (`DAL` — `CLA` Models, `FSW` Tags & Flight Ops Guides) | DI-MGMT-81453C | 1.4 | Monthly (5d access) | I |
| DLV-06 | `SPD-5` Space Cyber Attestation, Command-Auth Spec & CycloneDX `SBOM` | DI-MGMT-82001A / DI-SCRE-82505 | 1.5 | Pre-FRR | A (5d) |

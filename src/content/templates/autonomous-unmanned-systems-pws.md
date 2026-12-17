---
title: "Autonomous / Unmanned Systems (UxS) & Cyber-Physical Robotics — PWS"
shortTitle: "1.10 Autonomous / Unmanned Systems (PWS)"
description: "Canonical 3.1–3.10 cyber-physical PWS built on MIL-STD-881F Appendix G (Vehicle + Autonomy/Payload + GCS/Datalink)—with dual-speed HW/SW decoupling, OMS/STANAG 4586/ROS 2 open interfaces, NDAA §848 FOCI bans, APUC ceilings, HIL/SIL VV&A, and physical safety/DoDD 3000.09 interlocks."
archetypeCode: "1.10"
category: "Hardware Engineering & Systems Development"
format: "PWS"
groupSlug: "autonomous-unmanned-systems"
contractTypes: "FPIF, FFP Lot + Capacity Autonomy Drops, MTA / OTA / Commercial Pilot"
typicalLength: "10–14 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 2
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)** on **`MIL-STD-881F Appendix G` (Unmanned Systems)**. Solves the core acquisition failure of cyber-physical robotics by decoupling slow **Hardware Vehicle Lots (`HWCI`)** from rapid **CI/CD Autonomy Software Drops (`CSCI`)**, enforcing `NDAA §848` FOCI-free BOMs, `APUC` attritable unit-cost caps, and deterministic physical safety / Runtime Assurance (`RTA`) interlocks. *(Keep the Government's QASP as a separate Section E/J companion artifact).*
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [Unmanned / Autonomous System Name] — Cyber-Physical Platform, Autonomy & GCS Delivery

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Autonomy Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

[Sponsoring Organization] is acquiring **[Unmanned / Robotic System Name]** to deliver autonomous, interoperable **[Aerial / Surface / Ground / Edge Robotic]** capability across contested operational environments while maintaining attritable unit economics and rapid software-defined adaptability.

#### 1.2 Scope & Operational Boundaries

The Contractor shall design, build, test, and deliver **[Qty: X]** unmanned vehicles/platforms (`WBS 1.1.1`), modular payload & onboard autonomy software (`WBS 1.1.2`), and Ground Control Station (GCS) / datalink integration (`WBS 1.1.3`) meeting Attachment 1 Operational Design Domain (ODD) thresholds, `APUC` unit-cost ceilings, and `NDAA §848` FOCI-free supply-chain requirements.

#### 1.3 Dual-Speed Acquisition Structure (Hardware Lots + Continuous Autonomy Drops)

- **Hardware Track (Stage-Gated Lots):** Phase 1 Prototype Vehicles (`Qty: 4`, Safety/Range Release) → Phase 2 Production-Representative Lot (`Qty: [25]`, meeting **Unit Flyaway `APUC` ≤ [\$X]**).
- **Autonomy Software Track (Continuous 2–4 Week Drops):** Containerized autonomy, perception, and mission-planning software releases delivered via automated CI/CD, passing SIL/HIL regression and Runtime Assurance (`RTA`) safety-envelope gates without triggering hardware ECPs.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents below apply **solely to the exact sections invoked in Section 3.0**. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Operational Baselines (Sec. J):** `[ODD-SPEC-001]` (Operational Design Domain, Mission Threads & APUC Ceiling), `[ICD-UXS-002]` (Open Autonomy, Payload & GCS Interface Profile).
- **2.2 Mandatory Tailored Standards:** `MIL-STD-881F Appendix G` (Unmanned Systems WBS), `10 U.S.C. § 4401` (MOSA — `OMS/UCI`, `STANAG 4586`, `SOSA/CMOSS`, `ROS 2`/`DDS` profiles), `DoW Manual 5000.103` (Cyber-EMSO & Non-IP Bus DT&E), `DoDI 5000.61` (HIL/SIL M&S VV&A), `MIL-STD-882E` / `STPA` + `RCC 319` / tailored `MIL-HDBK-516C` *(or `ISO 10218` / `UL 3100` for commercial AMRs)*, `DoDD 3000.09` *(toggle ACTIVE if lethal/weaponized autonomy; otherwise commercial/ISR safety)*, `NDAA Section 848` / `Section 889` (FOCI-free UxS parts), `NIST SP 800-171` / `DFARS 252.204-7012`, and `FAR 31.205-46`.

### 3.0 Performance Requirements

#### 3.1 Core Cyber-Physical Execution & Delivery (`MIL-STD-881F App G` — WBS 1.1)

##### 3.1.1 Vehicle / Platform Hardware & Attritable `APUC` Lot Delivery (WBS 1.1.1)

- **Required Result:** Deliver ruggedized, modular unmanned vehicles/chassis meeting SWaP-C, endurance, and unit-cost targets.
- **Performance Standards:** **100%** of delivered vehicles pass Acceptance Test Procedure (`ATP`), match the locked `HWCI` baseline, achieve **Average Procurement Unit Cost (`APUC`) ≤ [\$X]** in Lot production, and swap modular payloads in **≤10 minutes** using standard field tools.

##### 3.1.2 Onboard Autonomy Software, Perception & Continuous Drops (WBS 1.1.2)

- **Required Result:** Deliver containerized onboard autonomy/perception software capable of safe autonomous execution inside Attachment 1 ODDs, including GPS-degraded and comms-denied scenarios.
- **Performance Standards:** Push signed autonomy software releases (`DI-IPSC-81442A`, DLV-03) on a **2–4 week cadence** with automated rollback/brick-prevention; achieve **≥[95]% mission-thread completion** across nominal and GPS-denied/EW-degraded test vignettes with **zero (0) uncommanded safety-envelope breaches**.

##### 3.1.3 Ground Control Station (GCS), Fleet C2 & Datalink Integration (WBS 1.1.3)

- **Required Result:** Enable one-to-many operator supervision, health telemetry, and resilient command/control across open GCS interfaces.
- **Performance Standards:** **100% conformance** to `[ICD-UXS-002]` (`STANAG 4586` / `OMS` / `ROS 2` open schemas); support `1:N` supervisory control with deterministic lost-link return/loiter/safe-terminate behavior and `DD Form 1494` / JF-12 spectrum compliance for all RF emitters.

#### 3.2 Systems Engineering, MOSA Open Interfaces & Dual-Speed CM (WBS 1.2)

- **Required Result:** Enforce open Vehicle/Payload/GCS boundaries and synchronized HW/SW configuration baselines without slowing software velocity.
- **Performance Standards:** Deliver **Unlimited-Rights Open Vehicle/Payload/GCS ICDs (DLV-01, `DI-SESS-81248B`)** and machine-readable **Autonomy API / IDD Schemas (`DI-IPSC-81436A`)** in Government Git. Hardware baseline changes (`HWCI`) follow formal CCB control; autonomy software drops (`CSCI`) release autonomously upon passing automated CI/CD + HIL safety gates and publishing an automated **Software Version Description (`SVD`, DLV-03, `DI-IPSC-81442A`)**.

#### 3.3 SIL/HIL Verification, M&S VV&A & Live Range/Field Testing (WBS 1.3)

- **Required Result:** Retire autonomy edge-case risk in high-fidelity SIL/HIL simulation before live range testing and verify operational performance with raw cognitive/flight telemetry.
- **Performance Standards:** Deliver an empirically correlated **SIL/HIL M&S V&V Report (DLV-04B, `DI-MSSM-81752`)** per `DoDI 5000.61` prior to live field tests; deliver Test Cards ≥5 bus. days prior; grant full Government/Range witness access; deliver **Field/Flight Test & Raw Telemetry Reports (DLV-04A, `DI-NDTI-80809B`)** capturing synchronized kinematic, sensor, and autonomy decision-state logs (`.parquet`/`.mcap`/`.csv`).

#### 3.4 Cyber-Physical Safety, Runtime Assurance (`RTA`) & Range Clearance (WBS 1.4)

- **Required Result:** Guarantee deterministic physical safety across autonomous operation, lost-link events, and human-machine teaming.
- **Performance Standards:** Implement independent hardware/firmware **Runtime Assurance (RTA)**, geofencing, and Flight/Motion Termination interlocks (`RCC 319` / `ISO 10218`); deliver an **STPA / `MIL-STD-882E` SSHAR & Pre-Flight/Range Safety Release (`SAR`, DLV-05, `DI-SAFT-80101D` / `80102D`)** before any live range test; report any safety mishap or flyaway/runaway within **≤4 hours** (`DI-SAFT-81563`). *(If `DoDD 3000.09` is toggled ACTIVE, verify human-judgment compliance evidence in DLV-05 prior to operational release).*

#### 3.5 Lean Program Controls, Unit-Cost Tracking & 5-Day Review Clock (WBS 1.5)

- **Required Result:** Maintain real-time visibility into hardware lot schedules, software drop velocity, and `APUC` unit-cost burn.
- **Performance Standards:** Deliver a monthly **Hardware Lot, Autonomy Drop Velocity, `APUC` & Top-5 Risk Tracker (DLV-06, `DI-ADMN-81373` tailored)** and maintain a Level 2–3 `Appendix G` CWBS (`DI-MGMT-81334D`).
- **Bilateral Buyer Review Clock:** Buyer will approve or return consolidated comments on Approval (`A`) deliverables within **five (5) business days** of receipt.

#### 3.6 Data Management (`DAL`) & Intellectual Property / Open Autonomy Rights (WBS 1.4)

- **Required Result:** Preserve Government freedom to integrate third-party payloads and autonomy behaviors while protecting privately funded vendor algorithms.
- **Performance Standards:** Index CAD, HIL scenarios, flight logs, and training datasets in the **DAL (DLV-07A, `DI-MGMT-81453C`)**. Maintain the **IP / Data Rights Matrix (DLV-07B, `GRID`)** per `DFARS 252.227-7013/-7014/-7017` securing **Unlimited Rights** in Vehicle/Payload/GCS Open ICDs (`DLV-01`), Government-funded autonomy software, and flight/field telemetry.

#### 3.7 `NDAA §848` FOCI-Free Supply Chain, Embedded Cyber & SBOM/AIBOM (WBS 1.5)

- **Required Result:** Eliminate foreign-adversary hardware/firmware compromises and harden RF/bus interfaces against electronic warfare and cyber exploitation.
- **Performance Standards:** Maintain **zero (0)** `NDAA Section 848` / `Section 889` / Blue UAS prohibited components (flight controllers, radios, batteries, gimbals, optics, SoCs) documented in a living **FOCI-Free BOM, SCRM Plan & CycloneDX SBOM/AIBOM (DLV-08, `DI-SCRE-82505` / `DI-MGMT-82256A`)**; enforce cryptographically signed firmware/OTA updates, `NIST SP 800-171` CUI protection, and remediate Critical/High Cyber-EMSO DT&E findings prior to fielding.

#### 3.8 Field Sustainment, Operator Kits & Transition (WBS 1.6)

- **3.8.1 Kickoff:** Stand up Git/ASoT repo and `Appendix G` baseline within 10 bus. days of award.
- **3.8.2 Commercial Field Guides & Consumable Spares:** Deliver commercial Quick-Start Operator/Maintainer Guides (`DI-TMSS-80527D` via DAL) and field-swappable attrition spares (propellers, batteries, actuators, antennas).
- **3.8.3 Operator & Autonomy Supervision Training:** Conduct hands-on `1:N` GCS operator and field-maintenance familiarization during Phase 2/3 demos.
- **3.8.4 Level-2 TDP & Production Transition:** Deliver as-built Level-2 Developmental TDP (`DI-SESS-81002F`) and containerized build pipelines in the DAL for follow-on lot competition.

#### 3.9 Government-Furnished Property, Test Ranges & Buyer Obligations (Non-CWBS)

Account for any Section J GFP payloads/radios per `FAR 52.245-1`. Buyer will furnish `[ODD-SPEC-001]`, `[ICD-UXS-002]`, scheduled flight/test range access, EW/GPS-denied emitter support, spectrum authorization support, and enforce the **5-business-day** review clock in §3.5.

#### 3.10 Place of Performance, Travel, Non-Personal Services & Key Personnel

Engineering and SIL/HIL at Contractor facilities; live testing at Government ranges/field sites. COR travel concurrence ≥5 bus. days prior (`FAR 31.205-46` / JTR); Non-Personal Services (`FAR 37.104`), `DFARS 211.106`, CO-only modification authority, and ≤10-business-day Key Lead backfill.

### 4.0 Performance Requirements Summary (PRS / Cyber-Physical SLA Matrix)

*(Note: Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| PWS Ref & WBS | Performance Objective | Performance Standard | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Incentive |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1 / 1.1.1) | Vehicle Lot Quality & `APUC` Ceiling | Vehicles pass 100% ATP, swap payloads ≤10 min, and meet attritable `APUC` | 100% ATP pass; Unit Cost ≤ `APUC` ceiling; 0 shipping damage | WAWF/DD 250 + Lot Cost Audit | Rework/replace at Contractor cost; price cap enforced per Section B |
| PO-2 (3.1.2 / 1.1.2) | Autonomy Mission Success & Cadence | Bi-weekly signed drops pass HIL/field ODD vignettes incl. GPS-denied | ≥95% mission-thread pass; 0 safety-envelope breaches; ≤4-wk drops | Witnessed Range Demo + DLV-03, 04A | Roll back non-conforming release; withhold software milestone |
| PO-3 (3.1.3, 3.2) | Open MOSA Vehicle/Payload/GCS ICDs | Unlimited-Rights ICDs & API schemas enable third-party payload/GCS swap | 100% conformance to `[ICD-UXS-002]`; 0 proprietary lock-in | Integration Test + DLV-01 Audit | Remediate interface non-conformance at Contractor cost |
| PO-4 (3.3, 3.4) | HIL/SIL VV&A & Physical Safety (`RTA`) | Empirical HIL correlation; Range Safety Release before any live test | 0 unauthorized live tests; 0 Cat I/II open hazards; mishap ≤4h | Review of DLV-04B, 05 & Range Witness | Immediate flight/test grounding until safety closure |
| PO-5 (3.7) | `NDAA §848` FOCI-Free BOM & Cyber | Zero prohibited adversary parts; signed firmware & clean SBOM/AIBOM | 0 §848/§889 parts; 0 Critical/High Cyber-EMSO findings | Audit of DLV-08 & Cyber DT&E | Immediate quarantine & full hardware replacement at Contractor cost |

### 5.0 Acronyms, Abbreviations & Definitions

`AIBOM` (AI Bill of Materials), `APUC` (Average Procurement Unit Cost), `ATP` (Acceptance Test Procedure), `CSCI` (Computer Software Configuration Item), `CWBS` (Contract Work Breakdown Structure), `DAL` (Data Accession List), `EMSO` (Electromagnetic Spectrum Operations), `FOCI` (Foreign Ownership, Control or Influence), `GCS` (Ground Control Station), `GRID` (Government Rights in Data), `HIL/SIL` (Hardware/Software-in-the-Loop), `HWCI` (Hardware Configuration Item), `ICD/IDD` (Interface Control / Design Description), `MOSA` (Modular Open Systems Approach), `ODD` (Operational Design Domain), `OMS/UCI` (Open Mission Systems / Universal Command & Control Interface), `PRS` (Performance Requirements Summary), `QASP` (Quality Assurance Surveillance Plan), `RTA` (Runtime Assurance), `SAR/SSHAR` (Safety Assessment / System Safety Hazard Analysis Report), `SBOM` (Software Bill of Materials), `SCRM` (Supply Chain Risk Management), `STPA` (Systems-Theoretic Process Analysis), `SVD` (Software Version Description), `UxS` (Unmanned Systems — UAS/USV/UGV).

### Appendix A: Aligned Product-Oriented WBS (`MIL-STD-881F Appendix G` — Unmanned Systems)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Prime Mission Product — Unmanned System (`App G`) | 3.1 | Parent Summary |
| 1.1.1 | 3 | Air / Surface / Ground Vehicle Platform (`HWCI`) | 3.1.1 | DLV-01, DLV-08 |
| 1.1.2 | 3 | Modular Payload & Onboard Autonomy Software (`CSCI`) | 3.1.2 | DLV-01, DLV-03, DLV-04A |
| 1.1.3 | 3 | Ground Control Station (`GCS`) & Datalink Integration | 3.1.3 | DLV-01, DLV-04A |
| 1.2 | 2 | Systems Engineering, MOSA Open Interfaces & Dual-Speed CM | 3.2 | DLV-01, DLV-03 |
| 1.3 | 2 | SIL/HIL M&S Verification & Live Range/Field T&E | 3.3 | DLV-04A, DLV-04B |
| 1.4 | 2 | Cyber-Physical Safety (`RTA`/`STPA`) & Data/IP (`DAL`/`GRID`) | 3.4, 3.6 | DLV-05, DLV-07A–B |
| 1.5 | 2 | Program Controls, `APUC` Tracking, FOCI SCRM & Cyber-EMSO | 3.5, 3.7, 3.10 | DLV-06, DLV-08 |
| 1.6 | 2 | Field Guides, Attrition Spares & Operator Familiarization | 3.8 | DLV-07A (Guides/TDP) |

### Appendix B: Streamlined Data Requirements List (CDRL / SDRL Matrix)

*`A (5d)` = Formal Approval subject to **5-business-day** Buyer review clock; `I` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | Vehicle / Payload / GCS Open ICD & Autonomy API Schemas (Unlimited Rights) | DI-SESS-81248B / DI-IPSC-81436A | 1.2 | Phase 1 Lock / Living Git | A (5d) |
| DLV-02 | Level-2 Developmental TDP (Native CAD/STEP & Hardware Lot Baseline) | DI-SESS-81002F | 1.1.1 | Phase 2 / Lot Transition | A (5d) |
| DLV-03 | Automated Autonomy Software Version Description (`SVD` & Release Manifest) | DI-IPSC-81442A | 1.1.2 | Every 2–4 Wk Drop (CI/CD) | I |
| DLV-04A | Field / Flight Test Report & Raw Kinematic/Cognitive Telemetry | DI-NDTI-80809B | 1.3 | **10 bus. days post-Demo** | A (5d) |
| DLV-04B | SIL/HIL Modeling & Simulation V&V Correlation Report (`DoDI 5000.61`) | DI-MSSM-81752 | 1.3 | Pre-Live Field Test | A (5d) |
| DLV-05 | STPA / `MIL-STD-882E` SSHAR, Pre-Flight Safety Release (`SAR`) & Mishap Notice | DI-SAFT-80101D / DI-SAFT-80102D | 1.4 | Pre-Live Test / ≤4h | A (5d) |
| DLV-06 | Monthly Hardware Lot, Software Drop Velocity, `APUC` & Top-5 Risk Tracker | DI-ADMN-81373 | 1.5 | Monthly | I |
| DLV-07A | Data Accession List (`DAL` — HIL Scenarios, Flight Logs, Field Guides) | DI-MGMT-81453C | 1.4 | Monthly (5d access) | I |
| DLV-07B | Intellectual Property / Data Rights Matrix (`GRID`) | Contractual Attachment | 1.4 | Award / Phase Gates | A (5d) |
| DLV-08 | `NDAA §848` FOCI-Free BOM, SCRM Plan & CycloneDX SBOM/AIBOM | DI-SCRE-82505 / DI-MGMT-82256A | 1.5 | Phase 1 / Every Release | A (5d) |

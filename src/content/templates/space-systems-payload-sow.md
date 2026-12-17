---
title: "Space Systems, Hosted Payload & Launch/Ground Integration — SOW"
shortTitle: "1.12 Space Systems & Payload Integration (SOW)"
description: "Canonical 3.1–3.10 National Security Space SOW built on MIL-STD-881F Appendix F (Space Vehicle, Launch Integration & Ground TT&C)—covering PMP/EEE-INST-002 radiation control, TVAC/acoustic/pyroshock (MIL-STD-1540E), FlatSat/DITL, CLA/LV ICD, LEOP/OOC holdbacks, DoDI 3100.12 orbital debris, and SPD-5 cyber."
archetypeCode: "1.12"
category: "Hardware Engineering & Systems Development"
format: "SOW"
groupSlug: "space-systems-payload"
contractTypes: "CPIF / FPIF (Development + On-Orbit Performance Incentives)"
typicalLength: "12–17 pages"
hasWbs: true
hasDeliverables: true
hasPrs: false
order: 1
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)** on **`MIL-STD-881F Appendix F` (Space Systems)**. Built for **Class A/B National Security Space & high-assurance missions** where zero on-orbit physical repair demands strict `PMP`/radiation-lot control, `MIL-STD-1540E` TVAC/vibro-acoustic/pyroshock qualification, Contamination Control, Launch Vehicle Coupled Loads (`CLA`), and **LEOP / On-Orbit Checkout (`OOC`)** payment holdbacks. *(For fast-turn Proliferated LEO / SDA PWSA / commercial-derived space constellations, switch to the companion **PWS** tab).*
<!-- ws-meta-end -->

## STATEMENT OF WORK (SOW)

### [Space Vehicle / Hosted Payload Name] — Space Segment, Launch Integration & Ground TT&C (`MIL-STD-881F App F`)

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Space Systems Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

[Sponsoring Organization] is acquiring **[Qty: X]** **[Space Vehicle(s) / Hosted Mission Payload(s)]** operating in **[LEO / MEO / GEO / Cislunar Orbit]** to deliver **[ISR / PNT / SATCOM / Space Domain Awareness]** capability across a **[5–10]-year** on-orbit design life.

#### 1.2 Scope & Operational Boundaries

This Statement of Work (SOW) defines the systems engineering, Space Vehicle / Payload design and AI&T (`WBS 1.1`), Launch Vehicle integration and Coupled Loads Analysis (`WBS 1.2`), Ground TT&C & Mission Data Processing integration (`WBS 1.3`), environmental qualification (`TVAC`, acoustic, pyroshock, EMC), **Launch & Early Orbit Operations (LEOP)**, and **On-Orbit Checkout (`OOC`)** through operational handover.

#### 1.3 Phased Space Acquisition Structure (PDR → CDR → PSR/FRR → Launch → OOC)

- **Phase 1 (Base) — Preliminary & Detailed Design (`SRR → PDR → CDR`):** Lock Space-to-Ground and Launch Vehicle ICDs, Parts/Materials/Processes (`PMP`) & Radiation Hardness Assurance (`RHA`), FlatSat hardware/flight-software checkout, and pass CDR.
- **Phase 2 (Option 1) — Assembly, Integration & Test (`AI&T`), Environmental Qual & `PSR`/`FRR`:** Fabricate flight vehicle(s)/payload(s), execute `MIL-STD-1540E` qualification/acceptance (`TVAC`, vibration/acoustic, pyroshock, EMI/EMC), Day-in-the-Life (`DITL`) end-to-end ground-compatibility testing, and pass Pre-Ship Review (`PSR`) & Flight Readiness Review (`FRR`).
- **Phase 3 (Option 2) — Launch Site Processing, `LRR`, `LEOP` & On-Orbit Checkout (`OOC`):** Support launch-base integration, Launch Readiness Review (`LRR`), `LEOP`, and **On-Orbit Checkout (`OOC`)**; final acceptance and **On-Orbit Performance Holdback / Orbital Incentive** release occur strictly upon verified `OOC` completion.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents below apply **solely to the exact sections invoked in Section 3.0**. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Mission Baselines (Sec. J):** `[SPACE-SPEC-001]` (Mission Performance, Orbit & Design Life Spec), `[LV-ICD-002]` (Launch Vehicle / Dispenser Interface Control Document), `[GND-ICD-003]` (Ground TT&C & Mission Data Interface Spec).
- **2.2 Mandatory Tailored Standards:** `MIL-STD-881F Appendix F` (Space Systems WBS), `MIL-STD-1540E` (Test Requirements for Launch, Upper-Stage & Space Vehicles), `EEE-INST-002` / `TOR-2006(8583)-5236` (Tailored PMP & Radiation Assurance — `TID`/`SEE`), `IEST-STD-CC1246E` (Cleanroom & Molecular/Particulate Contamination Control), `DoDI 3100.12` / `NASA-STD-8719.14` (Orbital Debris Mitigation & End-of-Life Disposal), `Space Policy Directive 5 (SPD-5)` / `CNSSP 12` (Space Cyber & `TRANSEC`/`COMSEC`), `10 U.S.C. § 4401` (MOSA), `DoDI 5000.97` (ASoT), `AS9100D`, `SAE AS5553E` / `AS6174A`, `NIST SP 800-171` / `DFARS 252.204-7012`, and `FAR 31.205-46`.

### 3.0 Task Requirements

#### 3.1 Core Space Segment, Launch & Ground Integration (`MIL-STD-881F App F` — WBS 1.1)

##### 3.1.1 Space Vehicle / Payload Engineering, Flight Software & FlatSat (WBS 1.1.1)

The Contractor shall engineer, fabricate, and integrate the spacecraft bus/mission payload, onboard flight software (`FSW`, `DI-IPSC-81442A`), and a hardware-in-the-loop **FlatSat / Engineering Testbed** validating command/telemetry, fault-protection autonomy, and safe-mode recovery prior to flight-unit integration.

##### 3.1.2 Launch Vehicle Integration & Coupled Loads Analysis (`CLA`) (WBS 1.1.2)

The Contractor shall coordinate directly with the designated Launch Service Provider (LSP) to maintain `[LV-ICD-002]`, deliver structural Finite Element Models (`FEM`) supporting Preliminary and Final **Coupled Loads Analysis (`CLA`)**, complete mechanical/electrical fit-checks, and execute launch-base encapsulation and hazardous fueling/ordnance processing through **Launch Readiness Review (`LRR`)**.

##### 3.1.3 Ground TT&C Compatibility, `LEOP` & On-Orbit Checkout (`OOC`) (WBS 1.1.3)

The Contractor shall verify end-to-end RF/optical link compatibility with the Buyer Ground TT&C Enterprise (`[GND-ICD-003]`) during `DITL` testing, execute **Launch & Early Orbit Operations (`LEOP`)** (detumble, solar-array/antenna deployment, propulsion orbit raising), and complete **On-Orbit Checkout (`OOC`)** calibrating payloads and proving 100% Threshold mission performance prior to operational handover.

#### 3.2 Systems Engineering, MOSA, Digital Engineering & Mission Assurance (WBS 1.2)

- **SEMP, Open Space Interfaces & ASoT:** Deliver a **SEMP (DLV-01A, `DI-SESS-81785B`)**, maintain **Unlimited-Rights Payload, Launch & Ground ICDs (DLV-02, `DI-SESS-81248B`)**, and maintain a living **Digital System Model (`DI-SESS-82364`)** + bi-directional **RTVM (`DI-MGMT-82133A`)**.
- **Space Parts, Materials & Processes (`PMP`) & Radiation (`RHA`):** Enforce a **PMP Control Plan (DLV-03, `DI-MISC-80508B`)** per tailored `EEE-INST-002` controlling radiation lot acceptance (`TID`/`SEE`/single-event latchup), tin-whisker mitigation, outgassing (`ASTM E595`), and `AS5553E` counterfeit screening.
- **Technical Reviews & RFA Closure:** Govern SRR, PDR, CDR, `TRR`, `PSR`, `FRR`, `LRR`, and `OOC` Handover Review via a **TRPP (DLV-04A, `DI-SESS-82168`)** delivered ≥10 bus. days prior; zero open Critical RFAs required in **Minutes (DLV-04C, `DI-ADMN-81250C`)**.

#### 3.3 Space Environmental Qualification (`MIL-STD-1540E`), `TVAC` & Contamination Control (WBS 1.3)

- **Qualification & Acceptance Campaign:** Deliver **AI&T & Environmental Test Plans (DLV-05A, `DI-NDTI-80566A`)** ≥15 bus. days pre-TRR. Execute `MIL-STD-1540E` Thermal Vacuum (`TVAC`) / Thermal Balance, random vibration/acoustic, pyroshock/separation, EMI/EMC (`MIL-STD-461G`), and ≥72-hour continuous **Day-in-the-Life (`DITL`)** mission testing, delivering **Test Reports (DLV-05B, `DI-NDTI-80809B`)** with raw telemetry and closed-loop **FRACAS (`DI-SESS-80255B`)** (100% flight-hardware anomalies closed to verified root cause before `PSR`).
- **Contamination Control:** Operate `ISO Class 7/8` cleanrooms enforcing `IEST-STD-CC1246E` particulate/molecular budgets throughout AI&T and launch-site encapsulation.

#### 3.4 Launch Range Safety, Planetary/Orbital Debris Mitigation (`DoDI 3100.12`) (WBS 1.4)

- **Range & Launch Safety:** Deliver **Missile/Launch System Safety Hazard Reports (`SSHAR`/`SAR`, DLV-06, `DI-SAFT-80101D` / `80102D`)** satisfying Eastern/Western Range (`AFSPCMAN 91-710`) hazardous-processing rules (propellants, pressure vessels, lithium batteries, RF/laser emitters, ordnance).
- **Orbital Debris Mitigation (`DoDI 3100.12`):** Deliver an **Orbital Debris Assessment Report (`ODAR` / End-of-Life Disposal Plan, DLV-06)** proving passivation and post-mission de-orbit (`≤5 years` for LEO) or graveyard disposal compliance.

#### 3.5 Program Management, Schedule, Cost & On-Orbit Incentives (WBS 1.5)

Maintain the **`Appendix F` CWBS (DLV-07A, `DI-MGMT-81334D`)**, logic-linked **Native IPMDAR IMS (DLV-07B, `DI-MGMT-81861D`)** tied to the fixed Launch Window, monthly **CFSR (`DI-MGMT-81468B`)**, and **RIO Risk Register (`DI-MGMT-81809`)**. Buyer review clock is **10 business days** on Approval (`A`) CDRLs.

#### 3.6 Data Management (`DAL`) & Space IP / Data Rights (WBS 1.4)

Index thermal/structural FEMs, radiation test logs, and as-built wafer/lot traceability in the **DAL (DLV-08A, `DI-MGMT-81453C`)**. Maintain the **GRID / IP Matrix (DLV-08B)** per `DFARS 252.227-7013/-7014/-7017` securing Unlimited Rights in Payload/Launch/Ground ICDs (`DLV-02`) and Ground TT&C/Mission command databases.

#### 3.7 Space Cybersecurity (`SPD-5`), `TRANSEC`/`COMSEC` & Supply-Chain Integrity (WBS 1.5)

Deliver a **Space & Ground Cybersecurity / `RMF` Package (DLV-09, `DI-MGMT-82001A` / `DI-SCRE-82505`)** implementing `SPD-5` principles: NSA-approved Type-1 `COMSEC`/`TRANSEC` command authentication, zero-trust ground enclave interfaces, cryptographically signed on-orbit flight-software patching, `SBOM`, and `NIST SP 800-171` CUI protection.

#### 3.8 Flight Operations Handbook, Ground Crew Training & On-Orbit Transition (WBS 1.6)

- **3.8.1 Phase-In:** Stand up ASoT repository and `Appendix F` CWBS within 15 bus. days of award.
- **3.8.2 Flight Operations & Anomaly Recovery Handbook:** Deliver the **Spacecraft/Payload Flight Operations Handbook & Command Database (`DLV-10`, `DI-TMSS-80527D` tailored)** prior to `DITL`.
- **3.8.3 Operator & Mission Rehearsal Training:** Conduct joint `LEOP` and anomaly-recovery simulations with Government satellite operators prior to `LRR`.
- **3.8.4 On-Orbit Handover & Sustaining Option:** Transition FlatSat testbed, flight software build environment, and anomaly-support engineering to the Government upon `OOC` acceptance.

#### 3.9 Government-Furnished Launch Services, Crypto & Buyer Obligations (Non-CWBS)

Buyer will furnish Launch Vehicle slot/LSP coordination (if Gov-procured launch), NSA `COMSEC`/crypto keys (`FAR 52.245-1`), Ground TT&C network scheduling (`SCN`/commercial ground), `DD 1494` / ITU spectrum filings support, and enforce the 10-business-day review clock.

#### 3.10 Place of Performance, Travel, Non-Personal Services & Key Personnel

AI&T at Contractor cleanroom/environmental facilities; launch integration at Cape Canaveral / Vandenberg / designated launch range; `LEOP`/`OOC` at designated Mission Operations Center. COR travel concurrence ≥5 bus. days prior (`FAR 31.205-46`); Non-Personal Services (`FAR 37.104`); CO-only modification authority.

### 4.0 Performance Requirements Summary (PRS)

`[RESERVED — Not Applicable to Prescriptive SOW; Acceptance Governed by Section E, PSR/FRR/LRR, On-Orbit Checkout (OOC) & Section B Orbital Incentives]`

### 5.0 Acronyms, Abbreviations & Definitions

`AI&T` (Assembly, Integration & Test), `ASoT` (Authoritative Source of Truth), `CDR` (Critical Design Review), `CLA` (Coupled Loads Analysis), `COMSEC/TRANSEC` (Communications / Transmission Security), `CWBS` (Contract Work Breakdown Structure), `DAL` (Data Accession List), `DITL` (Day-in-the-Life Test), `FEM` (Finite Element Model), `FRACAS` (Failure Reporting, Analysis & Corrective Action System), `FRR` (Flight Readiness Review), `FSW` (Flight Software), `GRID` (Government Rights in Data), `ICD` (Interface Control Document), `LEOP` (Launch & Early Orbit Operations), `LRR` (Launch Readiness Review), `LSP` (Launch Service Provider), `MOSA` (Modular Open Systems Approach), `ODAR` (Orbital Debris Assessment Report), `OOC` (On-Orbit Checkout), `PDR` (Preliminary Design Review), `PMP` (Parts, Materials & Processes), `PSR` (Pre-Ship Review), `RHA` (Radiation Hardness Assurance), `SAR/SSHAR` (Safety Assessment / System Safety Hazard Analysis Report), `SBOM` (Software Bill of Materials), `SEMP` (Systems Engineering Management Plan), `SPD-5` (Space Policy Directive 5), `TID/SEE` (Total Ionizing Dose / Single-Event Effects), `TRPP` (Technical Review Presentation Package), `TT&C` (Telemetry, Tracking & Command), `TVAC` (Thermal Vacuum).

### Appendix A: Aligned Product-Oriented WBS (`MIL-STD-881F Appendix F` — Space Systems)

| WBS Code | Level | WBS Element Title | SOW Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Space Vehicle / Mission Payload & Flight Software | 3.1.1 | DLV-02, DLV-03, DLV-05B |
| 1.2 | 2 | Launch Vehicle Integration, `CLA` & Launch Site Ops | 3.1.2 | DLV-02, DLV-06 |
| 1.3 | 2 | Ground TT&C Compatibility, `LEOP` & On-Orbit Checkout (`OOC`) | 3.1.3 | DLV-02, DLV-10 |
| 1.4 | 2 | Systems Engineering, Mission Assurance (`PMP`/`RHA`) & Reviews | 3.2 | DLV-01A, DLV-03, DLV-04A |
| 1.5 | 2 | Space Environmental Qualification (`TVAC`/`1540E`) & `DITL` | 3.3 | DLV-05A–B |
| 1.6 | 2 | Launch Safety, Orbital Debris (`ODAR`) & Data/IP (`DAL`/`GRID`) | 3.4, 3.6 | DLV-06, DLV-08A–B |
| 1.7 | 2 | Program Management, Space Cyber (`SPD-5`) & Controls | 3.5, 3.7, 3.10 | DLV-04B–C, DLV-07A–B, DLV-09 |
| 1.8 | 2 | Flight Operations Handbook, Rehearsals & On-Orbit Transition | 3.8 | DLV-10 |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

*`A (10d)` = Formal Approval subject to 10-business-day Buyer review clock; `I` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01A | Systems Engineering Management Plan (`SEMP`) & Digital System Model | DI-SESS-81785B / DI-SESS-82364 | 1.4 | SRR / PDR / CDR | A (10d) |
| DLV-02 | Payload, Launch Vehicle & Ground TT&C ICDs (Unlimited Rights) | DI-SESS-81248B | 1.1–1.3 | PDR / CDR / FRR | A (10d) |
| DLV-03 | Space Parts, Materials & Processes (`PMP`) & Radiation Assurance (`RHA`) Plan | DI-MISC-80508B | 1.4 | PDR / CDR | A (10d) |
| DLV-04A | Technical Review Presentation Package (`TRPP` — PDR, CDR, PSR, FRR, LRR, OOC) | DI-SESS-82168 | 1.4 | **10 bus. days pre-Gate** | A (10d) |
| DLV-04B | Meeting Agenda (Reviews & Launch Readiness Boards) | DI-ADMN-81249C | 1.7 | **5 bus. days prior** | I |
| DLV-04C | Meeting Minutes & Action Item / RFA Closure Log | DI-ADMN-81250C | 1.7 | **5 bus. days post** | A (5d) |
| DLV-05A | `MIL-STD-1540E` Environmental Qual (`TVAC`/Vib/EMC) & `DITL` Test Plan | DI-NDTI-80566A | 1.5 | **TRR - 15 bus. days** | A (10d) |
| DLV-05B | Environmental Qual, `DITL` & `OOC` Verification Report (+ `FRACAS`) | DI-NDTI-80809B / DI-SESS-80255B | 1.5 | **PSR / OOC** | A (10d) |
| DLV-06 | Launch Range Safety (`SSHAR`/`SAR`) & Orbital Debris Assessment (`ODAR`) | DI-SAFT-80101D / DI-SAFT-80102D | 1.6 | CDR / LRR - 90d | A (10d) |
| DLV-07A | `Appendix F` Contract Work Breakdown Structure (`CWBS`) & Dictionary | DI-MGMT-81334D | 1.7 | Kickoff / CDR | A (10d) |
| DLV-07B | Integrated Master Schedule (Native IPMDAR) & Cost/Risk Reports | DI-MGMT-81861D / DI-MGMT-81809 | 1.7 | Monthly | I |
| DLV-08A | Data Accession List (`DAL` — FEM/CLA Models, Lot Certs, Cleanroom Logs) | DI-MGMT-81453C | 1.6 | Monthly (5d access) | I |
| DLV-08B | Intellectual Property / Data Rights Matrix (`GRID`) | Contractual Attachment | 1.6 | Award / CDR | A (10d) |
| DLV-09 | Space/Ground `SPD-5` Cyber `RMF` Package, `FSW` `SVD` & CycloneDX `SBOM` | DI-MGMT-82001A / DI-SCRE-82505 | 1.7 | CDR / Pre-FRR | A (10d) |
| DLV-10 | Spacecraft/Payload Flight Operations Handbook & Command Database | DI-TMSS-80527D | 1.8 | Pre-DITL / OOC | A (10d) |

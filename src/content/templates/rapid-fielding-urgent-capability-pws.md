---
title: "MTA Rapid Fielding (DoDI 5000.80) & Urgent Capability Acquisition (DoDI 5000.81) — PWS"
shortTitle: "1.8 Rapid Fielding & Urgent Capability (PWS)"
description: "Canonical 3.1–3.10 streamlined outcome PWS for DoDI 5000.80 MTA Rapid Fielding and DoDI 5000.81 Urgent Capability Acquisition (JUON/JEON)—covering NDI/COTS delta adaptation, optional UCA definitization, 5-day review clocks, expedited Safety/IATT release, and turnkey NEF/NET/Spares/ICS."
archetypeCode: "1.8"
category: "Hardware Engineering & Systems Development"
format: "PWS"
groupSlug: "rapid-fielding-urgent-capability"
contractTypes: "FFP, FPIF, Undefinitized Contract Action (UCA / DFARS 217.74)"
typicalLength: "7–10 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 1
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)** for **`DoDI 5000.80` MTA Rapid Fielding (2–5 yr)** and **`DoDI 5000.81` Urgent Capability Acquisition (<2 yr JUON/JEON)**. Unlike prototyping templates where `§3.8` is reserved, **Section 3.8 is fully active** here—bundling New Equipment Fielding (`NEF`), New Equipment Training (`NET`), Flyaway Spares, Interim Contractor Support (`ICS`), and a Program-of-Record Sustainment Transition Option so rapidly fielded gear never becomes an unsupportable orphan. *(Keep the Government's QASP as a separate Section E/J companion artifact).*
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [Urgent / Rapid Capability Name] — Rapid Fielding & Urgent Capability Acquisition (`DoDI 5000.80` / `5000.81`)

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Rapid Capabilities Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Urgent Warfighter Need *(Non-Binding)*

[Sponsoring Organization] is executing an accelerated **`[Select: MTA Rapid Fielding (DoDI 5000.80) | Urgent Capability Acquisition (DoDI 5000.81 JUON/JEON)]`** program to field proven, mature (`TRL ≥ 7`) **[System / Capability Name]** equipment directly to operational units within **[6–24] months** of contract award.

#### 1.2 Scope & Operational Boundaries

The Contractor shall perform bounded military-delta adaptation/ruggedization of its mature commercial/NDI baseline, obtain expedited Pre-Fielding Safety and Cyber (`IATT/IATO`) Releases, manufacture and acceptance-test **[Qty: X]** fielded production units, and execute turnkey **New Equipment Fielding (NEF)**, **New Equipment Training (NET)**, **90-day Flyaway Spares Kits**, and **Interim Contractor Support (ICS)** with a priced transition option to a Program of Record (PoR).

#### 1.3 Accelerated Phased Structure & Optional UCA Definitization

- **Phase 1 — Delta Adaptation, Safety/Cyber Release & First-Unit Fit-Check (`Award + 60–120 Days`):** Complete bounded military-delta ruggedization/interface adaptation, pass delta environmental/safety/cyber release, and verify Lot 1 Unit 1 operational fit-check.
- **Phase 2 — Rapid Production, NEF/NET & Flyaway Spares (`Award + 6–18 Months`):** Deliver **[Qty: X]** `ATP`-verified, `IUID`-marked units with commercial manuals, initial spares kits, and on-site NEF/NET.
- **Option Period — Interim Contractor Support (ICS) & PoR Sustainment Transition (`12–24 Months`):** Provide Field Service Representative (FSR) support, rapid repair/replacement turnaround, and transition data handoff to the enduring sustaining organization.
- **Optional UCA Definitization Clause *(Include if awarded as UCA)*:** If initiated as an Undefinitized Contract Action under `DFARS 217.74` / `252.217-7027`, Contractor shall submit a qualifying definitization proposal within **[30–60] days** of award against the Not-to-Exceed (NTE) ceiling and support bilateral definitization within ≤180 days.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents below apply **solely to the exact delta baselines invoked in Section 3.0**. Order of precedence follows `FAR 52.215-8`. Heavyweight clean-sheet MCA documents (`SEMP`, `DEMP`, `IPMDAR`, `MRL 8` binders, `MIL-STD-31000C` Level-3 TDP) are **excluded**.

- **2.1 Governing Operational Baselines (Sec. J):** `[JUON / JEON / Rapid Fielding ORD ID]`, `[ICD-HOST-001]` (Host / Network Interface Envelope).
- **2.2 Mandatory Tailored Standards:** `DoDI 5000.80` / `DoDI 5000.81`, `10 U.S.C. § 4401` (Open External ICD), `MIL-STD-882E` (Cat I/II Pre-Fielding Safety Release), `MIL-STD-810H` / `MIL-STD-461G` (military-delta environments *only* where OEM heritage does not cover), `SAE AS5553E` / `AS6174A` (`DFARS 252.246-7007/-7008` counterfeit prevention — **non-waivable** on fielded gear), `NIST SP 800-171` / `DFARS 252.204-7012`, `MIL-STD-130N` (IUID), `MIL-STD-2073-1E` / `ASTM D3951` (PHS&T), and `FAR 31.205-46`.

### 3.0 Performance Requirements

#### 3.1 Core Mission / Technical Execution & Rapid Delivery (WBS 1.1)

##### 3.1.1 Phase 1 — NDI/COTS Delta Adaptation & First-Unit Fit-Check (WBS 1.1.1)

- **Required Result:** Adapt the mature NDI/COTS baseline to military interface, safety, and spectrum/cyber constraints without clean-sheet redesign.
- **Performance Standards:** External interfaces 100% compliant with `[ICD-HOST-001]` (DLV-01); Lot 1 Unit 1 passes witnessed operational fit-check and obtains signed **Pre-Fielding Safety Release (DLV-03)** and **IATT/IATO** prior to Lot production release.

##### 3.1.2 Phase 2 — Accelerated Production, ATP & Fielding Delivery (WBS 1.1.2)

- **Required Result:** Manufacture, test, mark, and deliver operational units on the urgent fielding schedule.
- **Performance Standards:** **100%** of **[Qty: X]** fielded units pass Acceptance Test Procedure (`ATP`) with recorded serial-number test data (DLV-02), carry `MIL-STD-130N` `IUID` markings, match the locked as-built configuration baseline (DLV-04), and arrive 100% damage-free via `DD Form 250` / `WAWF`.

#### 3.2 Lean Configuration Management & Open External Interfaces (WBS 1.2)

- **Required Result:** Lock the fielded as-built baseline and external interfaces without imposing MCA systems-engineering overhead.
- **Performance Standards:** Formal `SEMP`, `DEMP`, `SysML`, and `FCA/PCA` are **waived**. Lock the OEM commercial baseline plus military-delta redlines in an **As-Built Configuration & IUID Ledger (DLV-04, `DI-SESS-81253E`)**; maintain an **Unlimited-Rights External Open ICD (DLV-01, `DI-SESS-81248B`)**; submit any post-fit-check form/fit/function change for 5-day Government CCB concurrence before shipment.

#### 3.3 Delta Verification, OEM Heritage & Production Quality Assurance (WBS 1.3)

- **Required Result:** Validate military-delta performance rapidly by crediting existing commercial/OEM qualification heritage.
- **Performance Standards:** Accept documented OEM/commercial environmental and EMI test heritage by similarity (`DAL`, DLV-06); execute targeted physical testing **only** on uncovered military-delta environments, EMI, or safety margins; perform 100% unit `ATP` under `ISO 9001`/`AS9100D` QMS and deliver **Delta Verification & ATP Reports (DLV-02, `DI-NDTI-80809B`)** with raw telemetry.

#### 3.4 Expedited Pre-Fielding Safety Release & HSI (WBS 1.4)

- **Required Result:** Guarantee warfighter safety before operational deployment without delaying schedule.
- **Performance Standards:** **Zero (0)** units may be fielded for operational use without an approved **Pre-Fielding Safety Assessment Report / Safety Release (DLV-03, `DI-SAFT-80102D`)** closing all Cat I/II hazards; report any operational or test mishap within **≤8 hours** (`DI-SAFT-81563`).

#### 3.5 Accelerated Program Controls & 5-Day Review Clock (WBS 1.5)

- **Required Result:** Maintain weekly fielding-schedule transparency and rapid issue resolution.
- **Performance Standards:** Formal `IPMDAR`, `IMP`, and `CFSR` are **waived** (unless required for UCA cost tracking). Deliver a concise bi-weekly **Fielding Production, Risk & Delivery Burn Tracker (DLV-05, `DI-ADMN-81373` tailored)**.
- **Accelerated Bilateral Buyer Review Clock:** Buyer will approve or return consolidated comments on all Approval (`A`) deliverables within **five (5) business days** (3 business days for urgent safety/fit-check packages). Delays beyond the review clock adjust delivery milestones day-for-day.

#### 3.6 Data Management, Commercial Data Rights & DAL (WBS 1.4)

- **Required Result:** Secure operational integration and sustainment rights while respecting COTS/NDI commercial IP.
- **Performance Standards:** Index OEM test heritage, commercial drawings, and repair instructions in the **DAL (DLV-06, `DI-MGMT-81453C`)**. Commercial technical data rights follow **`DFARS 252.227-7015`** (or `FAR 12.211`), while Government-funded military-delta adaptations and the External Open ICD (DLV-01) are delivered with **Unlimited / Government Purpose Rights**.

#### 3.7 Expedited Cyber (`IATT/IATO`) & Non-Waivable Counterfeit Prevention (WBS 1.5)

- **Required Result:** Achieve rapid cyber authorization and protect fielded warfighter hardware from counterfeit or FOCI-compromised parts.
- **Performance Standards:** Deliver an expedited cyber/SBOM artifact package (`DAL`) supporting **IATT / Rapid ATO** prior to network connection; protect CUI per `NIST SP 800-171` / `DFARS 252.204-7012` (72h reporting); enforce **zero (0) counterfeit or Section 889/FOCI prohibited parts** per `SAE AS5553E` / `AS6174A` (**non-waivable** on fielded operational units).

#### 3.8 Active Turnkey Fielding: NEF, NET, Flyaway Spares, ICS & PoR Transition (WBS 1.6)

- **3.8.1 Rapid Phase-In:** Conduct Kickoff and lock the Phase 1 adaptation/fielding schedule within **5 business days** of award.
- **3.8.2 Commercial Manuals & 90-Day Flyaway Spares:** Deliver commercial-format Operator/Maintainer Manuals & Quick-Reference Cards (**DLV-07, `DI-TMSS-80527D`**) plus a **90-day Flyaway / Initial Spares Kit** with every fielded system package, packaged per `ASTM D3951` / `MIL-STD-2073-1E`.
- **3.8.3 New Equipment Fielding (NEF) & New Equipment Training (NET):** Execute on-site **NEF** checkout and hands-on **NET** operator/maintainer training (train-the-trainer) at designated operational units prior to unit handover sign-off.
- **3.8.4 Interim Contractor Support (ICS) & PoR Sustainment Transition Option:** Provide priced **Option CLINs** for 12–24 months of **ICS / Field Service Representative (FSR)** support (`≤15-day` depot/OEM repair or swap turnaround; `DFARS 252.225-7040` if OCONUS) and a **Sustainment Transition Package** handing over configuration, spares lists, and failure history to the enduring Program of Record.

#### 3.9 Government-Furnished Property, Fielding Sites & Buyer Obligations (Non-CWBS)

Account for any Section J GFP/host-platform bailment per `FAR 52.245-1` (receipt inspection ≤5 bus. days). Buyer will coordinate operational unit access for NEF/NET, host-platform fit-check windows, expedited Safety/IATT signatory boards, and enforce the **5-business-day** review clock in §3.5.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services & Key Personnel

Manufacturing at Contractor facilities; NEF/NET and optional FSR support at designated CONUS/OCONUS Government sites. Obtain COR travel concurrence ≥3 bus. days prior per `FAR 31.205-46` / JTR; enforce Non-Personal Services (`FAR 37.104`), `DFARS 211.106` identification, CO-only modification authority, and ≤5-business-day Key Lead backfill.

### 4.0 Performance Requirements Summary (PRS / Rapid Fielding SLA Matrix)

*(Note: Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| PWS Ref & WBS | Performance Objective | Performance Standard | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Incentive |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1 / 1.1.1) | Delta Fit-Check, Safety & IATT | Lot 1 Unit 1 passes fit-check; Pre-Fielding Safety Release & IATT approved | 100% ICD fit; 0 open Cat I/II hazards; on-schedule gate | Witnessed Fit-Check + DLV-01, 03 | Production lot release; no fielding prior to Safety/IATT |
| PO-2 (3.1.2 / 1.1.2) | Rapid Production & ATP Quality | Fielded units pass 100% ATP, carry IUID, and arrive damage-free on schedule | 100% ATP pass; ≥98% on-time delivery; 0 shipping damage | WAWF/DD 250 + DLV-02, 04 Audit | Replace/rework non-conforming units at Contractor expense |
| PO-3 (3.8.2–3.8.3) | Turnkey NEF, NET & Flyaway Spares | Units fielded with manuals, 90-day spares kits, and completed unit NET | 100% units handed over with signed NEF/NET acceptance | On-Site Unit Sign-Off + DLV-07 | Withhold fielding milestone until NEF/NET/spares complete |
| PO-4 (3.8.4) | Optional ICS Turnaround & Transition | Rapid repair/swap support for fielded units and clean PoR handover | ≤15 calendar days repair/swap TAT; ≥95% spares availability | Monthly ICS Log & DLV-05 Review | Fee/price reduction per Section B; CPARS impact |
| PO-5 (3.4, 3.7) | Safety, Cyber & Parts Integrity | Zero unauthorized fielding, CUI breaches, or counterfeit/FOCI parts | 0 safety violations, 0 CUI leaks, 0 counterfeit/§889 parts | Audit of DLV-03, DAL SBOM & Certs | Immediate stop-ship; quarantine & replacement at Contractor cost |

### 5.0 Acronyms, Abbreviations & Definitions

`AQL` (Acceptable Quality Level), `ATP` (Acceptance Test Procedure), `COTS` (Commercial Off-the-Shelf), `DAL` (Data Accession List), `FOCI` (Foreign Ownership, Control or Influence), `FSR` (Field Service Representative), `IATT/IATO` (Interim Authority to Test/Operate), `ICD` (Interface Control Document), `ICS` (Interim Contractor Support), `IUID` (Item Unique Identification), `JEON/JUON` (Joint Emergent / Joint Urgent Operational Need), `MTA` (Middle Tier of Acquisition), `NDI` (Non-Developmental Item), `NEF` (New Equipment Fielding), `NET` (New Equipment Training), `NTE` (Not-to-Exceed), `PoR` (Program of Record), `PRS` (Performance Requirements Summary), `QASP` (Quality Assurance Surveillance Plan), `SAR` (Safety Assessment Report), `SBOM` (Software Bill of Materials), `TAT` (Turnaround Time), `UCA` (Undefinitized Contract Action / Urgent Capability Acquisition).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F` Tailored)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Prime Mission Product — Rapid Fielding Hardware & Adaptation | 3.1 | Parent Summary |
| 1.1.1 | 3 | Phase 1: NDI/COTS Delta Adaptation & First-Unit Fit-Check | 3.1.1 | DLV-01, DLV-03 |
| 1.1.2 | 3 | Phase 2: Accelerated Production, ATP & IUID Delivery | 3.1.2 | DLV-02, DLV-04 |
| 1.2 | 2 | Lean Configuration Control & External Open ICD | 3.2 | DLV-01, DLV-04 |
| 1.3 | 2 | Delta Verification, OEM Heritage & Production QA | 3.3 | DLV-02, DLV-06 |
| 1.4 | 2 | Pre-Fielding Safety Release & Data/IP Management (`DAL`) | 3.4, 3.6 | DLV-03, DLV-06 |
| 1.5 | 2 | Accelerated Program Controls, Cyber (`IATT`) & Parts Integrity | 3.5, 3.7, 3.10 | DLV-05 |
| 1.6 | 2 | Turnkey NEF, NET, Flyaway Spares, Optional ICS & PoR Transition | 3.8 | DLV-07 |

### Appendix B: Streamlined Data Requirements List (Capped at 7 Fielding Deliverables)

*`A (5d)` = Formal Approval subject to accelerated **5-business-day** Buyer review clock; `I` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | External Host / Network Open Interface Control Document (ICD) | DI-SESS-81248B | 1.2 | Phase 1 Fit-Check | A (5d) |
| DLV-02 | Delta Verification & Unit Acceptance Test (`ATP`) Data Package | DI-NDTI-80809B | 1.3 | Fit-Check / Per Lot | A (5d) |
| DLV-03 | Pre-Fielding Safety Assessment Report (`SAR`) & Mishap Notice | DI-SAFT-80102D / DI-SAFT-81563 | 1.4 | Pre-Fielding / ≤8h | A (5d) |
| DLV-04 | As-Built Configuration & Serialized `IUID` Ledger | DI-SESS-81253E | 1.2 | Per Lot Shipment | I |
| DLV-05 | Bi-Weekly Fielding Production, Risk & ICS Status Tracker | DI-ADMN-81373 | 1.5 | Bi-Weekly | I |
| DLV-06 | Data Accession List (DAL — OEM Test Heritage, SBOM & PoR Transition Data) | DI-MGMT-81453C | 1.4 | Monthly (5d access) | I |
| DLV-07 | Commercial Operator/Maintainer Manuals, NET Quick-Cards & Spares List | DI-TMSS-80527D | 1.6 | Pre-NEF / Delivery | A (5d) |

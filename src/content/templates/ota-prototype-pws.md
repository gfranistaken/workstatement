---
title: "OTA Prototype & Follow-On Production Agreement (10 U.S.C. § 4022) — Milestone PWS"
shortTitle: "1.7 OTA Prototype Agreement (PWS)"
description: "Non-FAR Milestone Performance Work Statement for Other Transaction Authority (OTA) prototypes—using fixed-price payable milestones, custom startup-friendly IP terms, and follow-on production eligibility."
archetypeCode: "1.7"
category: "Hardware Engineering & Systems Development"
format: "PWS"
groupSlug: "ota-prototype"
contractTypes: "Fixed-Price Payable Milestones, Expenditure-Based OTA (Non-FAR)"
typicalLength: "6–9 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
editionLabel: "Government (Non-FAR OTA · 10 U.S.C. § 4022)"
order: 2
---

<!-- ws-meta-start -->
> **When to Use This Template:** Use this template for non-FAR Other Transaction prototype agreements with startups, non-traditional vendors, or consortia. It removes FAR/DFARS boilerplate, uses Agreements Officer roles, and includes the upfront statutory language needed for sole-source follow-on production.
<!-- ws-meta-end -->

## MILESTONE PERFORMANCE WORK STATEMENT (OTA PWS)

### [Prototype Capability Name] — `10 U.S.C. § 4022` Prototype Other Transaction Agreement

- **Agreement Number:** [OTA-XXXX-XXXX]
- **Statutory Authority:** `10 U.S.C. § 4022` (Prototype Projects)
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Agreements Officer (AO)]

### 1.0 Background, Scope & Agreement Structure

#### 1.1 Background & Statutory Basis *(Non-Binding)*

[Sponsoring Organization] enters into this Other Transaction Agreement (OTA) with **[Performer / Consortium Member]** under **`10 U.S.C. § 4022`** to rapidly prototype and operationally demonstrate **[Capability / System Name]**. This Agreement is **not** a procurement contract subject to the FAR or DFARS; governance is established exclusively by the Agreement Articles and this Milestone PWS.

#### 1.2 Scope, Eligibility (`§ 4022(d)`) & Follow-On Production (`§ 4022(f)`)

- **Technical Scope:** Design, fabricate, integrate, and operationally demonstrate **[Qty: X]** field-testable prototype(s) meeting Attachment 1 capability thresholds within **[12–24] months**.
- **Statutory Eligibility (`10 U.S.C. § 4022(d)`):** Performer affirms and maintains throughout performance that `[Select: (a) NTDC / nonprofit significant participation | (b) 100% small business / NTDC | (c) ≥1/3 non-Federal cost share]` is satisfied.
- **Follow-On Production Trigger (`10 U.S.C. § 4022(f)`):** This Agreement was competitively awarded. Successful completion of **Payable Milestones 1–4** (verified by written AO/AOR acceptance of Milestone 4) constitutes **successful completion of the prototype project**, establishing legal eligibility for non-competitive award of a **Follow-On Production OTA or FAR contract** for up to **[Qty: X units / \$Y ceiling]**.

#### 1.3 Fixed-Price Payable Milestone Schedule

Payment is tied strictly to objective completion of **four (4) Fixed-Price Payable Milestones** (travel and ODCs are included within milestone prices; no separate FAR voucher or cost-accounting audits apply):

- **Milestone 1 (`15%`, Month 3):** Architecture Lock, Commercial BOM & External Open Interface Spec (`ART-01`).
- **Milestone 2 (`25%`, Month 7):** Benchtop / SIL Functional Demonstration & Pre-Demo Safety Clearance (`ART-04`).
- **Milestone 3 (`35%`, Month 12):** Field-Representative Prototype Delivery & Dry-Run Checkout (`ART-03`).
- **Milestone 4 (`25%`, Month 16):** Witnessed Live Operational Demonstration, Commercial Transition Pack (`ART-02`), and `§ 4022(f)` Completion Certification.

### 2.0 Applicable Documents & Commercial Baselines

Documents listed in Section 2.0 are mandatory **ONLY** to the exact section, method, or tailoring explicitly invoked in Section 3.0. All other portions of referenced MIL-STDs, handbooks, and industry standards are provided for engineering guidance only and shall not be construed as binding contractual requirements. **FAR and DFARS clauses do not apply** unless explicitly negotiated into an Agreement Article. Order of precedence is governed by **Agreement Article [X] (Order of Precedence)** (Agreement Articles → Attachment 1 Capability Thresholds → This Milestone PWS).

- **2.1 Governing Operational Baselines:** Attachment 1 (`[Capability Thresholds & Demo Scenarios]`), Attachment 2 (`[External Host / Network Interface Envelope]`).
- **2.2 Accepted Commercial & Statutory Baselines:** Commercial OEM engineering and quality standards (`ISO 9001`, `ASME Y14.100`, `UL/CE/FCC`, `RTCA DO-160` as applicable) serve as primary baselines. Statutory non-FAR mandates apply where triggered: **Section 889 / FOCI** telecommunications prohibitions, `OSHA`/hazmat safety, and `NIST SP 800-171` *only* if CUI is furnished by the Government.

### 3.0 Performance Requirements

#### 3.1 Core Prototype Execution & Payable Milestones (WBS 1.1)

##### 3.1.1 Milestone 1 — Architecture & Open Interface Lock (WBS 1.1.1)

- **Required Result:** Finalize a producible, modular prototype architecture and lock all external physical, power, and API/data interfaces.
- **Performance Standards:** Deliver the **External Open Interface Specification (ART-01)** 100% compatible with Attachment 2 and a preliminary commercial BOM verifying zero Section 889 prohibited components.

##### 3.1.2 Milestone 2 — Benchtop / SIL Demo & Safety Clearance (WBS 1.1.2)

- **Required Result:** Prove core functional performance in a lab/SIL environment and establish safety clearance for live field testing.
- **Performance Standards:** Demonstrate ≥90% of Attachment 1 core functional thresholds in witnessed benchtop/SIL testing; obtain AOR acceptance of the **Pre-Demo Safety & Cyber Readiness Package (ART-04)**.

##### 3.1.3 Milestones 3 & 4 — Field Prototype, Operational Demo & `§ 4022(f)` Completion (WBS 1.1.3)

- **Required Result:** Deliver ruggedized prototype(s), pass live operational demonstration, and hand over a commercial transition package enabling Follow-On Production.
- **Performance Standards:** Deliver **[Qty: X]** working prototypes; pass **100% of Attachment 1 Threshold Objectives** during witnessed Operational Demonstration (`ART-03`); deliver the **Commercial Prototype Transition Package (ART-02)** (native CAD/STEP, as-built BOM, firmware/software release + SBOM, and unit-price production estimate) satisfying `10 U.S.C. § 4022(f)`.

#### 3.2 Engineering, Open Interfaces & Digital Visibility (WBS 1.2)

- **Required Result:** Maintain open external interfaces and lightweight digital visibility without DoD systems-engineering paperwork.
- **Performance Standards:** Legacy DoD documents (`SEMP`, `DEMP`, `CMP`, `TRPP`, `FCA/PCA`, `MIL-STD-31000C` Level 3) are **excluded**. Provide continuous AOR read-only access to the Performer's commercial repository (Git/CAD/issue tracker) indexed in **ART-05**, and maintain an accurate as-built configuration tag at Milestones 2, 3, and 4.

#### 3.3 Verification, Testing & Commercial Quality Assurance (WBS 1.3)

- **Required Result:** Generate objective, auditable demonstration data under commercial QMS discipline.
- **Performance Standards:** Operate under Performer's commercial QMS (`ISO 9001` or equivalent). Deliver concise commercial Test Cards ≥5 business days before witnessed demos; grant full AOR/User witness access; deliver **Demo Test & Raw Telemetry Report (ART-03)** (`.csv`/`.parquet` logs + anomaly resolution log) within 10 business days post-demo.

#### 3.4 Safety & Operator Usability (WBS 1.4)

- **Required Result:** Ensure safe operation during range/field demonstrations and intuitive operator usability.
- **Performance Standards:** **Zero (0)** live operator or range tests may proceed without AOR-accepted **Pre-Demo Safety Clearance (ART-04)** mitigating all severe/catastrophic hazards; report any test safety incident within **≤8 hours**; capture operator usability observations during Milestone 3/4 demos.

#### 3.5 Lean Program Management & Accelerated Review Clock (WBS 1.5)

- **Required Result:** Maintain real-time schedule visibility and rapid invoice/milestone turnaround.
- **Performance Standards:** Formal `IPMDAR`, `EVMS`, `CFSR`, and `DD Form 1423` CDRLs are **excluded**. Submit a concise monthly **1-Page Milestone Progress & Top-5 Risk Brief (ART-05)** and milestone demo slides ≥3 business days pre-demo.
- **Accelerated 5-Day Review & Payment Clock:** The AOR will accept or return specific, actionable written deficiencies on any Payable Milestone package within **five (5) business days** of submission; AO invoice release follows Agreement Payment Article timelines.

#### 3.6 Data Access & Bespoke Article-Level Intellectual Property (WBS 1.4)

- **Required Result:** Protect Performer's commercial Background IP while giving the Government open-interface and evaluation rights.
- **Performance Standards:** Governed exclusively by **Agreement Article [Y] (Data & Intellectual Property Rights)** and **ART-06 (Background / Foreground IP Schedule)**—*not* `DFARS 252.227-7013/-7014`:
  - **Background IP:** Performer retains 100% title and commercial licensing control over pre-existing privately funded hardware/software modules listed in `ART-06`.
  - **Open Interfaces & Test Data:** Government receives broad, royalty-free Government Purpose / Unlimited license rights to external Open Interface Specs (`ART-01`) and Government-funded demonstration telemetry (`ART-03`).
  - **Foreground IP:** Government receives negotiated Government Purpose Rights (or custom commercial license per Article [Y]) to newly funded prototype integration artifacts, with march-in/escrow remedies *only* if Performer declines or defaults on Follow-On Production.

#### 3.7 Cybersecurity & Statutory Supply-Chain Hygiene (WBS 1.5)

- **Required Result:** Maintain commercial-grade cyber hygiene and statutory supply-chain compliance.
- **Performance Standards:** Comply with **Section 889 / FOCI** component prohibitions; include a commercial **SBOM** (`CycloneDX`/`SPDX`) for embedded software/firmware in `ART-02`; operate on an isolated testbed or obtain an **IATT** prior to connecting to Government networks; apply `NIST SP 800-171` *only* if Government-furnished CUI is explicitly transferred under Agreement Article [Z].

#### 3.8 Prototype Handover, Quick-Start Guides & Follow-On Transition (WBS 1.6)

- **3.8.1 Kickoff:** Conduct virtual kickoff and open repository access within **10 business days** of Agreement execution.
- **3.8.2 Commercial Quick-Start Guides & Spares:** Deliver commercial Operator Quick-Start Guides and a bench/field spare kit with prototype units.
- **3.8.3 Hands-On Familiarization:** Provide over-the-shoulder operator orientation during Milestone 3/4 demos.
- **3.8.4 Follow-On Production (`§ 4022(f)`) Transition Pack:** Include a binding non-recurring/recurring unit-price estimate and production lead-time schedule in `ART-02` to support rapid Follow-On Production execution.

#### 3.9 Government-Furnished Property, Range Access & Buyer Obligations (Non-CWBS)

Any Government property provided for integration/test is governed by the **Agreement Property Article** (not `FAR 52.245-1`). Government will furnish Attachment 1–2 baselines, scheduled range/host-platform test windows, and enforce the **5-business-day** AOR milestone review clock in §3.5.

#### 3.10 Governance Roles, Place of Performance & Key Personnel

Only the **Agreements Officer (AO)** has authority to modify Agreement scope, milestones, price, or schedule; the **AOR** provides technical oversight and milestone verification. Primary work occurs at Performer facilities with witnessed demos at Government sites. Travel is milestone-inclusive (no separate JTR pre-approval). Notify the AOR within 5 business days of any Principal Investigator / Technical Lead change.

### 4.0 Performance Requirements Summary (Payable Milestone Verification Matrix)

| Ref & WBS | Payable Milestone | Verification Criteria | Payment Weight | Verification Method | Remedy / Holdback |
| --- | --- | --- | --- | --- | --- |
| PM-1 (3.1.1 / 1.1.1) | Milestone 1: Architecture & Open ICD | `ART-01` 100% compliant with Att. 2; BOM verified free of §889 parts | 15% | AOR Inspection of `ART-01` & BOM | Hold PM-1 invoice until interface gaps resolved |
| PM-2 (3.1.2 / 1.1.2) | Milestone 2: Benchtop Demo & Safety | ≥90% core thresholds demonstrated; `ART-04` Safety Clearance accepted | 25% | Witnessed Benchtop Demo + `ART-04` | Hold PM-2 invoice; no live testing without `ART-04` |
| PM-3 (3.1.3 / 1.1.3) | Milestone 3: Field Prototype Delivery | Ruggedized prototype(s) delivered & pass dry-run checkout | 35% | Physical Receipt & Dry-Run Witness | Hold PM-3 invoice; rework defects at Performer cost |
| PM-4 (3.1.3 / 1.1.3) | Milestone 4: Live Op Demo & `§ 4022(f)` | 100% Att. 1 Thresholds passed; `ART-02` & `ART-03` accepted | 25% | Witnessed Op Demo + `ART-02/03` | Hold PM-4 invoice & `§ 4022(f)` eligibility cert |

### 5.0 Acronyms, Abbreviations & Definitions

`AO` (Agreements Officer), `AOR` (Agreements Officer's Representative), `ART` (Milestone Artifact — non-CDRL commercial deliverable), `BOM` (Bill of Materials), `FOCI` (Foreign Ownership, Control or Influence), `IATT` (Interim Authority to Test), `ICD` (Interface Control Document), `MOSA` (Modular Open Systems Approach), `NTDC` (Non-Traditional Defense Contractor), `OTA` (Other Transaction Agreement), `RPP` (Request for Prototype Proposal), `SBOM` (Software Bill of Materials), `SIL` (System Integration Laboratory), `TRL` (Technology Readiness Level).

### Appendix A: Lightweight Milestone Work Breakdown Structure

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Artifacts |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Prototype Hardware & Software Execution | 3.1 | Parent Summary |
| 1.1.1 | 3 | Milestone 1: Architecture & External Open Interface Lock | 3.1.1 | ART-01, ART-06 |
| 1.1.2 | 3 | Milestone 2: Benchtop / SIL Demo & Safety Clearance | 3.1.2 | ART-04 |
| 1.1.3 | 3 | Milestones 3 & 4: Field Prototype, Op Demo & `§ 4022(f)` Pack | 3.1.3 | ART-02, ART-03 |
| 1.2 | 2 | Commercial Engineering, Repository & Safety/Cyber | 3.2, 3.4, 3.7 | ART-01, ART-04, ART-05 |
| 1.3 | 2 | Verification, Operational Demo & Follow-On Transition | 3.3, 3.8 | ART-02, ART-03 |
| 1.4 | 2 | Lean Agreement Management & IP Schedule | 3.5, 3.6, 3.10 | ART-05, ART-06 |

### Appendix B: Lightweight Commercial Artifact Schedule (No `DD Form 1423` Bloat)

*`A (5d)` = AOR Acceptance within **5 business days**; `I` = Information.*

| ID | Commercial Artifact Title | Format / Standard | WBS | Due / Milestone | Appr. |
| --- | --- | --- | --- | --- | --- |
| ART-01 | External Open Interface Specification (API / Mechanical / Electrical ICD) | Commercial Open Spec (PDF/MD/OpenAPI) | 1.1.1 | MS 1 / MS 4 | A (5d) |
| ART-02 | Commercial Prototype Transition Package (Native CAD/STEP, BOM, SBOM, Production Estimate) | Native Digital Repo Export | 1.1.3 | MS 4 (`§ 4022(f)`) | A (5d) |
| ART-03 | Demo Test Cards, Operational Telemetry Report (`.csv`/`.parquet`) & Anomaly Log | Commercial Report + Raw Data | 1.1.3 | MS 3 & MS 4 (+10d) | A (5d) |
| ART-04 | Pre-Demo Safety & Cyber Readiness Clearance (`IATT` / Cat I–II Hazards) | Concise Safety Memo + Mishap ≤8h | 1.1.2 | Pre-MS 2 / Live Test | A (5d) |
| ART-05 | 1-Page Monthly Milestone Progress, Top-5 Risk Tracker & Repo Index | Commercial Slide / Living Repo | 1.4 | Monthly / MS - 3d | I |
| ART-06 | Negotiated Background & Foreground IP Rights Schedule (Article [Y]) | Agreement Attachment | 1.4 | Execution / MS 4 | A (5d) |

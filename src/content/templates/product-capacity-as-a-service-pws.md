---
title: "Product-as-a-Service & Capacity-as-a-Service (XaaS) — Performance Work Statement (PWS)"
shortTitle: "3.5 Product / Capacity-as-a-Service (PWS)"
description: "Canonical 3.1–3.10 commercial-item PWS for vendor-owned, metered operational capacity (Commercial SATCOM, EO/SAR ISR-as-a-Service, Drone/Robotics-as-a-Service, GPU/HPC Compute)—with zero GFP, committed vs. burst metering, priority preemption, output data ownership, and SLA credits."
archetypeCode: "3.5"
category: "Sustainment, Operations & Managed Services"
format: "PWS"
groupSlug: "product-capacity-as-a-service"
contractTypes: "FAR Part 12 Commercial Services, FFP Subscription + Metered Burst, MSA Service Exhibit"
typicalLength: "7–10 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 1
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)** for **`FAR Part 12` / Commercial B2B Product-as-a-Service & Capacity-as-a-Service (`XaaS`)** (e.g., Commercial SATCOM/PLEO, EO/SAR Earth Observation / ISR-as-a-Service, Drone/Robotics-as-a-Service, or AI/GPU Compute-as-a-Service). Unlike `3.1–3.4`, the **Vendor owns, insures, operates, and tech-refreshes 100% of the underlying hardware/fleet (zero GFP)**—the Buyer purchases metered operational outcomes and retains ownership of generated mission outputs. *(Keep the Government's QASP as a separate Section E/J companion artifact).*
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [Service / Capacity Name] — Managed Capacity & Product-as-a-Service (`XaaS`)

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Mission Operations Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Commercial-First Context *(Non-Binding)*

[Sponsoring Organization] requires on-demand, metered **[Commercial SATCOM / Earth Observation ISR / Autonomous Robotics / Sovereign GPU Compute / Equipment]** capacity without acquiring, maintaining, or assuming obsolescence risk for capital hardware assets.

#### 1.2 Scope & Operational Boundaries

The Contractor shall own, insure, operate, maintain, and continuously technology-refresh its commercial **[Fleet / Constellation / Cluster / Equipment]** to deliver metered **[Bandwidth Mbps / Imagery Tasks / Operating Hours / GPU-Hours / Throughput Units]** via open APIs/portals meeting Section 4.0 Availability, Latency, and Priority Tasking SLAs. **Zero (0) capital hardware transfers to Buyer ownership.**

#### 1.3 Subscription, Metered Burst & Priority Tier Structure

- **Period of Performance:** Severable 12-month Base Period + four (4) 12-month Option Years (`FAR Part 12` Commercial Services).
- **Capacity Metering:** Comprises a **Committed Baseline Subscription** (`[X] units/month` guaranteed reserved capacity) plus an optional **Metered Burst / Overage Pool** (billed strictly per consumed unit up to the Section B NTE ceiling, with automated spend alerts at 75% and 90% burn).
- **Tasking Priority Tiers:** Supports **Routine** (standard SLA) and **Surge / Emergency Preemption** (guaranteed priority allocation within `[≤15 minutes]` of authorized tasking).

### 2.0 Applicable Documents & Tailored Commercial Baselines

Documents below apply **solely to the exact service and data boundaries invoked in Section 3.0**. Order of precedence follows `FAR 52.212-4` (Commercial Products and Commercial Services).

- **2.1 Governing Service Baselines (Sec. J):** `[XAAS-SLA-001]` (Service Coverage Map, Throughput Specs & Priority Tasking Rules), `[API-SPEC-002]` (Open Tasking & Telemetry Delivery API Standard).
- **2.2 Mandatory Tailored Standards:** `FAR Part 12` / `FAR 52.212-4`, `FedRAMP` Moderate/High or `SOC 2 Type II` / `ISO 27001` (per enclave sensitivity), `NIST SP 800-171` / `DFARS 252.204-7012` (if CUI tasking/outputs), `Section 889` / FOCI prohibitions, and Sovereign / U.S.-Person hosting boundaries where required in Section J.

### 3.0 Performance Requirements

#### 3.1 Core Capacity Delivery, Metering & Priority Tasking (WBS 1.1)

##### 3.1.1 Guaranteed Service Availability & Performance Throughput (WBS 1.1.1)

- **Required Result:** Deliver continuous, reliable operational capacity across contracted geographic/network coverage zones.
- **Performance Standards:** Achieve **Service Availability ≥ [99.5]%** (excluding pre-scheduled maintenance windows ≥72h advance notice); meet **Tasking-to-Delivery Latency** and output quality thresholds in `[XAAS-SLA-001]` for **≥98.0%** of completed tasks.

##### 3.1.2 Surge Preemption & Metered Usage Transparency (WBS 1.1.2)

- **Required Result:** Provide rapid surge allocation during contingency operations and auditable real-time consumption telemetry.
- **Performance Standards:** Fulfill **≥99.0%** of authorized **Surge / Emergency Priority** requests within `[≤15 minutes]` of API/portal submission; expose real-time usage metering and billing-reconciled consumption logs via self-service portal and **Monthly Utilization & SLA Report (DLV-01, `DI-MGMT-81991` tailored)**.

##### 3.1.3 Mandatory Vendor Technology Refresh & Fleet Sustainment (WBS 1.1.3)

- **Required Result:** Keep underlying vendor-owned hardware/platforms modern and free of degradation at zero extra NRE to the Buyer.
- **Performance Standards:** Contractor assumes **100%** responsibility for asset insurance, preventive/corrective maintenance, spares, and hardware lifecycle refresh; planned refreshes shall execute with **zero (0) unplanned service interruption** and backward-compatible APIs.

#### 3.2 Open Tasking APIs & Zero-Lock-In Data Formats (WBS 1.2)

- **Required Result:** Enable automated integration of delivered outputs into Buyer mission systems using open, non-proprietary formats.
- **Performance Standards:** Expose versioned, documented **Open REST/gRPC Tasking & Delivery APIs (DLV-02)** (`OpenAPI 3.x` / `STAC` / `NITF` / `Parquet` as applicable) with ≥90-day deprecation notice before breaking changes; deliver all mission outputs in non-proprietary, unencumbered formats.

#### 3.3 Continuous Telemetry Verification & Automated SLA Auditing (WBS 1.3)

- **Required Result:** Provide objective, tamper-evident service telemetry validating monthly SLA compliance and automatic credit calculations.
- **Performance Standards:** Expose machine-readable uptime, latency, quality, and outage-duration logs (`JSON`/`CSV`) reconciling **100%** of monthly invoices and automatic **Service Level Credit** calculations in `DLV-01`.

#### 3.4 Operational Safety & Regulatory Licensing (WBS 1.4)

- **Required Result:** Maintain all commercial/regulatory operating licenses (e.g., FCC, FAA, NOAA, OSHA, local permits) required to legally operate vendor assets.
- **Performance Standards:** Maintain **100% active regulatory licensing** and commercial liability coverage throughout performance; report any safety or regulatory suspension impacting capacity within **≤4 hours**.

#### 3.5 Lean Account Governance & Review Clock (WBS 1.5)

- **Required Result:** Provide responsive commercial account management and fast dispute resolution without DoD reporting overhead.
- **Performance Standards:** Deliver the **Monthly Utilization, SLA & Credit Report (DLV-01)** by the 5th business day of each month and conduct quarterly Executive Service Reviews. Buyer will adjudicate billing/SLA disputes within **ten (10) business days**.

#### 3.6 Clean Output Data Ownership vs. Vendor Platform IP (WBS 1.4)

- **Required Result:** Clearly separate Buyer ownership of generated mission outputs from Vendor ownership of underlying commercial platforms.
- **Performance Standards:** Governed by `FAR 12.211` / `DFARS 252.227-7015` and the **Service Data License Schedule (DLV-03)**:
  - **Buyer Mission Outputs & Tasking Metadata:** Buyer owns (or receives perpetual, royalty-free **Unlimited Rights** in) 100% of generated mission data, tasking parameters, and derived analytics—Contractor is **strictly prohibited** from reselling, sharing, or training external commercial AI models on Buyer tasking metadata or restricted outputs.
  - **Vendor Platform IP:** Contractor retains 100% ownership of its underlying fleet, constellation, cluster hardware, and commercial platform software.

#### 3.7 Cybersecurity, Sovereign Hosting & Tenant Isolation (WBS 1.5)

- **Required Result:** Protect sensitive Buyer tasking queues and output data from multi-tenant leakage or foreign-adversary access.
- **Performance Standards:** Maintain active `FedRAMP` Moderate/High (or `SOC 2 Type II` / `ISO 27001`) attestation (**DLV-04**); enforce cryptographic tenant isolation, `TLS 1.3` / `FIPS 140-3` encryption, `Section 889` / FOCI compliance, sovereign U.S.-person operations (where required in Sec. J), and **≤24-hour** cyber breach notification (`72h` per `DFARS 252.204-7012` for CUI).

#### 3.8 Rapid Onboarding, Portal Enablement & Exit Data Portability (WBS 1.6)

- **3.8.1 Rapid Onboarding:** Provision Buyer API keys, tenant accounts, and sandbox test access within **10 business days** of award.
- **3.8.2 Self-Service Documentation:** Maintain online API documentation, user guides, and 24/7 operational support desk access (`P1` outage response ≤30 min).
- **3.8.3 Onboarding Workshop:** Deliver one (1) virtual onboarding session for Buyer mission operators and API integrators.
- **3.8.4 Exit Data Portability & Zero-Retention Purge:** Upon contract expiration or termination, support a **60-day Exit Window** exporting 100% of Buyer-stored historical outputs in open formats at zero ransom/egress penalty, followed by certified cryptographic purge (`NIST 800-88`) of Buyer tasking metadata and data remnants.

#### 3.9 Zero GFP & Buyer Tasking Responsibilities (Non-CWBS)

**Zero (0) Government-Furnished Property (GFP)** is issued under this contract. Buyer is responsible solely for authorized user credential management, lawful mission tasking via API/portal, and timely review of monthly SLA reports.

#### 3.10 Place of Performance, Non-Personal Services & Escalation Contacts

Services are delivered from Contractor's commercial infrastructure/operating regions within approved sovereign boundaries. Enforce Non-Personal Services (`FAR 37.104`), CO-only scope/ceiling modification authority, and named 24/7 Escalation / Service Delivery Manager contacts.

### 4.0 Performance Requirements Summary (PRS / XaaS SLA & Service Credit Matrix)

*(Note: Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| PWS Ref & WBS | Performance Objective | Performance Standard | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Service Credit |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1 / 1.1.1) | Service Availability & Uptime | Continuous availability across contracted coverage zones | ≥99.5% monthly availability (excl. scheduled maint.) | Automated Telemetry & DLV-01 | 5% credit (99.0–99.49%); 15% credit (<99.0%); Chronic Failure termination |
| PO-2 (3.1.1–3.1.2) | Tasking Latency & Surge Preemption | Meet delivery latency & fulfill Priority Surge requests | ≥98.0% routine latency; ≥99.0% Surge ≤15 min | API Logs & DLV-01 Audit | 5–10% monthly invoice credit; immediate corrective action plan |
| PO-3 (3.2, 3.8.4) | Open API & Exit Data Portability | Non-proprietary output formats; zero-ransom 60-day exit export | 100% open-format delivery; 100% clean exit export | API & Exit Audit (DLV-02) | Withhold final month payment until full export & purge cert received |
| PO-4 (3.6, 3.7) | Data Sovereignty, Tenant Isolation & IP | Zero unauthorized tasking/output sharing, AI training, or breaches | 0 breaches, 0 unauthorized data use, active `FedRAMP`/`SOC2` | Security Attestation (DLV-03, 04) | Immediate suspension / termination for cause & indemnification |

### 5.0 Acronyms, Abbreviations & Definitions

`API` (Application Programming Interface), `AQL` (Acceptable Quality Level), `CUI` (Controlled Unclassified Information), `EO/SAR` (Electro-Optical / Synthetic Aperture Radar), `FOCI` (Foreign Ownership, Control or Influence), `GFP` (Government-Furnished Property), `HPC` (High-Performance Computing), `ISR` (Intelligence, Surveillance & Reconnaissance), `NRE` (Non-Recurring Engineering), `NTE` (Not-to-Exceed), `PLEO` (Proliferated Low Earth Orbit), `PRS` (Performance Requirements Summary), `QASP` (Quality Assurance Surveillance Plan), `RaaS` (Robotics-as-a-Service), `SATCOM` (Satellite Communications), `SLA` (Service Level Agreement), `XaaS` (Product / Capacity-as-a-Service).

### Appendix A: Aligned Service-Line Work Breakdown Structure

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Metered Capacity & Priority Service Delivery | 3.1 | Parent Summary |
| 1.1.1 | 3 | Committed Baseline Capacity Subscription | 3.1.1 | DLV-01 |
| 1.1.2 | 3 | Metered Surge / Burst Capacity & Preemption | 3.1.2 | DLV-01 |
| 1.1.3 | 3 | Vendor-Owned Fleet Operations & Tech Refresh (Included) | 3.1.3 | DLV-01 |
| 1.2 | 2 | Open Tasking APIs, Telemetry & SLA Auditing | 3.2, 3.3 | DLV-02, DLV-01 |
| 1.3 | 2 | Security Compliance, Data Sovereignty & License Governance | 3.4, 3.6, 3.7 | DLV-03, DLV-04 |
| 1.4 | 2 | Onboarding, 24/7 Support Desk & Exit Data Portability | 3.5, 3.8, 3.10 | DLV-01, DLV-02 |

### Appendix B: Commercial Service Deliverable Schedule (4 Lightweight Artifacts)

*`A (10d)` = Approval within 10 business days; `I` = Information.*

| ID | Service Artifact Title | Format / Standard | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | Monthly Capacity Utilization, Availability/Latency SLA & Credit Report | Commercial Portal Export (`DI-MGMT-81991` tailored) | 1.1 | Monthly (5th Bus. Day) | I |
| DLV-02 | Open Tasking & Data Delivery API Specification (`OpenAPI 3.x`) & Exit Guide | Online Docs / OpenAPI Schema | 1.2 | Onboarding / Version AR | A (10d) |
| DLV-03 | Data Ownership, Non-Training & Commercial License Schedule | Contract Attachment | 1.3 | Award / Option Renewal | A (10d) |
| DLV-04 | Annual Security Attestation (`FedRAMP` / `SOC 2 Type II` / `ISO 27001`) & Exit Purge Cert | Commercial Audit Package | 1.3 | Annual / Contract Exit | I |

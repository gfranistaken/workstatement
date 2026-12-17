---
title: "IT Managed Services, NOC/SOC & Help Desk Operations — Performance Work Statement (PWS)"
shortTitle: "3.2 IT Managed Services & NOC/SOC (PWS)"
description: "Performance Work Statement for outsourced IT operations, Tier 1–3 help desk, and network/security monitoring—with structured transition periods, response-time SLAs, and service-credit remedies."
archetypeCode: "3.2"
category: "Sustainment, Operations & Managed Services"
format: "PWS"
groupSlug: "it-managed-services"
contractTypes: "FFP Monthly Recurring + Surge CLIN, MSA Exhibit"
typicalLength: "10–14 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 10
---

<!-- ws-meta-start -->
> **When to Use This Template:** Use this template for day-to-day IT service desk, infrastructure operations, and monitoring backed by measurable response times and fee-at-risk credits. Keep the buyer’s surveillance plan (QASP) as a separate document.
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### Enterprise IT Managed Services, NOC/SOC & Service Desk Operations

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

[Sponsoring Organization] requires turnkey, ITIL v4-aligned Managed IT Services supporting approximately **[X,XXX]** end users, **[X,XXX]** endpoints, and **[XX]** cloud/on-premise enclaves across **[Geographic Locations / Time Zones]**.

#### 1.2 Outcome Scope

Scope encompasses Phase-In/Phase-Out transition, 24×7×365 Tier 1–3 Enterprise Service Desk, End-User Compute (EUC), Network & Cloud Operations (NOC), Patch & Vulnerability Management, 24×7 SOC monitoring, and Problem Management.

#### 1.3 Contract Structure

Base Year (including 30–60 day Phase-In) plus Option Years on an FFP Monthly Recurring basis with an optional Surge CLIN.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents listed in Section 2.0 are mandatory **ONLY** to the exact section, method, or tailoring explicitly invoked in Section 3.0. All other portions of referenced MIL-STDs, handbooks, and industry standards are provided for engineering guidance only and shall not be construed as binding contractual requirements. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Enterprise Baselines (Sec. J):** Buyer ITSM Platform (`[ServiceNow / Jira SM]`), Enterprise Network Topology (`[NET-ID]`).
- **2.2 Mandatory Tailored Standards:** `ISO/IEC 20000-1` & `ITIL v4`, `NIST SP 800-53 Rev 5` / `DISA STIGs` / `CMMC 2.0`, `CISA KEV`, `DoDD 8140` / DCWF, `Section 508 / WCAG 2.1 AA`, `FAR 52.237-3` (Continuity of Services), `FAR 52.245-1` (GFP), and `MIL-STD-881F`.
- **2.3 Non-Binding Reference:** *DoD CIO Enterprise IT Services Management Playbook*.

### 3.0 Performance Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.2, 1.3 & 1.4)

- **3.1.1 Enterprise Service Desk (Tiers 1–3) & EUC:** Provide multi-channel support, automated endpoint provisioning (`Intune/Jamf/SCCM`), and IAM onboarding/offboarding: **ASA ≤60s**, **Abandonment ≤5%**, **FCR ≥75%**, **Ticket Reopen ≤3%**, **CSAT ≥4.5/5.0**, Day-1 onboarding 100%, and **urgent termination access revocation ≤15 minutes** (≤4h routine) (**DLV-IT-02, `DI-MGMT-81991`**).
- **3.1.2 Cloud / Network Operations (NOC):** Maintain **≥99.9% monthly unplanned availability** across core networks/identity/cloud workloads and **≥99% automated daily backup success**.
- **3.1.3 24×7×365 SOC & Incident Response:** Triage Critical SIEM/EDR alerts **≤15 min (MTTD)**, isolate compromised endpoints **≤30 min (MTTC)**, notify Buyer CISO/ISSM **≤1 hour**, and deliver Incident Post-Mortems (**DLV-IT-04, `DI-MGMT-82002B`**).
- **Incident Priority SLAs:** **P1 Critical:** ≤15m response / ≤2h restore (95%); **P2 High:** ≤30m / ≤4h (95%); **P3 Medium:** ≤2 bus. hrs / ≤1 bus. day (92%); **P4 Low:** ≤4 bus. hrs / ≤3 bus. days (95%).

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.5)

- **ITIL Problem Management, CMDB & CAB (`DI-SESS-80858D`):** Open a formal **Problem Record & RCA (DLV-IT-05)** within ≤5 bus. days for every P1/P2 outage or incident category generating ≥10 repeat tickets/month. Maintain **≥98% CMDB accuracy** (DLV-IT-03) and route all production changes through the Buyer Change Advisory Board (CAB).

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.3)

- **Backup & Disaster Recovery Failover Drills:** Execute semi-annual live restoration/failover drills verifying **RPO ≤[4] hours** and **RTO ≤[8] hours** documented in **DLV-IT-03 (`DI-NDTI-80809B`)**.

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration (WBS 1.2)

- **Accessibility & PII Protection:** Maintain **Section 508 / WCAG 2.1 Level AA** compliance across self-service IT portals and protect employee PII/Privacy Act data. *(Physical hardware safety is `[RESERVED — Not Applicable to IT Managed Services]`.)*

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.2 & 1.5)

- **Monthly SLA Reviews & Bilateral Clock:** Deliver monthly **SLA, FCR, CSAT & Service-Credit Reports (DLV-IT-02, `DI-MGMT-81991`)** by the 5th business day and conduct monthly governance reviews (`DI-ADMN-81250C`). **Buyer Review Clock:** Buyer will issue written approval or defect comments on Approval-coded (`A`) deliverables within **10 business days** of receipt.

#### 3.6 Data Management, Repository Access (DAL) & Intellectual Property / Data Rights (GRID) (WBS 1.5)

- **Buyer ITSM Platform Ownership & DAL:** 100% of tickets, CMDB records, Knowledge Base articles, automation scripts, and monitoring logs shall reside in the Buyer-owned ITSM instance with Unlimited Rights, indexed via living **DAL (`DI-MGMT-81453C`, DLV-IT-06)**.

#### 3.7 Security, Cybersecurity, OPSEC, DD 254 & Supply Chain Risk Management (WBS 1.3 & 1.4)

- **Patch SLAs, Clearances & Offboarding:** Remediate **100% of CISA KEV / Zero-Day ≤48 hours**, **Critical (CVSS ≥9.0) ≤7 calendar days**, and **High (7.0–8.9) ≤14 calendar days** (DLV-IT-03, `DI-MGMT-82002B`). Comply with Section J DD Form 254 clearances, `DoDD 8140`/DCWF certifications, CAC/PIV badging, and immediate offboarding upon Contractor staff departure.

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.1 & 1.5)

- **3.8.1 Phase-In Transition (30–60 Days):** Execute shadowing, telephony/ITSM integration, CMDB audit, and Cutover Readiness Review with **zero (0) unplanned outages** (**DLV-IT-01**).
- **3.8.2 Sustainment / Hardware Spares — [RESERVED — Not Applicable; EUC Stock Covered Under §3.9 GFP].**
- **3.8.3 Living Knowledge Base:** Update self-service KB articles monthly to drive measurable reduction in repeat Tier-1 tickets.
- **3.8.4 Phase-Out Continuity (`FAR 52.237-3`, DLV-IT-01):** Deliver a **Phase-Out Continuity Package** ≥60 days prior to contract end and execute shadowed handover of all open tickets, CMDB/KBs, automation scripts, and CAC/GFE returns with zero service disruption.

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

- **Buyer Commitments & GFP (`FAR 52.245-1`):** Maintain custody and inventory tracking of any Section J GFP EUC laptop stock. The Buyer will furnish the enterprise ITSM/IdP instances, SIEM/EDR licenses, site badging, and the 10-business-day review clock in §3.5.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

- **24×7 Shift Coverage & Key Personnel:** Maintain 24×7×365 NOC/SOC/Service Desk staffing, Contractor ID (`DFARS 211.106`), Non-Personal Services, CO-only scope-modification authority, and ≤10-business-day backfill for Key Service Delivery Manager / SOC Lead roles.

### 4.0 Performance Requirements Summary (PRS / SLA Matrix)

*(Monthly At-Risk Service Credit Pool governed per Section B/G; Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| Ref | Performance Objective | Acceptable Quality Level (AQL) | Surveillance Method | Remedy / Fee-at-Risk |
| --- | --- | --- | --- | --- |
| **PO-1 (3.1.1)** | Service Desk FCR, ASA & CSAT | FCR ≥75%; ASA ≤60s; Reopen ≤3%; CSAT ≥4.5/5.0 | Monthly ITSM Audit (DLV-IT-02) | 2% monthly credit per missed KPI |
| **PO-2 (3.1.2)** | Core Infrastructure Availability | ≥99.9% monthly uptime; ≥99% daily backup | NOC Monitoring Logs | 3% credit (<99.9%); 5% (<99.5%) |
| **PO-3 (3.1.3, 3.7)** | SOC Response & KEV Patching | MTTD ≤15m; MTTC ≤30m; KEV ≤48h; Crit ≤7d | SIEM & Scanner Audit | 5% monthly credit per P1/KEV miss |
| **PO-4 (3.2)** | Problem Mgmt & CMDB Accuracy | RCA ≤5 bus. days; CMDB ≥98% accuracy | Monthly CAB / CMDB Audit | 2% credit + mandatory RCCA |
| **PO-5 (3.8)** | Phase-In / Phase-Out Continuity | Zero (0) unplanned outages at cutover/exit | Cutover & Exit Readiness Audit | Hold transition milestone payment |

### 5.0 Acronyms, Abbreviations & Definitions

`ASA` (Average Speed of Answer) · `CAB` (Change Advisory Board) · `CMDB` (Configuration Management Database) · `CSAT` (Customer Satisfaction) · `DCWF` (DoD Cyber Workforce Framework) · `EDR` (Endpoint Detection & Response) · `EUC` (End-User Compute) · `FCR` (First-Contact Resolution) · `ITIL` (IT Infrastructure Library) · `ITSM` (IT Service Management) · `KB` (Knowledge Base) · `KEV` (Known Exploited Vulnerability) · `MTTD/MTTC` (Mean Time to Detect / Contain) · `NOC/SOC` (Network / Security Operations Center) · `RCA` (Root Cause Analysis) · `RPO/RTO` (Recovery Point / Time Objective).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F`)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Phase-In Transition & Phase-Out Continuity | 3.8.1, 3.8.4 | DLV-IT-01 |
| 1.2 | 2 | Enterprise Service Desk (Tiers 1–3), EUC & Governance | 3.1.1, 3.4, 3.5 | DLV-IT-02 |
| 1.3 | 2 | Cloud / Network Operations (NOC), Patching & DR Drills | 3.1.2, 3.3, 3.7 | DLV-IT-03 |
| 1.4 | 2 | 24×7 Security Operations (SOC) & Incident Response | 3.1.3, 3.7 | DLV-IT-04 |
| 1.5 | 2 | Problem Management, CMDB, KB & Living Repository (DAL) | 3.2, 3.6, 3.8.3 | DLV-IT-05, DLV-IT-06 |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Due | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-IT-01 | Phase-In Cutover Plan & Phase-Out Continuity Package | DI-IPSC-81429A | 1.1 | Award +10d / Close -60d | A (10d) |
| DLV-IT-02 | Monthly SLA Performance, FCR, CSAT & Service-Credit Report | DI-MGMT-81991 | 1.2 | Monthly (5th Bus. Day) | I |
| DLV-IT-03 | Patch Compliance, CMDB Accuracy (≥98%) & DR Failover Report | DI-MGMT-82002B / DI-NDTI-80809B | 1.3 | Monthly / Semi-Annual | A (10d) |
| DLV-IT-04 | SOC Incident Response & Root-Cause Post-Mortem Report | DI-MGMT-82002B | 1.4 | Within 24h–72h of P1/P2 | A (5d) |
| DLV-IT-05 | Problem Management RCA & Repeat-Ticket Elimination Log | DI-SESS-80858D | 1.5 | ≤5 Bus. Days / Monthly | I |
| DLV-IT-06 | Living Knowledge Base, Runbooks & Data Accession List (DAL) | DI-MGMT-81453C | 1.5 | Monthly | I |

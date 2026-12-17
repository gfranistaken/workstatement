---
title: "Cloud Migration & Legacy Infrastructure Modernization — Performance Work Statement (PWS)"
shortTitle: "2.5 Cloud Migration & Modernization (PWS)"
description: "Canonical 3.1–3.10 PWS for enterprise datacenter/mainframe exit and cloud migration—covering application portfolio discovery, 6R disposition, IaC Landing Zone & FinOps cost-cap guardrails, FedRAMP/TIC 3.0 Zero Trust, wave cutover, and legacy decommission."
archetypeCode: "2.5"
category: "Software, Digital, Data & AI Engineering"
format: "PWS"
groupSlug: "cloud-migration-modernization"
contractTypes: "FFP Wave Milestones, FPIF, Modular Task Orders"
typicalLength: "9–13 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 1
---

<!-- ws-meta-start -->
> **Practitioner Note:** Structured to the **WorkStatement.com Canonical Skeleton (`1.0–5.0`, fixed `3.1–3.10`, `Appendices A–B`)**. Fills the modernization gap between greenfield app builds (`2.1`), COTS SaaS (`2.2`), and steady-state NOC/SOC (`3.2`)—preventing "lift-and-shift bill shock" via **FinOps cost-cap guardrails**, **6R portfolio disposition**, **zero-data-loss parallel wave cutovers**, and formal legacy datacenter/mainframe shutdown. *(Keep the Government's QASP as a separate Section E/J companion artifact).*
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [Enterprise Portfolio / Datacenter Name] — Cloud Migration & Legacy Infrastructure Modernization

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / CIO Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Modernization Context *(Non-Binding)*

[Sponsoring Organization] is exiting aging on-premises **[Datacenter / Legacy Mainframe / Colocation Environment]** housing **[Qty: X]** mission and business applications to improve cyber resilience, elastic scalability, and lifecycle cost predictability under `OMB Cloud Smart` / enterprise cloud strategy.

#### 1.2 Scope & Operational Boundaries

The Contractor shall execute automated portfolio discovery and **6R disposition** (Rehost, Replatform, Refactor, Repurchase, Retire, Retain), stand up a Zero-Trust **Infrastructure-as-Code (IaC) Cloud Landing Zone** with **FinOps** guardrails, execute phased **Migration Waves** with verified zero-data-loss cutovers and `FedRAMP`/`IL-4/5` ATO inheritance, and complete hypercare plus legacy infrastructure decommissioning.

#### 1.3 Phased Wave Structure (Landing Zone Gate → Migration Waves → Shutdown)

- **Phase 1 — Discovery, 6R Wave Plan & Accredited Landing Zone (`Award + 90 Days`):** Complete automated dependency mapping, lock the 6R Wave Schedule, deploy IaC Landing Zone (`Terraform`/`OpenTofu`), and obtain Landing Zone `ATO`/security authorization.
- **Phase 2 — Iterative Migration Waves (`Waves 1–N`):** Migrate application cohorts in 4–8 week waves (Low-Risk Pilot → Core Mission Apps → High-Complexity Legacy/DBs) with mock cutovers, rollback rehearsal, and 14-day post-cutover hypercare per wave.
- **Phase 3 — Legacy Decommissioning & FinOps Optimization:** Right-size cloud workloads, verify legacy license/hardware retirement and media sanitization, and hand over operations to steady-state Cloud Ops (`3.2`).

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents below apply **solely to the exact sections invoked in Section 3.0**. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Enterprise Baselines (Sec. J):** `[PORTFOLIO-INV-001]` (Target Application Inventory & Downtime Windows), `[CLOUD-ARCH-002]` (Target CSP — AWS/Azure/GCP/GovCloud — & Enterprise Identity Standards).
- **2.2 Mandatory Tailored Standards:** `NIST SP 800-53 Rev 5` / `FedRAMP` Moderate/High (or `DoD Cloud Computing SRG IL-2/4/5`), `OMB M-22-09` / `NIST SP 800-207` (Zero Trust Architecture), `CISA TIC 3.0`, `Section 508 / WCAG 2.1 AA` (for refactored UIs), `NIST SP 800-88 Rev 1` (Media Sanitization for legacy retirement), `NIST SP 800-171` / `DFARS 252.204-7012`, and `FAR 31.205-46`.

### 3.0 Performance Requirements

#### 3.1 Core Cloud Migration & Modernization Execution (WBS 1.1)

##### 3.1.1 Portfolio Discovery, Dependency Mapping & 6R Disposition (WBS 1.1.1)

- **Required Result:** Eliminate hidden east-west application dependencies before touching production workloads.
- **Performance Standards:** Discover **100%** of in-scope servers, databases, batch jobs, and external integrations within 45 days; deliver the **6R Disposition & Wave Migration Plan (DLV-01, `DI-MISC-80508B`)** specifying target cloud architecture, projected monthly cloud run-rate, and rollback criteria for every application.

##### 3.1.2 Zero-Trust IaC Cloud Landing Zone & FinOps Guardrails (WBS 1.1.2)

- **Required Result:** Provision a repeatable, secure, cost-governed multi-account/subscription cloud foundation.
- **Performance Standards:** **100%** of Landing Zone networking (`TIC 3.0`), IAM/SSO, logging, guardrails, and policy-as-code deployed exclusively via version-controlled **IaC in Government Git (DLV-02, `DI-IPSC-81431A` tailored)** (zero manual console "click-ops"); enforce mandatory **FinOps cost-allocation tags (≥99% tagged resources)**, automated budget alerts, and right-sizing rules preventing lift-and-shift cost overruns (**actual post-cutover monthly CSP spend ≤110% of Wave Plan estimate**).

##### 3.1.3 Wave Execution, Parallel Cutover & Legacy Decommissioning (WBS 1.1.3)

- **Required Result:** Migrate every wave with zero data loss, bounded downtime, verified performance parity, and clean legacy shutdown.
- **Performance Standards:** Execute a **100% reconciled Mock Cutover** and verified Rollback Drill prior to every production cutover; achieve **100.0% row/checksum data reconciliation** and **zero (0) unplanned downtime exceeding approved cutover windows**; maintain **RTO/RPO** compliance verified via post-cutover DR test; complete 14-day hypercare (`0` open Sev-1/2 defects) and issue signed **Legacy Decommission & `NIST 800-88` Sanitization Certificates** within 30 days of wave sign-off.

#### 3.2 Architecture Governance, IaC Configuration Management & Open Portability (WBS 1.2)

- **Required Result:** Prevent proprietary cloud-migration tooling lock-in and maintain immutable infrastructure configuration.
- **Performance Standards:** Store **100%** of Terraform/IaC modules, CI/CD pipelines, cutover runbooks, and Architecture Decision Records (ADRs) in Buyer-owned Git (`DLV-02`); maintain **zero (0) unapproved configuration drift** between Git and production cloud accounts (`automated drift detection ≥ daily`); document all external integration APIs in open schemas (`DI-IPSC-81436A`).

#### 3.3 Cutover Verification, Load Testing & DR Validation (WBS 1.3)

- **Required Result:** Prove functional, performance, and disaster-recovery parity before decommissioning legacy systems.
- **Performance Standards:** Execute automated smoke, integration, peak-load (`1.5×` baseline concurrency), and failover/DR tests for every migrated workload; deliver **Wave Cutover & Verification Reports (DLV-03, `DI-NDTI-80809B`)** with raw checksum reconciliation and load-test telemetry within 5 business days post-cutover.

#### 3.4 Accessibility (`Section 508`), Privacy (`PII`) & Continuity Safety (WBS 1.4)

- **Required Result:** Preserve accessibility, privacy boundaries, and operational safety across migrated applications.
- **Performance Standards:** Ensure **100%** of refactored user interfaces conform to `Section 508 / WCAG 2.1 AA`; verify **zero (0) unauthorized PII/PHI egress** during database replication/cutover (encrypted in transit `TLS 1.3` and at rest `FIPS 140-3`).

#### 3.5 Program Management, Wave Velocity & FinOps Reporting (WBS 1.5)

- **Required Result:** Maintain real-time visibility into wave readiness, cutover risk, and cloud spend trajectory.
- **Performance Standards:** Maintain a living **Wave Schedule & Cutover Dependency IMS (DLV-04, `DI-MGMT-81861D` tailored)** and monthly **Wave Velocity, Risk & FinOps Cost-Variance Scorecard (DLV-05, `DI-MGMT-81991`)**.
- **Bilateral Buyer Review Clock:** Buyer will approve or return consolidated comments on Approval (`A`) deliverables and Go/No-Go cutover checklists within **five (5) business days** of receipt.

#### 3.6 Data Management (`DAL`) & Intellectual Property Rights (WBS 1.4)

- **Required Result:** Ensure the Buyer owns 100% of custom IaC, migration scripts, and runbooks without recurring vendor tool royalties.
- **Performance Standards:** Index discovery datasets, runbooks, and post-mortems in the **DAL (DLV-06, `DI-MGMT-81453C`)**; deliver all Government-funded IaC templates, refactoring code, and CI/CD pipelines with **Unlimited Rights** (`DFARS 252.227-7014` / `FAR 52.227-14`), clearly isolating any pre-existing commercial migration accelerators upfront in `GRID`.

#### 3.7 Cybersecurity, `FedRAMP` / Zero Trust & `OSCAL` ATO Inheritance (WBS 1.5)

- **Required Result:** Inherit accredited cloud controls cleanly and eliminate legacy vulnerabilities during migration.
- **Performance Standards:** Deliver living **OSCAL / eMASS Security Artifacts, Control Inheritance Matrix & POA&M (DLV-07, `DI-MGMT-82001A`)** aligned to `FedRAMP`/`DoD SRG` and `OMB M-22-09` Zero Trust; remediate **100% of Critical/High CVEs** and `CISA KEV` findings prior to production wave cutover; deliver a CycloneDX **SBOM (`DI-SCRE-82505`)** for all containerized/replatformed workloads.

#### 3.8 Hypercare, Cloud Ops Handover & Staff Enablement (WBS 1.6)

- **3.8.1 Phase-In:** Stand up discovery agents and Buyer Git repo within 10 business days of award.
- **3.8.2 Living Operations Runbooks:** Deliver automated Cloud Ops runbooks, FinOps dashboards, and DR playbooks inside Buyer Git prior to each wave handover.
- **3.8.3 Cloud Ops Enablement:** Conduct hands-on shadow/reverse-shadow handover sessions with Buyer Cloud Ops / `3.2` Managed Services staff during each wave's 14-day hypercare period.
- **3.8.4 Legacy Shutdown & License Reclamation:** Document final shutdown of legacy VMs/hosts, `NIST 800-88` sanitization, and reclaimed software licenses to realize datacenter-exit savings.

#### 3.9 Buyer Cloud Accounts, Legacy Access & Obligations (Non-CWBS)

Buyer will provision root/payer CSP accounts, legacy datacenter/network read access for discovery tools, approved business-unit cutover windows, ISSO/AO security sign-off slots, and enforce the **5-business-day** review clock in §3.5.

#### 3.10 Place of Performance, Travel, Non-Personal Services & Key Personnel

Remote/hybrid delivery within authorized U.S. sovereign boundaries (`FedRAMP`/`IL-4/5` US-person access where required); COR travel concurrence ≥5 bus. days prior (`FAR 31.205-46`); enforce Non-Personal Services (`FAR 37.104`), CO-only scope-modification authority, and ≤10-business-day Lead Cloud Architect backfill.

### 4.0 Performance Requirements Summary (PRS / Migration SLA Matrix)

*(Note: Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| PWS Ref & WBS | Performance Objective | Performance Standard | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Incentive |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1 / 1.1.1) | Portfolio Discovery & 6R Plan | 100% in-scope apps mapped with dependencies & FinOps estimates | 100% inventory coverage; ≤5% unmapped dependency surprises | Review of DLV-01 & Discovery Logs | Rework wave plan at Contractor cost before Wave 1 |
| PO-2 (3.1.2 / 1.1.2) | IaC Landing Zone & FinOps Guardrails | 100% IaC-deployed Landing Zone with ATO & FinOps tagging/caps | 0 manual click-ops drift; ≥99% tagged; spend ≤110% est. | Git/Drift Audit + DLV-02, 05, 07 | Remediate drift & right-size workloads at Contractor cost |
| PO-3 (3.1.3 / 1.1.3) | Zero-Data-Loss Wave Cutovers | Verified mock cutover, 100% data parity, within approved outage window | 100.0% checksum match; 0 unapproved outage overruns | Cutover Witness + DLV-03 Audit | Execute rollback & re-migrate at Contractor expense |
| PO-4 (3.3, 3.7) | Cyber ATO Inheritance & Load Parity | Zero Crit/High CVEs at cutover; peak-load & DR RTO/RPO verified | 0 Crit/High/KEV CVEs; 100% RTO/RPO pass | Automated Scan + DLV-03, 07 | Hold wave go-live until cyber/performance gate passes |
| PO-5 (3.8.4) | Legacy Decommission & Hypercare | 14-day hypercare (`0` Sev-1/2) & `NIST 800-88` legacy shutdown certs | 100% wave apps closed; 100% sanitization certs delivered | Hypercare Log & Shutdown Audit | Withhold final wave milestone until legacy exit complete |

### 5.0 Acronyms, Abbreviations & Definitions

`6R` (Rehost, Replatform, Refactor, Repurchase, Retire, Retain), `ADR` (Architecture Decision Record), `AQL` (Acceptable Quality Level), `ATO` (Authority to Operate), `CSP` (Cloud Service Provider), `DAL` (Data Accession List), `DR` (Disaster Recovery), `FinOps` (Cloud Financial Operations), `IaC` (Infrastructure as Code), `KEV` (Known Exploited Vulnerabilities), `OSCAL` (Open Security Controls Assessment Language), `PII` (Personally Identifiable Information), `POA&M` (Plan of Action & Milestones), `PRS` (Performance Requirements Summary), `QASP` (Quality Assurance Surveillance Plan), `RTO/RPO` (Recovery Time / Recovery Point Objective), `SBOM` (Software Bill of Materials), `SRG` (Security Requirements Guide), `TIC` (Trusted Internet Connections).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F App J` Tailored)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Cloud Migration & Legacy Modernization Delivery | 3.1 | Parent Summary |
| 1.1.1 | 3 | Portfolio Discovery, Dependency Mapping & 6R Wave Plan | 3.1.1 | DLV-01 |
| 1.1.2 | 3 | Zero-Trust IaC Cloud Landing Zone & FinOps Foundation | 3.1.2 | DLV-02, DLV-07 |
| 1.1.3 | 3 | Iterative Application Migration Waves & Parallel Cutovers | 3.1.3 | DLV-03 |
| 1.2 | 2 | Cloud Architecture, IaC CM & Open APIs | 3.2 | DLV-02 |
| 1.3 | 2 | Cutover Verification, Load/DR Testing & Validation | 3.3 | DLV-03 |
| 1.4 | 2 | Privacy, Section 508 & Data/IP Management (`DAL`) | 3.4, 3.6 | DLV-06 |
| 1.5 | 2 | Program Controls, FinOps Governance & `FedRAMP`/Zero Trust Cyber | 3.5, 3.7, 3.10 | DLV-04, DLV-05, DLV-07 |
| 1.6 | 2 | Hypercare, Cloud Ops Handover & Legacy Datacenter Decommission | 3.8 | DLV-06 (Runbooks/Certs) |

### Appendix B: Streamlined Data Requirements List (CDRL / SDRL Matrix)

*`A (5d)` = Formal Approval subject to **5-business-day** Buyer review clock; `I` = Information.*

| ID | Deliverable Title | Verified Active DID | WBS | Cadence / Gate | Appr. |
| --- | --- | --- | --- | --- | --- |
| DLV-01 | Automated Portfolio Discovery, 6R Disposition & Wave Migration Plan | DI-MISC-80508B | 1.1.1 | Award +45d / Per Wave | A (5d) |
| DLV-02 | IaC Landing Zone Modules, ADRs & Open Integration Schemas (Buyer Git) | DI-IPSC-81431A / DI-IPSC-81436A | 1.2 | Living Git / Phase 1 | A (5d) |
| DLV-03 | Wave Mock-Cutover, Checksum Reconciliation, Load & DR Verification Report | DI-NDTI-80809B | 1.3 | **5 bus. days post-Wave** | A (5d) |
| DLV-04 | Living Wave Cutover & Dependency Schedule (`IMS`) | DI-MGMT-81861D | 1.5 | Bi-Weekly | I |
| DLV-05 | Monthly Wave Velocity, Risk & FinOps Cloud Cost-Variance Scorecard | DI-MGMT-81991 | 1.5 | Monthly | I |
| DLV-06 | Data Accession List (`DAL` — Runbooks, Playbooks & `NIST 800-88` Shutdown Certs) | DI-MGMT-81453C | 1.6 | Monthly (5d access) | I |
| DLV-07 | `OSCAL` / `eMASS` Control Inheritance Package, POA&M & CycloneDX SBOM | DI-MGMT-82001A / DI-SCRE-82505 | 1.5 | Phase 1 / Per Wave | A (5d) |

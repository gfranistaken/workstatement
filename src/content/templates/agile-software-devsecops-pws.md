---
title: "Agile Custom Software & DevSecOps — Performance Work Statement (PWS)"
shortTitle: "2.1 Agile Software & DevSecOps (PWS)"
description: "Performance Work Statement for building and operating custom software with Agile teams, automated security checks, continuous delivery, and measurable release metrics."
archetypeCode: "2.1"
category: "Software, Digital, Data & AI Engineering"
format: "PWS"
groupSlug: "agile-software-devsecops"
contractTypes: "FFP Capacity Pods, FPIF, T&M Ceiling"
typicalLength: "10–15 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 5
---

<!-- ws-meta-start -->
> **When to Use This Template:** Use this template when you want a vendor to deliver working software in short sprints rather than writing lengthy upfront specs. Keep the buyer’s quality surveillance plan (QASP) as a separate companion document rather than embedding it in the contract scope.
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [Application / Platform Name] — Agile Software Engineering & DevSecOps

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

[Sponsoring Organization] requires iterative Agile software engineering, user-centered design (UX), data integration, continuous DT&E, and DevSecOps cloud engineering to deliver **[Application/Platform Name]** supporting **[Capability Needs Statement / SW-ICD]**.

#### 1.2 Outcome Scope & Capacity Contract Boundary

Under Firm-Fixed-Price (FFP) Pod CLINs, the Contractor provides dedicated cross-functional engineering capacity aligned to the Product Vision and Product Roadmap. Specific user stories are dynamically prioritized in the Product Backlog by the Government Product Owner (PO) within contracted Pod capacity and architectural guardrails.

#### 1.3 Phased Delivery Structure (`DoDI 5000.87` Approval Gates / Option Periods)

- **Base Period:** Sprint 0 runway (≤20 bus. days), user-validated **MVP (≤90–120 calendar days)**, and accredited operational **Minimum Viable Capability Release (MVCR ≤365 calendar days from initial funds obligation)** (`DoDI 5000.87`).
- **Expansion Periods:** Continuous Delivery every 2-week Sprint to Pre-Prod and Continuous Deployment ≥Monthly/PI to Production, governed by Annual Value Assessments.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents listed in Section 2.0 are mandatory **ONLY** to the exact section, method, or tailoring explicitly invoked in Section 3.0. All other portions of referenced MIL-STDs, handbooks, and industry standards are provided for engineering guidance only and shall not be construed as binding contractual requirements. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Mission & Interface Specs (Sec. J):** Capability Needs Statement (`[CNS-ID]`), Enterprise Cloud/API Baseline (`[ARCH-ID]`).
- **2.2 Mandatory Tailored Standards:** `DoDI 5000.87` (SWP), `10 U.S.C. § 4401` / `DoDI 5000.88` (MOSA & SRDR), `DoDI 5000.97` (Digital Engineering ASoT), `DoW Manual 5000.103` (Continuous DT&E & Cyber DT&E), `DoDI 8510.01` / `NIST SP 800-53 Rev 5` / `NIST SP 800-207` (cATO/OSCAL & Zero Trust), `DoD CC SRG (IL-[4/5/6])` / `DoDI 8531.01` (Timed CVE SLAs), `NIST SP 800-218` (SSDF) / `NIST SP 800-161r1` (C-SCRM), `Section 508` / `W3C WCAG 2.1 AA`, and `MIL-STD-881F` (App J).
- **2.3 Non-Binding Guidebooks:** *DoD Software Engineering Guidebook (July 2025)*, *SW DT&E in DevSecOps Guidebook (Jan 2025)*, *Cyber DT&E Guidebook V3 (June 2025)*.

### 3.0 Performance Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1)

- **Sprint 0 Runway & Operational MVCR:** Establish 4-tier IaC-provisioned environments (Dev, Test, Pre-Prod, Prod) and commit the living **Agile Software Development Plan (DLV-SW-01, `DI-IPSC-81427B`)** within 20 business days of award. Validate MVP ≤[90–120]d and deploy accredited operational MVCR ≤365d from first obligation.
- **Iterative Agile Value Delivery (No Story-Point Gaming):** Deliver **≥85% of PO-prioritized PI Business Value Features** per Program Increment and maintain rolling 3-sprint average **Story Cycle Time ≤[5–7] business days** *(story points are internal planning aids only—never a contractual SLA)*. Conclude every Sprint with a live working software demo in Pre-Prod (zero slideware).
- **Contractual Definition of Done (DoD):** Every accepted increment shall satisfy: (1) PR peer-reviewed & merged to Government main branch; (2) 100% green automated unit (≥80%), API/contract, load, and E2E test build; (3) zero unapproved Critical/High security findings or overdue KEVs; (4) automated OSS License Gate pass; (5) Section 508 / WCAG 2.1 AA pass; (6) updated OpenAPI/ADR/threat-model diffs; (7) automated IaC/CI-CD deploy to Pre-Prod; (8) live PO acceptance against BDD criteria; (9) published **SVD (`DI-IPSC-81442A`)**, **SBOM (`DI-SCRE-82505`)**, and **OSCAL cATO evidence (`DI-MGMT-82001A`)**.

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.2 & 1.4)

- **MOSA & Strangler Decoupling (`10 U.S.C. § 4401`):** Partition modules along cohesive domain boundaries (tailoring modular vs. microservice granularity to team scale) and decouple legacy systems via the Strangler Pattern. Document 100% of external/Key Interfaces via versioned **OpenAPI/AsyncAPI/Protobuf schemas (DLV-SW-03, `DI-IPSC-81436A`)** with passing consumer-driven contract tests and Unlimited Rights.
- **Living ASoT & Release CM (`DoDI 5000.97`):** Maintain living ADRs and BDD acceptance criteria in Government Git (`DI-IPSC-81431A`) and auto-generate a **Software Version Description (DLV-SW-02, `DI-IPSC-81442A`)** with Git SHA and signed OCI container digests per release. Conduct PI Planning, Architecture/MOSA Reviews, and Release Readiness Reviews with DRB deficiency triage (RFA-equivalent).

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.3 & 1.5)

- **Automated Test Pyramid & Continuous DT&E (`DoW Manual 5000.103`):** Maintain executable **Software Test Plans (DLV-SW-05, `DI-IPSC-81438A`)** and raw CI/CD **Software Test Reports (`DI-IPSC-81440A`, JUnit/SARIF)** achieving ≥80% unit coverage, ≥90% API/contract & critical-journey E2E pass rates, automated performance/load/soak testing, and STAT/combinatorial test design. Grant Government SW ITT / DT&E / OT&E continuous read-only factory access.
- **Defect Escape, Recidivism & Tech Debt:** Achieve **0 escaped Sev-1 production defects**, **Recidivism Rate ≤10%** (RCCA triggered if >15%), **Tech Debt Ratio ≤5%**, and **MTTR ≤4h (Sev-1), ≤3 bus. days (Sev-2), ≤1 PI (Sev-3)**.

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration (WBS 1.4)

- **Human-Centered Design, Accessibility & Privacy:** Validate major workflows with User Agreement operational SMEs prior to release, maintain **100% Section 508 / WCAG 2.1 Level AA** compliance, and protect PII/Privacy Act data across all environments. *(Physical `MIL-STD-882E` hardware safety is `[RESERVED — Not Applicable to Software-Only Enclave]` unless embedded safety-critical software Level of Rigor is invoked.)*

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.7)

- **Governance, DORA & SRDR Telemetry:** Deliver in-tracker **Agendas (DLV-SW-09A, `DI-ADMN-81249C`)** ≥3 bus. days prior and **Minutes / DRB Logs (DLV-SW-09B, `DI-ADMN-81250C`)** ≤3 bus. days post for PI Planning, CyWG, and DRB sessions. Auto-publish monthly **DORA Flow & SRDR Telemetry (DLV-SW-08C, `DI-MGMT-82035A`)** meeting **Deployment Frequency ≥1×/Sprint Pre-Prod & ≥1×/PI Prod**, **Lead Time ≤[24–72]h**, **Change Failure Rate ≤10%**, and **MTTR ≤4h (Sev-1)**.
- **Bilateral Buyer Review Turnaround Clock:** Buyer will issue consolidated written approval or defect comments within **5 business days** (SDP, IDD, Minutes, Sprint artifacts) or **10 business days** (OSCAL RMF, SASAR, Transition Plan); unilateral Buyer delays do not count against Contractor flow/schedule AQLs.

#### 3.6 Data Management, Repository Access (DAL) & Intellectual Property / Data Rights (GRID) (WBS 1.6)

- **Real-Time Repository & Pipeline-as-Code Ownership:** Commit 100% of source code, CI/CD pipeline-as-code (GitHub Actions / GitLab CI / Tekton / ArgoCD), Dockerfiles/Helm charts, IaC, tests, and ADRs daily into Government-owned repositories under `DFARS 252.227-7014` Unlimited Rights (exceptions bounded in signed pre-award **GRID, `DFARS 252.227-7017`**). Maintain an automated monthly **DAL (DLV-SW-08B, `DI-MGMT-81453C`)** enabling `DFARS 252.227-7027` Deferred Ordering.
- **OSS License Compatibility Gate:** Enforce an automated pre-merge OSS license gate rejecting unapproved copyleft licenses (e.g., GPL/AGPL) to prevent IP contamination.

#### 3.7 Security, Cybersecurity, OPSEC, DD 254 & Supply Chain Risk Management (WBS 1.4 & 1.5)

- **Timed CVE SLAs, Cyber DT&E & cATO (`DoDI 8510.01`, `DoDI 8531.01`):** Run automated SAST, DAST, IAST, SCA, container, and DISA STIG scans on every PR/nightly build; remediate **CISA KEV ≤7d, Critical ≤15d, High ≤30d** (0 unapproved Crit/High in Prod without AO-approved POA&M/VEX). Publish machine-readable **OSCAL/eMASS RMF packages (DLV-SW-06, `DI-MGMT-82001A` / `82002B`)** per release. Participate in CyWG, maintain **Threat Models as Code & SASAR (DLV-SW-07, `DI-IPSC-82250A`)**, and grant unobstructed access to Government CVI, CVPA, and Red Team assessors. Comply with Section J DD Form 254 where classified enclaves apply.
- **SBOM, VEX & C-SCRM (`DI-SCRE-82505`):** Auto-generate **CycloneDX v1.5+ / SPDX v2.3+ SBOM (DLV-SW-04)** per release with transitive dependencies, cryptographic hashes, SLSA provenance, VEX, and FOCI/Section 889 vetting.

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.6)

- **3.8.1 Phase-In (Sprint 0):** Complete Pod onboarding, cloud/Git access, and pipeline stand-up within 20 business days.
- **3.8.2 Sustainment & Supportability — [RESERVED — Not Applicable to Cloud Software; DevSecOps Ops Covered in 3.1/3.3].**
- **3.8.3 User Enablement & Training:** Deliver living in-repo operational runbooks and user guides; formal classroom cohorts are `[RESERVED — Excluded from Base Contract]` unless activated by CO mod.
- **3.8.4 Phase-Out & Quarterly Clean-Room Portability (`DI-IPSC-81429A`):** Prove zero lock-in **every Program Increment** via a Clean-Room Build, scan, and deploy strictly from Government Git on Government-controlled runners (DLV-SW-08A), finalizing turnkey transition runbooks 30 days pre-close (and immediately upon Termination for Convenience).

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

- **Buyer User Agreement & Enclave Commitments:** The Buyer will provide a warranted PO, operational SMEs under the **User Agreement (UA)** for biweekly Sprint demos/UAT, accredited cloud/Software Factory landing zones & Government-owned Git/CI runners, Government SW ITT / Cyber DT&E personnel, and the 5/10-day review clocks in §3.5. Any Section J GFE laptops/tokens follow `FAR 52.245-1`.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

- **Hybrid Performance, DCWF Continuity & Authority:** Execute remotely/at Contractor facility with core overlap hours matching Buyer PMO; pre-approve billable travel ≥5 bus. days prior per `FAR 31.205-46`/JTR. Enforce Contractor ID (`DFARS 211.106`), Non-Personal Services, and CO-only scope-modification authority. Align Key Pod roles to **DCWF codes** (`621/628`, `627`, `461`, `625/626`), maintaining ≤15% annualized voluntary turnover and **≤10-business-day vacancy backfill**.

### 4.0 Performance Requirements Summary (PRS / SLA Matrix)

*(Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| Performance Objective | Metric | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Incentive |
| --- | --- | --- | --- | --- |
| **PO-1 (3.1):** Operational Release Cadence (`DoDI 5000.87`) | MVP validation & accredited operational MVCR | MVP ≤[90–120]d; MVCR ≤365d from obligation; ≥1×/Sprint to Pre-Prod | Git Release Tags + PO Acceptance | Option gate; Cure Notice if MVCR slips >30d without Buyer delay |
| **PO-2 (3.1):** Value & Flow Predictability | PI Business Value & Story Cycle Time | ≥85% PI Business Value Features meeting §3.1 DoD; Cycle Time ≤[5–7] bus. days | Flow Dashboard & Live PO Demos | Unaccepted stories carry over at zero extra Pod fee; Cure Notice if <75% for 2 PIs |
| **PO-3 (3.3):** Test Pyramid & Defect Control | Coverage, Escape, Recidivism & MTTR | ≥80% unit; 0 escaped Sev-1; Recidivism ≤10%; MTTR Sev-1 ≤4h, Sev-2 ≤3d | CI/CD Telemetry (`JUnit/Sonar`) & DRB | Automated PR block; zero-cost remediation; RCCA if Recidivism >15% |
| **PO-4 (3.7):** Cyber DT&E, cATO & SBOM | Timed CVE SLAs, SBOM & OSS Gate | KEV ≤7d, Crit ≤15d, High ≤30d; 0 unapproved Crit/High in Prod; 0 copyleft OSS | CI/CD Gates + CyWG + Gov CVI/CVPA | Automated Prod block + emergency patch SLA; payment withhold per Sec. B/G |
| **PO-5 (3.5, 3.8):** DORA & Clean-Room Portability | Lead Time, CFR & Quarterly Clean-Room Build | Lead Time ≤[24–72]h; CFR ≤10%; 100% Quarterly Clean-Room Build Pass | DORA Telemetry + Buyer-Runner Audit | Failed clean-room build blocks PI milestone/award fee until reproducible |
| **PO-6 (3.2):** MOSA Key Interface Integrity | Versioned OpenAPI/Protobuf Contract Tests | 100% Key Interfaces passing contract tests with Unlimited Rights | Contract Test Gate + GRID Audit | Merge block for breaking unversioned schema changes |
| **PO-7 (3.10):** DCWF Pod Continuity | Turnover & Vacancy Backfill | ≤15% annualized voluntary turnover; backfill ≤10 business days | Monthly Roster & Git Audit | Pro-rata invoice deduction per Sec. B/G for vacancies >10 bus. days |

### 5.0 Acronyms, Abbreviations & Definitions

`ADR` (Architecture Decision Record) · `ASoT` (Authoritative Source of Truth) · `BDD` (Behavior-Driven Development) · `cATO` (Continuous Authority to Operate) · `CFR` (Change Failure Rate) · `CNS` (Capability Needs Statement) · `CVI/CVPA` (Cooperative Vulnerability Identification / Penetration Assessment) · `CyWG` (Cyber Working Group) · `DAL` (Data Accession List) · `DCWF` (DoD Cyber Workforce Framework) · `DoD` (Definition of Done) · `DRB` (Deficiency Review Board) · `GRID` (Government Rights in Data) · `IaC` (Infrastructure as Code) · `IDD` (Interface Design Description) · `KEV` (Known Exploited Vulnerability) · `MOSA` (Modular Open Systems Approach) · `MVCR/MVP` (Minimum Viable Capability Release / Product) · `OSCAL` (Open Security Controls Assessment Language) · `PI` (Program Increment) · `SASAR` (Software Attack Surface Analysis Report) · `SBOM` (Software Bill of Materials) · `SDP` (Software Development Plan) · `SRDR` (Software Resources Data Reporting) · `SVD` (Software Version Description) · `SW ITT` (Software Integrated Test Team) · `UA` (User Agreement) · `VEX` (Vulnerability Exploitability eXchange).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F` App J)

| WBS Code | Level | WBS Element Name (Product-Oriented) | PWS Ref |
| --- | --- | --- | --- |
| 1.0 | 1 | [Application / Platform Name] Software System | All |
| 1.1 | 2 | Prime Mission Software Product (Custom Apps / Modules / CSCIs 1..n) | 3.1 |
| 1.2 | 2 | External Interfaces & MOSA Adapters (OpenAPI / Strangler Facades) | 3.2 |
| 1.3 | 2 | DevSecOps Ecosystem & 4-Tier Cloud Infrastructure (IaC, CI/CD, Runners) | 3.1, 3.3, 3.6 |
| 1.4 | 2 | Systems Engineering, Software Assurance, Accessibility & Cybersecurity (cATO) | 3.2, 3.4, 3.7 |
| 1.5 | 2 | System Test & Evaluation (Continuous DT&E, Cyber DT&E / CVI / CVPA, OT&E Support) | 3.3, 3.7 |
| 1.6 | 2 | Data, Living Repository Artifacts, Transition & User Enablement | 3.6, 3.8 |
| 1.7 | 2 | Program Management & Agile Governance (Pod Operations, PI Planning, SRDR) | 3.5, 3.10 |

### Appendix B: Master Data Requirements List (Repository-Native DD Form 1423)

*(DD 1423 Block 16 Tailoring: Delivery occurs via commit/publish to Government Git/CI-CD in machine-readable native formats; standalone MS Word/PDF binders are waived).*

| ID | Deliverable Title | Verified Active DID | Appr. | Delivery Mechanism | Cadence |
| --- | --- | --- | --- | --- | --- |
| DLV-SW-01 | Agile Software Development Plan (SDP — Playbook, CI/CD, Test Pyramid, DoD) | DI-IPSC-81427B | A (5d) | In-Repo Markdown / Git | Sprint 0 + Per PI |
| DLV-SW-02 | Living Backlog, ADRs & Product Release Baseline (SVD + Git Tag + OCI Digests) | DI-IPSC-81431A / DI-IPSC-81442A | I | Buyer Git + CI/CD Release Tag | Every Sprint / Release |
| DLV-SW-03 | MOSA Interface Design Description (OpenAPI / Protobuf + Contract Tests) | DI-IPSC-81436A | A (5d) | Buyer Git Repo (Unlimited Rights) | Per Interface Change |
| DLV-SW-04 | Software Bill of Materials (CycloneDX/SPDX SBOM + VEX + OSS License Report) | DI-SCRE-82505 | I | Automated CI/CD Artifact | Per Release |
| DLV-SW-05 | Executable Software Test Plan & Raw Test Telemetry Report (JUnit/SARIF/Load) | DI-IPSC-81438A / DI-IPSC-81440A | A (5d) / I | CI/CD Pipeline + SW ITT Portal | Per Release |
| DLV-SW-06 | Continuous ATO / RMF Compliance Package (OSCAL SSP, POA&M, STIG Scans) | DI-MGMT-82001A / DI-MGMT-82002B | A (10d) | OSCAL / eMASS Pipeline Export | Per Release / PI |
| DLV-SW-07 | Software Attack Surface Analysis & Threat Model as Code (STRIDE/ATT&CK) | DI-IPSC-82250A | A (10d) | Buyer Git YAML + CyWG | Pre-MVCR + Major Arch |
| DLV-SW-08A | Software Transition Plan & Quarterly Clean-Room Build Verification Log | DI-IPSC-81429A | A (10d) | In-Repo Runbooks + Buyer Runners | Quarterly PI + Close -30d |
| DLV-SW-08B | Data Accession List (Automated Git, IaC, CI/CD & Tracker Manifest) | DI-MGMT-81453C | I | Automated Weekly Repo Index | Monthly |
| DLV-SW-08C | DORA Flow Telemetry & Software Resources Data Report (SRDR) | DI-MGMT-82035A | I | Live Dashboard + JSON/CSV Export | Monthly / MVCR / Annual |
| DLV-SW-09A | Governance & Review Agendas (PI Planning, CyWG, DRB) | DI-ADMN-81249C | I | Shared Tracker / Markdown | ≥3 bus. days prior |
| DLV-SW-09B | Governance Minutes, Decisions & DRB Deficiency Disposition Log | DI-ADMN-81250C | A (5d) | Shared Tracker / Markdown | ≤3 bus. days post |

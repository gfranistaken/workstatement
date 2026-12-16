---
title: "Agile Custom Software & DevSecOps — Performance Work Statement (PWS)"
shortTitle: "2.1 Agile Software & DevSecOps (PWS)"
description: "DoDI 5000.87 Agile DevSecOps PWS with MVP vs. MVCR gates, MOSA Key Interfaces, Continuous DT&E & Cyber DT&E V3, SBOM/OSS license gates, MIL-STD-881F App J WBS, and outcome-based DORA/Flow PRS."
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
> **Practitioner Note:** Aligned to **DoDI 5000.87 (SWP)**, **DoD Software Engineering Guidebook (July 2025)**, **SW DT&E in DevSecOps Guidebook (Jan 2025)**, **Cyber DT&E Guidebook V3 (June 2025)**, and **MIL-STD-881F Appendix J**. Replaces story-point velocity SLAs (an OSD-flagged gaming anti-pattern) with enforceable Flow, Defect Escape, Recidivism, DORA, and timed Cyber remediation AQLs, while preserving formal DD 1423 legal delivery rights via **Repository-as-Delivery** Block 16 tailoring.
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [Application / Platform Name] — Agile Software Engineering & DevSecOps

### 1.0 Background, Scope & Capacity Contract Boundary

[Sponsoring Organization] requires iterative Agile software engineering, user-centered design (UX), data integration, continuous developmental test and evaluation (DT&E), and DevSecOps cloud engineering to build, secure, deploy, and evolve **[Application/Platform Name]**.

- **Dynamic Backlog vs. FFP Capacity Boundary:** Under Firm-Fixed-Price (FFP) Pod CLINs, the Contractor provides dedicated, cross-functional engineering capacity aligned to the **Product Vision** and **Product Roadmap**. Specific user stories and capabilities are dynamically prioritized in the **Product Backlog** by the Government **Product Owner (PO)** within contracted Pod capacity and architectural guardrails.
- **Buyer Government-Furnished Obligations (User Agreement):** To prevent constructive delay, the Buyer provides a warranted PO, operational user SMEs per the **User Agreement (UA)** for biweekly demos/UAT, accredited cloud/Software Factory landing zones, and Government Software Integrated Test Team (SW ITT) / Cyber DT&E personnel.

### 2.0 Applicable Policy, Architecture & Cybersecurity Baselines

The following baselines apply strictly to the extent specifically invoked in Section 3.0:

| Standard / Policy | Tailored Application in Section 3.0 |
| --- | --- |
| DoDI 5000.87 (Software Acquisition Pathway) | MVP (≤90–120d) vs. accredited operational MVCR (≤365d from first obligation) & Annual Value Assessments |
| 10 U.S.C. § 4401 / DoDI 5000.88 | Modular Open Systems Approach (MOSA), Key Interfaces & SRDR software sizing telemetry |
| DoDI 5000.97 | Digital Engineering Authoritative Source of Truth (ASoT) in Government Git/DevSecOps repos |
| DoW Manual 5000.103 | Continuous DT&E, SW ITT reciprocity, and Cyber DT&E (CVI / CVPA / Adversarial Assessment) |
| DoDI 8510.01 / NIST SP 800-53 Rev 5 / NIST SP 800-207 | Continuous ATO (cATO) via OSCAL/eMASS, Zero Trust architecture & DISA STIG hardening |
| DoD CC SRG (IL-[4/5/6]) / DoDI 8531.01 | Cloud enclave boundary, CSSP integration, and timed CISA KEV/Critical/High remediation SLAs |
| NIST SP 800-218 (SSDF) / NIST SP 800-161r1 | Secure software development lifecycle, SLSA provenance, SBOM/VEX & C-SCRM vetting |
| Section 508 / W3C WCAG 2.1 Level AA | Mandatory end-user accessibility compliance across all UI workflows |
| MIL-STD-881F (Appendix J) | Product-oriented software WBS mapping CSCIs, interfaces, DevSecOps infrastructure & SE/T&E |

### 3.0 Performance Requirements

#### 3.1 Architecture Runway, MOSA & Operational MVCR Delivery (WBS 1.1 & 1.2)

- **Required Result:** Rapidly establish a 4-tier IaC-provisioned DevSecOps environment (Dev, Test, Pre-Prod/Staging, Production) within **Sprint 0 ([First 2–4 Weeks])**, validate an **MVP within [90–120] calendar days**, and deploy an accredited, operationally useful **Minimum Viable Capability Release (MVCR) within 365 calendar days of initial funds obligation** (`DoDI 5000.87`).
- **Performance Standards:**
  - **Sprint 0 Runway:** Commit the living **Agile Software Development Plan (SDP, DLV-SW-01)**, CI/CD pipeline-as-code, and 4-environment IaC templates into the Government-owned Git repository within **20 business days** of award.
  - **MOSA & Key Interface Compliance (`10 U.S.C. § 4401`):** Partition application modules along cohesive domain boundaries (tailoring modular vs. microservice granularity to team scale) and decouple legacy systems incrementally using the **Strangler Pattern**. Document 100% of external and Key Interfaces via versioned, machine-readable **OpenAPI 3.x / AsyncAPI / Protobuf schemas (IDD, DLV-SW-03)** with passing consumer-driven contract tests and **Unlimited Rights** (`DFARS 252.227-7014`).
  - **Continuous Delivery vs. Continuous Deployment:** Deliver deployable increments to Pre-Prod at least every **2 weeks (Sprint)** and deploy accredited releases to Production at least **[Monthly / per Program Increment (PI)]** using feature toggles, canary/blue-green releases, and automated zero-downtime rollback.

#### 3.2 Iterative Agile Execution, Human-Centered Design & Technical Reviews (WBS 1.1 & 1.4)

- **Required Result:** Iteratively engineer, validate, and demonstrate working operational capabilities in fixed **[2-week] Sprints** and **[Quarterly / 6-Sprint] Program Increments (PIs)** without waterfall paperwork overhead.
- **Performance Standards:**
  - **Outcome & Flow Predictability (No Story-Point Gaming):** Deliver **≥ 85% of PO-prioritized PI Business Value Features** per Program Increment and maintain rolling 3-sprint average **Story Cycle Time ≤ [5–7] business days** for standard stories. *(Story points are strictly an internal team planning aid and shall never be used as a contractual SLA).*
  - **Live Working Demos & Governance Artifacts:** Conclude every Sprint with a live working software demonstration in Staging/Pre-Prod (zero slideware). Conduct **PI Planning**, **Architecture/MOSA Interface Reviews**, and **Release Readiness Reviews** documented via concise in-tracker **Meeting Agendas (`DI-ADMN-81249C`, DLV-SW-09A)** (≥3 bus. days prior) and **Meeting Minutes / Decision & Deficiency Logs (`DI-ADMN-81250C`, DLV-SW-09B)** (≤3 bus. days post-event).
  - **Human-Centered Design & Accessibility:** Validate major new workflows with operational User Agreement SMEs prior to production release and maintain **100% compliance with Section 508 / WCAG 2.1 Level AA**.

#### 3.3 DevSecOps Automated Test Pyramid & Continuous DT&E (WBS 1.3 & 1.5)

- **Required Result:** Execute continuous automated testing integrated directly into the CI/CD pipeline and share real-time evidence with the **Government Software Integrated Test Team (SW ITT)** to maximize DT&E/OT&E reciprocity (`DoDI 5000.87`, `DoW Manual 5000.103`).
- **Performance Standards:**
  - **Automated Test Pyramid (`DI-IPSC-81438A` STP / `DI-IPSC-81440A` STR, DLV-SW-05):** Maintain **≥ 80% automated unit/component coverage** on new/modified business logic, **≥ 90% API/contract and critical-journey E2E regression pass rates** on a 100% green build, **BDD/Gherkin executable acceptance criteria**, and automated **Performance / Load / Stress / Soak testing** verifying zero Severity-1 latency or throughput regressions under target operational load. Apply STAT / combinatorial test design for high-dimensional input spaces.
  - **4-Environment Parity & Gov't SW ITT Access:** Provision 100% of Dev, Test, Pre-Prod, and Production environments reproducibly via IaC/Configuration-as-Code with zero manual console drift. Grant Government DT&E, OT&E, and SW ITT personnel continuous **read-only, real-time access** to source repos, test harnesses, CI/CD logs, and raw `JUnit/SARIF` telemetry.
  - **Defect Escape, Recidivism & Tech Debt Control:** Achieve **zero (0) escaped Severity-1 production defects**, maintain **Recidivism (reopened/regression) Rate ≤ 10%** (triggering formal RCCA if >15%), maintain **Technical Debt Ratio ≤ 5%**, and remediate escaped defects within **MTTR ≤ 4 hours (Sev-1)**, **≤ 3 business days (Sev-2)**, and **≤ 1 PI (Sev-3)** tracked via a joint **Deficiency Review Board (DRB)** (RFA-equivalent triage).

#### 3.4 Continuous Cyber DT&E, cATO, SBOM & C-SCRM Governance (WBS 1.4 & 1.5)

- **Required Result:** Embed continuous cybersecurity engineering, supply-chain vetting, and adversarial cyber testing throughout the pipeline to sustain **Continuous ATO (cATO)** under `DoDI 8510.01` and `DoW Manual 5000.103`.
- **Performance Standards:**
  - **Timed Vulnerability & STIG Remediation (No Impossible "Zero-Scan" Trap):** Run automated SAST, DAST, IAST, SCA, container, and IaC/DISA STIG scans on every PR and nightly build. Enforce timed remediation SLAs per `DoDI 8531.01`: **CISA KEV ≤ 7 calendar days**, **Critical ≤ 15 calendar days**, and **High ≤ 30 calendar days**. Zero unmitigated Critical/High findings may deploy to Production unless backed by an AO-approved **POA&M / VEX** mitigation.
  - **Cyber DT&E & Adversarial Access (`Cyber DT&E V3`):** Participate in the **Cyber Working Group (CyWG)**, maintain living **Threat Models as Code (STRIDE / MITRE ATT&CK)** and **Software Attack Surface Analysis (`DI-IPSC-82250A`, DLV-SW-07)**, and provide unobstructed enclave, staging, and test-harness access to Government **CVI (Cooperative Vulnerability Identification)**, **CVPA (Cooperative Vulnerability & Penetration Assessment)**, and **Adversarial Assessment / Red Team** teams.
  - **Machine-Readable cATO Evidence (`DI-MGMT-82001A`, DLV-SW-06):** Auto-publish OSCAL/eMASS-compatible RMF compliance artifacts and CSSP/DoD CC SRG shared-responsibility mappings per release.
  - **SBOM, VEX & Open-Source License Compatibility Gate (`DI-SCRE-82505`, DLV-SW-04):** Auto-generate a machine-readable **CycloneDX v1.5+ or SPDX v2.3+ SBOM** per release covering application, container layers, transitive dependencies, cryptographic hashes, SLSA build provenance, and VEX attestations. Enforce an automated **pre-merge OSS License Gate** rejecting unapproved copyleft licenses (e.g., GPL/AGPL) and C-SCRM prohibited/FOCI vendors (`Section 889 / FASCSA`).

#### 3.5 Zero Vendor Lock-In, Clean-Room Portability & Agile Governance (WBS 1.6 & 1.7)

- **Required Result:** Guarantee 100% Government operational independence, continuous clean-room buildability, DORA/SRDR transparency, and stable Pod continuity.
- **Performance Standards:**
  - **Real-Time Repository & Pipeline-as-Code Ownership (`DoDI 5000.97` ASoT):** Commit **100% of source code, CI/CD pipeline-as-code definitions (GitHub Actions / GitLab CI / Tekton / ArgoCD), Dockerfiles/Helm charts, IaC, automated tests, and ADRs** daily into Government-owned repositories under `DFARS 252.227-7014` Unlimited Rights (pre-award exceptions strictly limited to the signed **GRID, `DFARS 252.227-7017`**). Index all internal working artifacts via a living **Data Accession List (`DI-MGMT-81453C`, DLV-SW-08B)** enabling `DFARS 252.227-7027` Deferred Ordering.
  - **Quarterly Clean-Room Build Verification (`DI-IPSC-81429A`, DLV-SW-08A):** Rather than waiting until contract closeout, prove zero lock-in **every Program Increment** by executing a clean-room compile, scan, and deployment strictly from Government Git on Government-controlled CI/CD runners. Finalize turnkey transition runbooks 30 days prior to contract completion (and immediately upon any Termination for Convenience).
  - **Enforceable DORA & SRDR Telemetry (`DI-MGMT-82035A`, DLV-SW-08C):** Auto-publish monthly flow/DORA dashboards meeting **Deployment Frequency ≥ [1×/Sprint Pre-Prod; ≥1×/PI Prod]**, **Lead Time for Changes ≤ [24–72] hours** (PR merge to Pre-Prod), **Change Failure Rate ≤ 10%**, and **MTTR ≤ 4 hours (Sev-1)**. Deliver automated SRDR software sizing/effort exports at Contract Start, MVCR, and Annual Value Assessments.
  - **DCWF-Aligned Pod Continuity:** Align Key Pod roles to DoD Cyber Workforce Framework (DCWF) codes (`621/628` SWE, `627` DevSecOps, `461` Cyber/Sec, `625/626` Test), maintain **≤ 15% annualized voluntary turnover**, and backfill any vacant Pod seat within **≤ 10 business days**.

#### 3.6 Contractual Definition of Done (DoD)

No user story, feature, or release increment shall be accepted by the Government Product Owner unless all nine criteria are satisfied:

1. Code, IaC, and pipeline changes are peer-reviewed via pull request and merged into the Government-owned main branch.
2. Automated unit (≥80%), API/contract, integration, load/performance, and E2E regression tests pass (100% green build).
3. Automated SAST, DAST, SCA, container, IaC/STIG, and secret-detection gates show **zero unapproved Critical/High findings** (and zero overdue CISA KEVs).
4. Automated **OSS License Gate** confirms zero unapproved copyleft/C-SCRM-prohibited dependencies.
5. Accessibility checks verify **Section 508 / WCAG 2.1 Level AA** compliance.
6. Versioned OpenAPI/Protobuf schemas (IDD), Architecture Decision Records (ADRs), and threat model diffs are updated in-repo.
7. Increment is deployed via automated IaC/CI-CD pipeline to Government Staging/Pre-Prod with zero manual console changes.
8. Working software is demonstrated live and accepted against BDD Acceptance Criteria by the Government PO.
9. Auto-generated **Software Version Description (`DI-IPSC-81442A`)**, **SBOM + VEX (`DI-SCRE-82505`)**, and **OSCAL cATO evidence (`DI-MGMT-82001A`)** are published.

### 4.0 Product-Oriented WBS (`MIL-STD-881F` App J), CDRLs & PRS Matrix

#### 4.1 Aligned Product-Oriented WBS (`MIL-STD-881F` Appendix J)

| WBS Code | Level | WBS Element Name (Product-Oriented) | PWS Ref |
| --- | --- | --- | --- |
| 1.0 | 1 | [Application / Platform Name] Software System | All |
| 1.1 | 2 | Prime Mission Software Product (Custom Apps / Modules / CSCIs 1..n) | 3.1, 3.2 |
| 1.2 | 2 | External Interfaces & MOSA Adapters (OpenAPI / Strangler Facades) | 3.1 |
| 1.3 | 2 | DevSecOps Ecosystem & 4-Tier Cloud Infrastructure (IaC, CI/CD, Runners) | 3.1, 3.3, 3.5 |
| 1.4 | 2 | Systems Engineering, Software Assurance & Cybersecurity Engineering (cATO) | 3.2, 3.4 |
| 1.5 | 2 | System Test & Evaluation (Continuous DT&E, Cyber DT&E / CVI / CVPA, OT&E Support) | 3.3, 3.4 |
| 1.6 | 2 | Data, Living Repository Artifacts & User Training | 3.5 |
| 1.7 | 2 | Program Management & Agile Governance (Pod Operations, PI Planning, SRDR) | 3.2, 3.5 |

#### 4.2 Repository-Native CDRLs (Formal DD Form 1423 — Zero Waterfall Word Binders)

*(DD 1423 Block 16 Tailoring Rule: Delivery occurs via commit/publish to Government Git/CI-CD in machine-readable native formats; standalone MS Word/PDF binders are waived).*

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
| DLV-SW-09A | Governance & Review Agendas (PI Planning, CyWG, DRB) | DI-ADMN-81249C | I | Shared Tracker / Markdown | ≥ 3 bus. days prior |
| DLV-SW-09B | Governance Minutes, Decisions & DRB Deficiency Disposition Log | DI-ADMN-81250C | A (5d) | Shared Tracker / Markdown | ≤ 3 bus. days post |

#### 4.3 Agile Performance Requirements Summary (PRS / SLA Matrix)

| Performance Objective | Metric | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy / Incentive |
| :--- | :--- | :--- | :--- | :--- |
| **PO-1:** Operational Release Cadence (`DoDI 5000.87`) | MVP validation & accredited operational MVCR | MVP ≤ [90–120]d; accredited MVCR ≤ 365d from obligation; ≥1×/Sprint to Pre-Prod | Git Release Tags + Deployment Telemetry + PO Acceptance | Option exercise gate; Cure Notice if MVCR slips >30d without Buyer delay |
| **PO-2:** Value & Flow Predictability | PI Feature Value & Story Cycle Time | ≥ 85% PI Business Value Features meeting §3.6 DoD; Cycle Time ≤ [5–7] bus. days | Flow Dashboard & Live PO Sprint Reviews | Unaccepted stories carry over at zero extra Pod fee; Cure Notice if <75% for 2 PIs |
| **PO-3:** Automated Test Pyramid & Defect Control | Coverage, Escape, Recidivism & MTTR | ≥80% unit; 0 escaped Sev-1; Recidivism ≤10%; MTTR Sev-1 ≤4h, Sev-2 ≤3 bus. days | CI/CD Telemetry (`JUnit/Sonar/k6`) & DRB Tracker | Automated PR block; zero-cost defect remediation; RCCA if Recidivism >15% |
| **PO-4:** Continuous Cyber DT&E, cATO & SBOM | Timed CVE remediation, SBOM & OSS Gate | KEV ≤7d, Crit ≤15d, High ≤30d; 0 unapproved Crit/High in Prod; 0 unapproved copyleft OSS | CI/CD Security/License Gates + CyWG + Gov't CVI/CVPA | Automated Prod pipeline block + emergency patch SLA; payment withhold on non-compliance |
| **PO-5:** DORA & Zero-Lock-In Portability | Lead Time, CFR & Quarterly Clean-Room Build | Lead Time ≤[24–72]h; CFR ≤10%; 100% Quarterly Clean-Room Build Pass on Buyer runners | DORA Telemetry + Quarterly Buyer-Runner Build Audit | Failed clean-room build blocks PI milestone/award fee until reproducible |
| **PO-6:** MOSA & Key Interface Integrity | Versioned OpenAPI/Protobuf Contract Tests | 100% Key Interfaces passing contract tests with Unlimited Rights assertions | Automated Contract Test Gate + GRID Audit | Merge block for breaking unversioned schema changes |
| **PO-7:** DCWF-Aligned Pod Continuity | Turnover & Vacancy Backfill | ≤15% annualized voluntary turnover; backfill ≤ 10 business days | Monthly Roster & Git Commit Audit | Pro-rata invoice deduction for unfilled Pod seats >10 business days |

### 5.0 Quality Assurance Surveillance Plan (QASP) & Review Governance

- **Bilateral Buyer Review Turnaround Clock:** For all Approval-coded (`A`) deliverables in Section 4.2, the Buyer shall provide consolidated written approval or specific defect comments within **5 business days** (Sprint/PI artifacts, SDP, IDD, Minutes) or **10 business days** (OSCAL RMF, SASAR, Transition Plan). Unilateral Buyer review delays beyond these clocks shall not count against Contractor schedule or flow AQLs.
- **Deficiency Review Board (DRB) & Corrective Action:** Any performance variance below an AQL in Section 4.3 triggers a formal **Contract Discrepancy Report (CDR) / Corrective Action Request (CAR)** requiring a written **Root Cause & Corrective Action (RCCA)** plan within **5 business days**. Contractor-caused defects or failed clean-room builds are remediated at no additional cost to the Buyer.
- **Release Baseline Warranty:** At each major operational release (MVCR and annual/closeout milestones), the Contractor shall tag and freeze a compiled **Product Baseline Description (`DI-IPSC-81442A` + `DI-SCRE-82505`)** establishing the enforceable warranty baseline.

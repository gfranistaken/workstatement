---
title: "Data, AI/ML & Autonomous Systems Engineering — Performance Work Statement (PWS)"
shortTitle: "2.3 Data, AI/ML & Autonomy (PWS)"
description: "Performance Work Statement for building, testing, and operating enterprise data pipelines and AI/ML models with clear accuracy thresholds, red-teaming, and strict data privacy."
archetypeCode: "2.3"
category: "Software, Digital, Data & AI Engineering"
format: "PWS"
groupSlug: "ai-ml-engineering"
contractTypes: "FFP Milestone / Iterative Pods, Phased OTA"
typicalLength: "12–16 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 9
---

<!-- ws-meta-start -->
> **When to Use This Template:** Use this template for production data platforms, analytics, and AI/ML systems where you need measurable accuracy, grounding checks, and a guarantee that your data will never train external models. Keep the buyer’s surveillance plan (QASP) as a separate document.
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [AI / Autonomous Capability Name] — Data, AI/ML & Autonomy Engineering

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

[Sponsoring Organization] requires end-to-end data engineering, AI/ML and/or autonomous software engineering, evaluation harnessing, safety assurance, and production MLOps deployment to deliver **[AI / Autonomous System Name]** supporting **[operational mission workflow]**.

#### 1.2 Outcome Scope & Operational Design Domain (ODD)

All model training, simulation, testing, and deployment shall be anchored to a formal, Buyer-approved **ODD / Concept of Employment (CONEMP) Boundary Specification** defining environmental conditions, sensor/input regimes, degraded-communications envelopes, adversarial threat conditions, and SWaP-C2 constraints.

#### 1.3 Phased Delivery Structure (Approval Gates or Iterative Pods)

Performance proceeds through outcome-gated milestones: (1) **ODD & Data VV&A Gate**, (2) **Model Validation, HMT & Red-Team Gate**, and (3) **Accredited Production MLOps Deployment & Continuous Monitoring** *(executed via technical approval gates or optional expansion periods)*.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents listed in Section 2.0 are mandatory **ONLY** to the exact section, method, or tailoring explicitly invoked in Section 3.0. All other portions of referenced MIL-STDs, handbooks, and industry standards are provided for engineering guidance only and shall not be construed as binding contractual requirements. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Mission & ODD Baselines (Sec. J):** Mission ODD/CONEMP Spec (`[ODD-ID]`), Enterprise Enclave Architecture (`[ARCH-ID]`).
- **2.2 Mandatory Tailored Standards:** `DoW Manual 5000.103` / `DoDI 5000.87` (Continuous DT&E & Cyber DT&E), `DoDI 5000.61` / `MIL-STD-3022` (TVT & M&S VV&A), `DoD AI Ethical Principles` / `NIST AI RMF 1.0`, `10 U.S.C. § 4401` / `DoDI 5000.97` (MOSA & Digital Engineering ASoT), `MIL-STD-882E` + `STPA` (Safety & RTA), `DoDD 3000.09` *(Optional Toggle — §3.4)*, `DoDI 8510.01` / `DoDI 8531.01` / `MITRE ATLAS`, `Section 508 / WCAG 2.1 AA`, and `MIL-STD-881F` (App J + K.3/K.6).
- **2.3 Non-Binding Guidebooks:** *T&E of AI-Enabled Systems Guidebook (Feb 2025)*, *DT&E of Autonomous Systems Guidebook*, *M&S in T&E Guidebook (May 2025)*, *Cyber DT&E Guidebook V3 (June 2025)*.

### 3.0 Performance Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1 & 1.6)

- **ODD Definition, TVT Data VV&A & Contamination Firewall (`DoDI 5000.61`):** Build reproducible ETL/ELT pipelines (≥99.5% reliability), publish machine-readable **Data Cards** for 100% of TVT/RAG corpora, and partition a cryptographically hashed **Blind Holdout / Golden Evaluation Set (DLV-AI-01, `DI-NDTI-80566A`)** strictly isolated from training/tuning (**0% cross-split leakage**, ≥98% inter-annotator label QA on critical classes). Execute automated **anti-poisoning screening** (0 unresolved anomalies) and prove synthetic-to-real distributional equivalence (≤5% strata skew).
- **Model Engineering & MLOps Production Serving:** Train, fine-tune, or orchestrate models/RAG pipelines packaged reproducibly in the Government Model Registry (**DLV-AI-02, `DI-IPSC-81442A`**). **Prohibit unvalidated online/in-field weight updates** in production (all updates shadow/canary gated). Instrument OpenTelemetry for **label-free leading drift indicators** (covariate/embedding PSI/MMD, OOD abstention spike, calibration shift, RTA trip rate, p95 latency ≤`[target]`, unit cost ≤`$[X.XX]/1k queries`) alerting within **≤1 hour**.

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.2 & 1.3)

- **MOSA Isolation & Digital Engineering ASoT (`10 U.S.C. § 4401`, `DoDI 5000.97`):** Isolate base foundation weights from orchestration, Runtime Assurance (RTA) monitors, and evaluation harnesses across **Unlimited-Rights MOSA Key Interfaces (`DI-IPSC-81436A`, DLV-AI-02)**. Version 100% of code, prompts, `safetensors` weights/LoRAs, hyperparameters, and IaC in Government Git/Model Registry.
- **Re-Qualification Governance & Gate Reviews:** Distinguish routine prompt/RAG-index/adapter refreshes (automated CI/CD regression gate) from major changes altering ODD, state-transition matrices, RTA bounds, or base architecture (mandatory DT&E, STPA Safety, and RMF re-accreditation).

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.7)

- **Beyond-F1 Quantitative Validation & Calibration (`DI-NDTI-80809B`, DLV-AI-03):** Deliver machine-readable **Model Cards + Raw JSON Evaluation Bundles** meeting Buyer mission-weighted ROC/PR operating points (e.g., Recall ≥`[0.95]` @ FPR ≤`[0.02]`) or RAG Faithfulness ≥**95%** / Hallucination ≤**2%**, **Expected Calibration Error (`ECE`) ≤ 0.05**, ≤5% perturbation degradation across STAT/DOE ODD slices, ≤5% subgroup parity gap, and **100% deterministic OOD abstention/safe-fallback**.
- **M&S / Digital Twin VV&A (`DoDI 5000.61`, `DI-MSSM-81752`, DLV-AI-04):** Where M&S, LVC, or HIL/SIL is credited for synthetic data or verification, achieve ≥85% space-filling DOE coverage, 95% UQ tolerance bounds, and accredited **Model Validation Level (`MVL`) ≥ `[6.0]`** correlated to physical referents.

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration (WBS 1.2 & 1.3)

- **Runtime Assurance (RTA) & STPA Safety (`MIL-STD-882E`, `DI-SAFT-80101D` / `80102D`, DLV-AI-05):** Isolate probabilistic ML controllers from a deterministically verified Runtime Monitor and Safe Fallback (`≤[10–50ms]` switchover). Conduct STPA + `MIL-STD-882E` hazard analysis (0 unmitigated Cat I/II hazards) packaged into an Assurance Case, backed by flight-data-recorder-style **Cognitive Instrumentation**.
- **Human-Machine Teaming (HMT) & Trust Calibration:** Surface calibrated confidence + XAI/citations on 100% of outputs within OODA latency; pass Buyer-witnessed HMT trials with User Agreement SMEs achieving ≥`[90]%` task success, override latency ≤`[T_max]`, and **0 safety-critical automation-bias failures** (plus Section 508 / WCAG 2.1 AA UI compliance).
- **`[OPTIONAL / TAILORABLE TOGGLE: DoDD 3000.09 AUTONOMY IN WEAPON SYSTEMS — ACTIVE / INACTIVE]`:** *If toggled ACTIVE:* Generate pre-MDD/pre-fielding USD review evidence, enforce appropriate human judgment over use of force, verify **100% disengagement/timeout & kill-switch compliance**, and prove **rapid reprogramming + state-transition regression ≤`[24–72h]`**.

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.4)

- **Governance, Telemetry & Bilateral Review Clock:** Conduct Phase Gate reviews (ODD/Data Gate, Model/HMT/Red-Team Gate, Production Gate) with Agendas (`DI-ADMN-81249C`) ≥3 bus. days prior and Minutes (`DI-ADMN-81250C`) ≤3 bus. days post. **Buyer Review Clock:** Buyer will issue consolidated written approval or defect comments within **5 business days** (MOSA IDD/release gates) or **10 business days** (ODD/Test Plan, Model Card Eval, M&S VV&A, SSHAR/SAR, Cyber Plan, Transition Plan); unilateral Buyer delays do not count against Contractor schedule AQLs.

#### 3.6 Data Management, Repository Access (DAL) & Intellectual Property / Data Rights (GRID) (WBS 1.9)

- **Explicit AI Data & Model IP Enumeration:** Explicitly enumerate **TVT datasets, synthetic generators, feature/embedding pipelines, fine-tuned weights/checkpoints/LoRAs, reward functions, hyperparameters, evaluation harnesses, and cognitive telemetry** as covered deliverables under `DFARS 252.227-7013/-7014` (Unlimited Rights for Government-funded foreground artifacts; pre-award exceptions strictly bounded in signed **GRID, `DFARS 252.227-7017`**). Index internal artifacts via monthly **DAL (DLV-AI-09, `DI-MGMT-81453C`)** (`DFARS 252.227-7027`).
- **Zero-External-Training & Enclave Sovereignty:** Under **zero (0) circumstances** shall Buyer data, prompts, embeddings, or telemetry exit authorized enclaves (`VPC / GovCloud IL-[4/5/6] / Air-Gapped`) or train any multi-tenant commercial foundation model.

#### 3.7 Security, Cybersecurity, OPSEC, DD 254 & Supply Chain Risk Management (WBS 1.3 & 1.7)

- **`MITRE ATLAS`, Cyber DT&E & Enclave Security (`DoW Manual 5000.103`):** Maintain a **`MITRE ATLAS` Threat Model as Code & AI Enclave Cybersecurity Plan (DLV-AI-06, `DI-IPSC-82250A` / `DI-MGMT-82002B`)**, remediating 100% of Critical/High adversarial bypasses (prompt injection, evasion, sensor spoofing, poisoning, inversion). Participate in CyWG, enforce `DoDI 8531.01` CVE SLAs (**KEV ≤7d, Crit ≤15d, High ≤30d**), grant unobstructed access to Government CVI/CVPA/Red Teams, and comply with Section J DD Form 254 where classified data applies.
- **Machine-Readable SBOM + AIBOM Gate (`DI-SCRE-82505`, DLV-AI-07):** Auto-generate `CycloneDX v1.5+` ML-BOM/AIBOM JSON per release with SHA-256 weight/dataset digests, SLSA provenance, and VEX. Block unsafe serialization (`pickle` banned—require `safetensors`/ONNX), FOCI/Section 889 vendors, and unapproved model/dataset licenses.

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.8 & 1.9)

- **3.8.1 Phase-In:** Stand up enclave pipelines, Model Registry, and ODD baseline within 20 business days.
- **3.8.2 Sustainment & MLOps Re-Qualification:** Maintain re-qualification runbooks and drift alert playbooks.
- **3.8.3 Operator HMT Trust-Calibration Training:** Deliver operator HMT calibration briefs/runbooks *(formal classroom training `[RESERVED — Excluded from Base Contract]` unless activated)*.
- **3.8.4 Phase-Out & Quarterly Clean-Room Verification (`DI-IPSC-81429A`, DLV-AI-08):** Prove zero lock-in **every Program Increment** via Clean-Room re-training/evaluation and serving deployment on Government-controlled runners; finalize full exit runbooks 30 days pre-close.

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

- **Buyer Commitments:** The Buyer will provide accredited enclaves/GPU compute landing zones, Government-owned Git/Model Registry runners, operational User Agreement SMEs for HMT trials, authorized training corpora (`GFI`), Government DT&E/Cyber DT&E assessors, and the 5/10-day review clocks in §3.5.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

- **Execution, Travel & Authority:** Execute within authorized enclaves/Contractor facilities with pre-approved travel ≥5 bus. days prior per `FAR 31.205-46`/JTR. Enforce Contractor ID (`DFARS 211.106`), Non-Personal Services, CO-only modification authority, and ≤10-business-day backfill for Key ML/Safety/Cyber Leads.

### 4.0 Performance Requirements Summary (PRS / SLA Matrix)

*(Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| Performance Objective | Metric | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy |
| --- | --- | --- | --- | --- |
| **PO-1 (3.1):** Data VV&A & Anti-Poisoning | TVT isolation, label QA, Data Cards & poisoning/skew | **0** leakage; ≥**98%** label QA; **100%** Data Cards; **0** poisoning; ≤**5%** skew | Hash audit + Gov DT&E EDA | Blocks training/promotion until re-validated at Contractor cost |
| **PO-2 (3.3):** Accuracy, Calibration & ODD | Mission ROC/PR (or Faithfulness), `ECE`, ODD & OOD | Recall ≥`[0.95]`@FPR≤`[0.02]` (or Faith. ≥**95%**, Halluc. ≤**2%**); **`ECE≤0.05`**; **100%** OOD abstention | Eval Harness on Holdout + STAT/DOE | Blocks promotion; mandatory retraining & recalibration at Contractor cost |
| **PO-3 (3.4):** HMT & Trust Calibration | HMT pass, override latency & calibrated XAI | **100%** calibrated confidence/XAI; override ≤`[T_max]`; ≥`[90]%` HMT pass; **0** over-trust failures | Cognitive Logs + Gov SME Trials | Mandatory HMI/CONEMP rework & re-test prior to release |
| **PO-4 (3.3):** M&S / Digital Twin VV&A | `MVL` & sim-vs-live error | Accredited **`MVL ≥ [6.0]`**; within 95% UQ bounds; ≥**85%** DOE coverage | MSWG audit of `DI-MSSM-81752` | Revokes M&S credit; Contractor funds supplemental physical tests |
| **PO-5 (3.4):** RTA, Safety & `3000.09` Toggle | Cat I/II STPA hazards, RTA switchover & kill-switch | **0** unmitigated Cat I/II; RTA ≤`[10–50ms]`; **100%** disengage; reprogram ≤`[24–72h]` *(if active)* | HIL/LVC Fault-Injection + `DI-SAFT-80101D` | Immediate operational hold / Safety Release denial |
| **PO-6 (3.6, 3.7):** `ATLAS`, Cyber & AIBOM | Egress, `ATLAS` bypasses, CVEs & AIBOM gate | **0** data leaks; **0** Crit/High `ATLAS`; **0** `pickle`/FOCI/bad licenses; KEV≤**7d**/Crit≤**15d**/High≤**30d** | VPC Logs + AIBOM Gate + Gov CVI/CVPA | Automated pipeline block; immediate suspension & breach damages on leak |
| **PO-7 (3.1, 3.8):** MLOps Drift & Portability | Drift alerts, online-lock, Clean-Room Build & latency | Drift alert ≤**1h**; **0** unvalidated online updates; **100%** Quarterly Clean-Room Pass; p95 ≤`[target]` | OpenTelemetry + Buyer-Runner Audit | Auto-rollback to accredited SVD; failed build blocks PI fee |

### 5.0 Acronyms, Abbreviations & Definitions

`AIBOM` (AI Bill of Materials) · `ASoT` (Authoritative Source of Truth) · `ATLAS` (Adversarial Threat Landscape for AI Systems) · `CONEMP` (Concept of Employment) · `CVI/CVPA` (Cooperative Vulnerability Identification / Penetration Assessment) · `CyWG` (Cyber Working Group) · `DAL` (Data Accession List) · `DOE` (Design of Experiments) · `ECE` (Expected Calibration Error) · `GRID` (Government Rights in Data) · `HIL/SIL` (Hardware / Software-in-the-Loop) · `HMT` (Human-Machine Teaming) · `LVC` (Live-Virtual-Constructive) · `MOSA` (Modular Open Systems Approach) · `MVL` (Model Validation Level) · `ODD/OOD` (Operational Design Domain / Out-of-Distribution) · `RTA` (Runtime Assurance) · `STPA` (Systems-Theoretic Process Analysis) · `SVD` (Software Version Description) · `TVT` (Training-Validation-Test) · `UQ` (Uncertainty Quantification) · `VEX` (Vulnerability Exploitability eXchange) · `VV&A` (Verification, Validation & Accreditation).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F` App J + K.3/K.6)

| WBS Code | Level | WBS Element Name (`MIL-STD-881F`) | PWS Ref |
| --- | --- | --- | --- |
| 1.0 | 1 | [AI / Autonomous Capability] System | All |
| 1.1 | 2 | Prime Mission AI/ML Software Products (Models, Orchestration, MOSA Adapters & MLOps) | 3.1, 3.2 |
| 1.2 | 2 | System-Level Integration (Model, RTA Monitor/Fallback & Enclave Integration) | 3.2, 3.4 |
| 1.3 | 2 | Systems Engineering (ODD/CONEMP, STPA Safety, HSI/HMT & Cyber SE) | 3.2, 3.4, 3.7 |
| 1.4 | 2 | Program Management (Governance, Risk & Agile/MLOps Controls) | 3.5, 3.10 |
| 1.5 | 2 | Change Management *(Optional — CONEMP & Operator Workflow Transition)* | 3.4 |
| 1.6 | 2 | Data Management (`App K.6.2` — TVT Stewardship, Data Cards, Poisoning & Lineage) | 3.1, 3.6 |
| 1.7 | 2 | System Test & Evaluation (AI/HMT/STAT DT&E, M&S/HIL VV&A, Cyber DT&E / `ATLAS`) | 3.3, 3.7 |
| 1.8 | 2 | Training & Operational Transition (HMT Calibration & Clean-Room Rebuilds) | 3.8 |
| 1.9 | 2 | Data (Repository-Native CDRLs, ASoT Model Registry, GRID & DAL) | 3.6, 3.8 |

### Appendix B: Master Data Requirements List (Repository-Native DD Form 1423)

| ID | Deliverable Title | Verified Active DID | Appr. | Delivery Mechanism | Milestone / Cadence |
| --- | --- | --- | --- | --- | --- |
| DLV-AI-01 | ODD Spec, Data Cards, TVT VV&A Audit & Hash-Locked Golden Holdout Set | DI-NDTI-80566A | A (10d) | Git Repo + Data Catalog | Phase 1 Gate + Updates |
| DLV-AI-02 | Reproducible Model Release Package (SVD, Code, `safetensors`, IaC & MOSA IDD) | DI-IPSC-81442A / DI-IPSC-81436A | I / A (5d) | Buyer Model Registry + Git | Per Release Candidate |
| DLV-AI-03 | Model Card, Calibration (`ECE`), ODD/STAT & HMT Evaluation Report (Raw JSON) | DI-NDTI-80809B | A (10d) | Git Markdown + Raw Telemetry | Pre-Prod Gate + Updates |
| DLV-AI-04 | M&S / Digital Twin & Synthetic Data VV&A Report (`MVL` & UQ Correlation) | DI-MSSM-81752 | A (10d) | Validation Notebooks + Git | Prior to M&S Credit |
| DLV-AI-05 | System Safety Hazard Analysis (SSHAR + STPA UCAs, RTA & `3000.09` Assurance Case) | DI-SAFT-80101D / DI-SAFT-80102D | A (10d) | Living HTS + Assurance Case | PDR / TRR / Pre-Fielding |
| DLV-AI-06 | `MITRE ATLAS` Attack Surface Analysis & AI Enclave Cybersecurity Plan | DI-IPSC-82250A / DI-MGMT-82002B | A (10d) | Threat-Model YAML + OSCAL | Pre-Prod + Semi-Annual |
| DLV-AI-07 | Software & AI Bill of Materials (CycloneDX SBOM + ML-BOM/AIBOM + VEX + Licenses) | DI-SCRE-82505 | I | Automated CI/CD JSON | Per Release |
| DLV-AI-08 | MLOps Drift Telemetry, Re-Qual Runbooks & Quarterly Clean-Room Build Log | DI-IPSC-81429A | A (10d) | OpenTelemetry + Buyer Runners | Monthly / Quarterly PI |
| DLV-AI-09 | Data Accession List (TVT Splits, Sweeps, Red-Team & Cognitive Logs) + GRID | DI-MGMT-81453C | I | Automated Monthly Manifest | Monthly (5d repo access) |

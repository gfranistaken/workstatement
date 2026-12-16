---
title: "Data, AI/ML & Autonomous Systems Engineering — Performance Work Statement (PWS)"
shortTitle: "2.3 Data, AI/ML & Autonomy (PWS)"
description: "DoW/DoD AI/ML & Autonomy PWS integrating T&E of AIES (Feb 2025), DT&E of Autonomous Systems, M&S VV&A, ODD/OOD bounds, HMT trust calibration, Runtime Assurance, DoDD 3000.09 toggle, MITRE ATLAS, and AIBOM."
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
> **Practitioner Note:** Integrates the **DoD T&E of AI-Enabled Systems Guidebook (Feb 2025)**, **DT&E of Autonomous Systems Guidebook**, **M&S in T&E Guidebook (May 2025)**, **Cyber DT&E Guidebook V3 (June 2025)**, and **MIL-STD-881F Appendix J / K.6**. Moves beyond commercial RAG/F1 checklists to enforce Operational Design Domain (ODD) bounds, `DoDI 5000.61` TVT & M&S VV&A, probability calibration, Human-Machine Teaming (HMT) trust calibration, Runtime Assurance (RTA), `MITRE ATLAS` adversarial testing, `CycloneDX` AIBOM, and an optional **`DoDD 3000.09`** toggle for autonomous weapon systems.
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### [AI / Autonomous Capability Name] — Data, AI/ML & Autonomy Engineering

### 1.0 Background, Mission Scope & Operational Design Domain (ODD)

[Sponsoring Organization] requires end-to-end data engineering, AI/ML and/or autonomous software engineering, evaluation harnessing, safety assurance, and production MLOps deployment to deliver **[AI / Autonomous System Name]** supporting **[operational mission workflow]**.

- **Operational Design Domain (ODD) Scope:** All model training, simulation, testing, and deployment shall be anchored to a formal, Buyer-approved **ODD / Concept of Employment (CONEMP) Boundary Specification** defining environmental conditions, sensor/input regimes, degraded-communications envelopes, adversarial threat conditions, and SWaP-C2 constraints.
- **Buyer Government-Furnished Obligations (User Agreement):** The Buyer provides a warranted Product Owner, operational SMEs under the **User Agreement (UA)** for Human-Machine Teaming (HMT) and trust-calibration trials, accredited cloud/enclave landing zones, and Government DT&E / SW ITT / Cyber DT&E test teams.

### 2.0 Applicable AI Governance, T&E, Safety & Security Baselines

The following baselines apply strictly to the extent specifically invoked in Section 3.0 and Section 4.0:

| Standard / Policy | Tailored Application in This PWS |
| --- | --- |
| DoW Manual 5000.103 / DoDI 5000.87 | Continuous DT&E, SW ITT reciprocity, and Cyber DT&E (CyWG / CVI / CVPA / Adversarial Assessment) |
| DoDI 5000.61 / MIL-STD-3022 (Digital) | VV&A of Training/Validation/Test (TVT) datasets, synthetic data generators, and M&S / Digital Twins |
| DoD AI Ethical Principles / NIST AI RMF 1.0 | Responsible, Equitable, Traceable, Reliable, and Governable AI controls & Model/Data Cards |
| 10 U.S.C. § 4401 / DoDI 5000.97 | MOSA Key Interfaces (isolating base weights from orchestration/RTA) & Digital Engineering ASoT |
| MIL-STD-882E + STPA | System Safety Hazard Analysis (Cat I/II), Unsafe Control Actions (UCAs) & Runtime Assurance (RTA) |
| DoDD 3000.09 *(Optional Toggle — §3.4)* | Autonomy in Weapon Systems: appropriate human judgment, disengagement/timeout & pre-MDD/fielding reviews |
| DoDI 8510.01 / DoDI 8531.01 / MITRE ATLAS | Enclave RMF/cATO, timed CVE SLAs (KEV ≤7d / Crit ≤15d / High ≤30d) & adversarial ML threat modeling |
| MIL-STD-881F (Appendix J + K.3/K.6) | Product-oriented WBS explicitly separating Prime AI Products, Data Management (K.6.2), SE, ST&E & Data Rights |

### 3.0 Performance Requirements

#### 3.1 ODD Definition, TVT Data VV&A & Contamination Firewall (WBS 1.6)

- **Required Result:** Establish an auditable, poisoning-free data pipeline with `DoDI 5000.61`-aligned Training, Validation, and Test (TVT) dataset Verification & Validation and an isolated **Blind Holdout / Golden Evaluation Dataset** prior to model optimization (DLV-AI-01).
- **Performance Standards:**
  - **Data Cards & Lineage:** Deliver machine-readable **Data Cards / Datasheets** for 100% of TVT, fine-tuning, and RAG corpora documenting collection lineage, licensing, class balance, rare-event density, PII/CUI masking, and known limitations (≥99.5% automated ETL pipeline reliability).
  - **TVT Contamination Firewall & Labeling QA:** Partition and cryptographically hash a Buyer-approved **Blind Holdout / Golden Evaluation Set** strictly isolated from training, prompt-tuning, and hyperparameter sweeps (**zero (0) cross-split data leakage**). Conduct TVT partition similarity/dissimilarity audits and verify **≥ 98% independent inter-annotator label agreement** on mission-critical classes.
  - **Anti-Poisoning & Synthetic-to-Real Equivalence:** Execute automated data-poisoning/backdoor trigger screening across 100% of ingested training corpora (**zero unresolved poisoning anomalies**). Where synthetic data is generated for training or edge-case augmentation, prove synthetic-to-real distributional equivalence (e.g., PCA/feature-attribution parity) with ≤5% strata skew.

#### 3.2 Quantitative Model Validation, Calibration & Human-Machine Teaming (WBS 1.1 & 1.7)

- **Required Result:** Engineer and validate AI/ML models or RAG/agentic pipelines against asymmetric operational risk, worst-case ODD brittleness, probability calibration, and real-world Human-Machine Teaming (HMT) performance (DLV-AI-02, DLV-AI-03).
- **Performance Standards:**
  - **Asymmetric Mission Thresholds & Calibration (Beyond F1):** Do not rely on symmetric F1 alone where false positives and false negatives carry unequal mission risk. Meet Buyer-specified **mission-weighted ROC/PR operating points** (e.g., Mission Recall ≥ `[0.95]` at FPR ≤ `[0.02]`), or for Generative/RAG workflows achieve **≥ 95% citation faithfulness** and **≤ 2% ungrounded hallucination rate**. Verify **Predicted Probability Validation (PPV)** achieving **Expected Calibration Error (`ECE`) ≤ 0.05** and Brier Score within target bounds.
  - **ODD Brittleness, Perturbation Robustness & OOD Abstention:** Execute **STAT/DOE combinatorial coverage, automated boundary/outlier search, and metamorphic perturbation testing** across the ODD, maintaining **≤ 5% performance degradation** under bounded sensor/input noise and **≤ 5% disaggregated parity gap** across operational/protected strata. Enforce **100% deterministic OOD detection and abstention/safe-fallback** when runtime inputs exit the validated ODD.
  - **Human-Machine Teaming (HMT) & Calibrated Trust:** Surface calibrated confidence scores, feature attributions (XAI), or clickable source citations on 100% of outputs within the operator OODA latency budget. Conduct Buyer-witnessed HMT trials with operational User Agreement SMEs under degraded/high-stress scenarios verifying **≥ [90]% HMT task success**, bounded **human override/disengage latency ≤ `[T_max]`**, manageable cognitive workload, and **zero safety-critical automation-bias (over-trust) failures**.

#### 3.3 M&S / Digital Twin VV&A & Empirical Model-to-Test Correlation (WBS 1.7)

- **Required Result:** Validate any Modeling & Simulation (M&S), Live-Virtual-Constructive (LVC), or Hardware/Software-in-the-Loop (HIL/SIL) environment used for synthetic data generation or edge-case verification credit per `DoDI 5000.61` and `MIL-STD-3022` (DLV-AI-04).
- **Performance Standards:**
  - **Space-Filling DOE & Uncertainty Quantification (UQ):** Use space-filling computer experiment designs (e.g., Maximin Latin Hypercube / Fast Flexible Filling) covering ≥85% of the ODD parameter space with quantified UQ tolerance intervals.
  - **Empirical Referent Correlation (`DI-MSSM-81752`):** Prove that ML models do not exploit simulation artifacts or timing jitter by anchoring M&S outputs to physical prototype / live referent datasets, achieving accredited **Model Validation Level (`MVL`) ≥ `[6.0]`** with sim-vs-live error within 95% tolerance intervals prior to claiming verification credit.

#### 3.4 Runtime Assurance (RTA), STPA Safety & Optional `DoDD 3000.09` Toggle (WBS 1.2 & 1.3)

- **Required Result:** Architect safety-critical and autonomous AI capabilities with verified runtime safety envelopes, formal hazard control, and deterministic human override (DLV-AI-05).
- **Performance Standards:**
  - **Runtime Assurance (RTA) & Code Isolation:** Architecturally isolate probabilistic ML controllers from a deterministically verified **Runtime Monitor/Overseer** and **Safe Fallback Controller** communicating across an Unlimited-Rights MOSA interface (`DI-IPSC-81436A`). Verify OOD/boundary violation detection and switchover to safe fallback within **≤ `[10–50 ms / 1 control cycle]`**.
  - **STPA Hazard Analysis & Cognitive Instrumentation (`DI-SAFT-80101D`):** Execute `MIL-STD-882E` + **Systems-Theoretic Process Analysis (STPA)** identifying Catastrophic (Cat I) and Critical (Cat II) Unsafe Control Actions (UCAs) across ML failures and human-autonomy handoffs, packaged into a structured **Assurance Case** (**zero (0) unmitigated Cat I/II hazards**). Embed flight-data-recorder-style **Cognitive Instrumentation** logging inputs, confidence, RTA state, and operator overrides for post-mission forensics.
  - **`[OPTIONAL / TAILORABLE TOGGLE: DoDD 3000.09 AUTONOMY IN WEAPON SYSTEMS — ACTIVE / INACTIVE]`:** *If toggled ACTIVE:* Generate objective T&E and Assurance Case evidence supporting **pre-MDD and pre-fielding USD(P)/USD(R&E)/USD(A&S)/VCJCS reviews**; enforce appropriate human judgment over the use of force; verify **100% engagement termination/timeout and kill-switch disengagement** under degraded/denied comms; and prove **rapid algorithm reprogramming + state-transition-matrix regression** within **≤ `[24–72 hours]`**.

#### 3.5 Adversarial ML (`MITRE ATLAS`), Cyber DT&E & SBOM/AIBOM (WBS 1.3 & 1.7)

- **Required Result:** Protect models, training pipelines, and serving enclaves against multi-modal adversarial ML attacks, cyber exploitation, and compromised ML supply chains (DLV-AI-06, DLV-AI-07).
- **Performance Standards:**
  - **`MITRE ATLAS` & Multi-Modal Red-Teaming:** Maintain a living **`MITRE ATLAS` Threat Model as Code (`DI-IPSC-82250A`)** and execute automated + manual red-teaming covering prompt injection, jailbreaking, evasion, physical/sensor spoofing, model inversion, and data poisoning. Remediate **100% of Critical/High bypasses** prior to production release.
  - **Cyber DT&E V3 & Enclave Access (`DoW Manual 5000.103`):** Participate in the **Cyber Working Group (CyWG)**, enforce `DoDI 8531.01` timed vulnerability SLAs (**CISA KEV ≤ 7d, Critical ≤ 15d, High ≤ 30d**), and grant unobstructed enclave/testbed/model-parameter access to Government **CVI, CVPA, and Adversarial Assessment** teams.
  - **Machine-Readable SBOM + AIBOM Gate (`DI-SCRE-82505`):** Auto-generate **`CycloneDX v1.5+` ML-BOM / AI Profile JSON** per release covering software dependencies, base foundation models, adapters, SHA-256 weight/dataset digests, SLSA provenance, and VEX. Enforce automated pre-merge gates prohibiting unsafe serialization formats (e.g., arbitrary-code `pickle` checkpoints—require `safetensors`/ONNX), FOCI/Section 889 prohibited vendors, and unapproved viral/non-commercial model or dataset licenses.

#### 3.6 MLOps Productionization, Leading Drift Telemetry & Clean-Room Portability (WBS 1.1 & 1.9)

- **Required Result:** Deploy reproducible, observable AI serving infrastructure inside the Buyer enclave with strict online-learning controls and continuously verified clean-room rebuildability (DLV-AI-08).
- **Performance Standards:**
  - **Label-Free Leading Drift Indicators & Online-Learning Lock:** Because ground-truth labels are rarely available in real time in operations, instrument OpenTelemetry monitoring for **label-free leading indicators**—covariate/embedding shift (PSI/Wasserstein/MMD), OOD abstention spike, confidence calibration shift, RTA fallback trip rate, p95 inference latency (`≤ [target]`), and unit compute cost (`≤ $[X.XX]/1k queries`)—alerting within **≤ 1 hour** of threshold breach. **Prohibit unvalidated online/in-field weight updates** in production; all model updates must pass shadow/canary gating and regression tests before promotion.
  - **Minor Patch vs. Major Re-Qualification Triggers:** Distinguish routine prompt/RAG-index/adapter refreshes (automated CI/CD regression gate) from major changes altering the ODD, state-transition matrix, RTA boundaries, or base architecture (mandatory DT&E, STPA Safety, and RMF re-accreditation).
  - **Quarterly Clean-Room Re-Training & Serving Verification (`DI-IPSC-81429A`):** Version 100% of training code, prompts, weights/LoRAs, hyperparameters, and IaC in the Government Model Registry/Git (`DoDI 5000.97` ASoT) and prove zero lock-in **every Program Increment** via a clean-room rebuild, re-evaluation, and serving deployment on Government-controlled runners.

### 4.0 Explicit AI Data Rights, Model IP & Zero-External-Training Mandate

- **Explicit Enumeration Beyond Default "Data/Software" Clauses:** Because standard technical data and computer software clauses can leave TVT datasets and ML model weights ambiguous, this contract explicitly enumerates **TVT datasets, synthetic data generators, feature/embedding pipelines, fine-tuned weights/checkpoints/LoRA adapters, reward functions, hyperparameters, evaluation harnesses, and cognitive instrumentation telemetry** as covered deliverables under **`DFARS 252.227-7013 / -7014`** (Government Unlimited Rights for Government-funded foreground artifacts; pre-award proprietary exceptions strictly bounded in the signed **GRID, `DFARS 252.227-7017`** down to segregable modules).
- **MOSA Isolation & Deferred Ordering:** Separate any pre-existing proprietary foundation weights behind **Unlimited-Rights MOSA Key Interfaces (`DI-IPSC-81436A`)** so underlying models can be competitively swapped without rewriting orchestration, RTA, or evaluation pipelines. Index all internal working artifacts in the monthly **Data Accession List (`DI-MGMT-81453C`, DLV-AI-09)** enabling `DFARS 252.227-7027` Deferred Ordering.
- **Zero External Model Training & Strict Enclave Sovereignty:** Under **zero (0) circumstances** shall Buyer datasets, prompts, embeddings, or telemetry be transmitted to public consumer endpoints or used to train, fine-tune, or improve any multi-tenant commercial foundation model. All training and inference shall execute strictly inside Buyer-authorized enclaves (`VPC / GovCloud IL-[4/5/6] / Air-Gapped On-Prem`).

### 5.0 Product-Oriented WBS (`MIL-STD-881F`), CDRLs & PRS Matrix

#### 5.1 Aligned Product-Oriented WBS (`MIL-STD-881F` Appendix J + K.3 / K.6)

*(Note: For cyber-physical autonomous platforms under the `DoDD 3000.09` toggle, nest perception/autonomy/RTA CSCIs under the respective commodity platform appendix — e.g., Appendix A Aircraft/UAS, Appendix G Ground Vehicles, or Appendix H Unmanned Maritime Systems — while retaining the Appendix K.3 common elements below. Government OT&E/range execution resides in the Government PWBS per Appendix M).*

| WBS Code | Level | WBS Element Name (`MIL-STD-881F`) | PWS Ref |
| --- | --- | --- | --- |
| 1.0 | 1 | [AI / Autonomous Capability] System | All |
| 1.1 | 2 | Prime Mission AI/ML Software Products (Models, Orchestration, MOSA Adapters & MLOps Infra) | 3.2, 3.6 |
| 1.2 | 2 | System-Level Integration (Model, RTA Monitor/Fallback & Enclave Integration) | 3.4 |
| 1.3 | 2 | Systems Engineering (ODD/CONEMP, STPA Safety `MIL-STD-882E`, HSI/HMT & Cyber SE) | 3.1, 3.4, 3.5 |
| 1.4 | 2 | Program Management (Governance, Risk & Agile/MLOps Controls) | 3.6, 6.0 |
| 1.5 | 2 | Change Management *(Optional — CONEMP & Operator Workflow Transition)* | 3.2 |
| 1.6 | 2 | Data Management (`App K.6.2` — TVT Stewardship, Data Cards, Poisoning & Lineage Controls) | 3.1, 4.0 |
| 1.7 | 2 | System Test & Evaluation (AI/HMT/STAT DT&E, M&S/HIL VV&A, Cyber DT&E / `MITRE ATLAS`) | 3.2, 3.3, 3.5 |
| 1.8 | 2 | Training *(Optional — Operator HMT Trust-Calibration & Maintainer Training)* | 3.2 |
| 1.9 | 2 | Data (Repository-Native CDRLs, ASoT Model Registry, GRID & DAL) | 3.6, 4.0 |

#### 5.2 Repository-Native AI/ML & Autonomy CDRL Matrix (DD Form 1423)

*(DD 1423 Block 16 Tailoring: Deliver natively in Government Git / Model Registry in machine-readable formats; waive standalone Word/PDF binders).*

| ID | Deliverable Title | Verified Active DID | Appr. | Delivery Mechanism | Milestone / Cadence |
| --- | --- | --- | --- | --- | --- |
| DLV-AI-01 | ODD Spec, Data Cards, TVT VV&A Audit & Hash-Locked Golden Holdout Set | DI-NDTI-80566A | A (10d) | Git Repo + Data Catalog | Phase 1 Gate + Updates |
| DLV-AI-02 | Reproducible Model Release Package (SVD, Code, `safetensors`, IaC & MOSA IDD) | DI-IPSC-81442A / DI-IPSC-81436A | I / A (5d) | Buyer Model Registry + Git | Per Release Candidate |
| DLV-AI-03 | Model Card, Calibration (`ECE`), ODD/STAT & HMT Evaluation Report (Raw JSON) | DI-NDTI-80809B | A (10d) | Git Markdown + Raw Telemetry | Pre-Prod Gate + Updates |
| DLV-AI-04 | M&S / Digital Twin & Synthetic Data VV&A Report (`MVL` & UQ Correlation) | DI-MSSM-81752 | A (10d) | Validation Notebooks + Git | Prior to M&S Verif. Credit |
| DLV-AI-05 | System Safety Hazard Analysis (SSHAR + STPA UCAs, RTA & `3000.09` Assurance Case) | DI-SAFT-80101D / DI-SAFT-80102D | A (10d) | Living HTS + Assurance Case | PDR / TRR / Pre-Fielding |
| DLV-AI-06 | `MITRE ATLAS` Attack Surface Analysis & AI Enclave Cybersecurity Plan | DI-IPSC-82250A / DI-MGMT-82002B | A (10d) | Threat-Model YAML + OSCAL | Pre-Prod + Semi-Annual |
| DLV-AI-07 | Software & AI Bill of Materials (CycloneDX SBOM + ML-BOM/AIBOM + VEX + Licenses) | DI-SCRE-82505 | I | Automated CI/CD JSON | Per Release |
| DLV-AI-08 | MLOps Drift Telemetry, Re-Qual Runbooks & Quarterly Clean-Room Build Log | DI-IPSC-81429A | A (10d) | OpenTelemetry + Buyer Runners | Monthly / Quarterly PI |
| DLV-AI-09 | Data Accession List (TVT Splits, Sweeps, Red-Team & Cognitive Logs) + GRID | DI-MGMT-81453C | I | Automated Monthly Manifest | Monthly (5d repo access) |

#### 5.3 AI/ML & Autonomy Performance Requirements Summary (PRS / SLA Matrix)

| Performance Objective | Metric | Acceptable Quality Level (AQL) | Surveillance Method | Contractual Remedy |
| :--- | :--- | :--- | :--- | :--- |
| **PO-1:** Data VV&A & Anti-Poisoning | TVT isolation, label QA, Data Cards & poisoning/skew | **0** cross-split leakage; ≥**98%** label QA; **100%** Data Cards; **0** unresolved poisoning; ≤**5%** skew | Hash/similarity audit + Gov't DT&E EDA & synthetic-to-real checks | Blocks training/promotion & milestone payment until re-validated at Contractor cost |
| **PO-2:** Mission Accuracy, Calibration & Robustness | Mission ROC/PR (or RAG Faithfulness), `ECE`, ODD robustness & OOD abstention | Recall ≥`[0.95]` @ FPR ≤`[0.02]` (or Faithfulness ≥**95%**, Hallucination ≤**2%**); **`ECE ≤ 0.05`**; ≤**5%** noise drop & parity gap; **100%** OOD abstention | Automated Eval Harness on Buyer Holdout + STAT/DOE suite | Blocks production promotion; mandatory retraining & recalibration at Contractor expense |
| **PO-3:** Human-Machine Teaming & Trust Calibration | HMT task pass, override latency & calibrated XAI | **100%** outputs show calibrated confidence + XAI/citations; override ≤`[T_max]`; ≥`[90]%` HMT pass; **0** safety-critical over-trust failures | Cognitive instrumentation + Gov't-witnessed User Agreement SME trials | Mandatory HMI/CONEMP rework & re-test prior to operational release |
| **PO-4:** M&S / Digital Twin VV&A Correlation | Model Validation Level (`MVL`) & referent error | Accredited **`MVL ≥ [6.0]`**; sim-vs-live within 95% UQ tolerance intervals; ≥**85%** DOE space-filling coverage | MSWG audit of `DI-MSSM-81752` notebooks & physical referents | Revokes M&S verification credit; Contractor funds supplemental live/HIL tests |
| **PO-5:** Runtime Assurance, Safety & `3000.09` Toggle | Cat I/II STPA hazards, RTA switchover & disengagement | **0** unmitigated Cat I/II hazards; RTA fallback ≤`[10–50ms]`; **100%** kill-switch/timeout compliance; reprogram + regression ≤`[24–72h]` *(if active)* | HIL/LVC Fault-Injection suite + `DI-SAFT-80101D` Assurance Case | Immediate operational hold / Safety Release denial until remediated |
| **PO-6:** Adversarial ML (`ATLAS`), Cyber & AIBOM | Egress, `ATLAS` bypasses, `DoDI 8531.01` CVEs & AIBOM gate | **0** external data leaks; **0** Crit/High `ATLAS` bypasses; **0** `pickle`/FOCI/unapproved licenses; KEV ≤**7d**, Crit ≤**15d**, High ≤**30d** | VPC Flow Logs + `CycloneDX` AIBOM Gate + Gov't CVI/CVPA | Automated pipeline block; immediate suspension & breach damages on data egress |
| **PO-7:** MLOps Drift, Online-Lock & Portability | Leading drift alerts, canary lock, Clean-Room Build & latency/cost | Leading drift alerts ≤**1h**; **0** unvalidated online weight updates; **100%** Quarterly Clean-Room Build Pass; p95 ≤`[target]` | OpenTelemetry + Registry audit + Quarterly Buyer-runner audit | Auto-rollback to accredited SVD; failed clean-room build blocks PI/milestone fee |

### 6.0 Quality Assurance Surveillance Plan (QASP) & Review Governance

- **Bilateral Buyer Review Turnaround Clock:** For all Approval-coded (`A`) deliverables in Section 5.2, the Buyer shall provide consolidated written approval or specific defect comments within **5 business days** (MOSA IDD / release gates) or **10 business days** (ODD/Test Plan, Model Card Eval Bundle, M&S VV&A, SSHAR/SAR, Cyber Plan, Transition Plan). Unilateral Buyer review delays beyond these clocks shall not count against Contractor schedule AQLs.
- **Corrective Action & Re-Qualification:** Any AQL breach in Section 5.3 triggers a formal **Contract Discrepancy Report (CDR) / Corrective Action Request (CAR)** requiring a written **RCCA Plan within 5 business days**. Contractor-caused accuracy regressions, unmitigated safety/adversarial findings, or failed clean-room rebuilds shall be remediated and re-tested at no additional cost to the Buyer.

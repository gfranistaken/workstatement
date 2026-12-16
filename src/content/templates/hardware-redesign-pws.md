---
title: "Hardware Subsystem Redesign — Performance Work Statement (PWS)"
shortTitle: "1.2 Hardware Redesign (PWS)"
description: "Outcome- and milestone-based PWS for hardware subsystem redesign, pairing flexible vendor execution with measurable Performance Requirements Summary (PRS) standards."
archetypeCode: "1.2"
category: "Hardware Engineering & Systems Development"
format: "PWS"
groupSlug: "hardware-redesign"
contractTypes: "FFP, FPIF, Milestone-Based"
typicalLength: "10–16 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 3
---

<!-- ws-meta-start -->
> **Practitioner Guidance Box for workstatement.com — Avoiding the "Fake PWS" Trap:**
<!-- ws-meta-end -->

- One of the most common mistakes in government (FAR Subpart 37.6) and commercial contracting is taking a prescriptive Statement of Work (SOW), running a global *Find & Replace* of "SOW" → "PWS", and calling it performance-based.

- **How this True PWS differs from Template 1B (SOW):**

- **No Process Micromanagement:** Unlike the SOW (which dictates 60-minute weekly meetings, specific prototype build quantities, and internal design steps), this PWS grants the Contractor full autonomy over internal engineering workflows, CAD tools, rapid-prototyping iteration counts, and internal team cadences.

- **Measurable Outcomes & Acceptable Quality Levels (AQLs):** Every requirement states *what* result must be achieved and *how* success is measured objectively.

- **Built-in Performance Requirements Summary (PRS) & QASP:** Section 4.0 binds every major engineering and management outcome to concrete performance thresholds, Buyer surveillance methods, and contractual/payment remedies—making it ideal for **Firm-Fixed-Price (FFP)** or **Fixed-Price Incentive** milestone contracts.

- **Golden Thread Preserved:** This PWS maps 1-to-1 to the **exact same WBS (Appendix A)** and **Master Data Requirements List (DLV-01 through DLV-26, Appendix B)** as the SOW, allowing users on workstatement.com to toggle seamlessly between SOW and PWS views!

## PERFORMANCE WORK STATEMENT (PWS)

### High-Reliability Power Subsystem Redesign, Prototyping & Qualification

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]

- **Date:** [Date]

- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Vision, Background, and Outcome Scope

#### 1.1 Vision and Background

The overarching vision of the [Subsystem Replacement Program] is to field a modern, sustainable, drop-in replacement for the legacy [Legacy Power Subsystem Name] that guarantees uninterrupted operational availability of the [Legacy Host System] through [Target Year] while reducing lifecycle sustainment costs and supply-chain fragility.

#### 1.2 Outcome-Based Scope

This Performance Work Statement (PWS) establishes the required technical outcomes, measurable performance standards, Acceptable Quality Levels (AQLs), and milestone verification gates for designing, prototyping, qualifying, and delivering an authoritative Product-Level Technical Data Package (TDP) for a form-fit-function (F3) [target technology, e.g., thermal / solid-state] power subsystem.

The Contractor is responsible for determining the optimal engineering methods, modeling techniques, internal iteration cycles, and prototype quantities necessary to achieve all specified performance thresholds within the phased contract structure.

#### 1.3 Phased Milestone Structure (Approval Gates or Optional CLINs)

Performance is structured across three outcome-gated phases. Progression into each subsequent phase requires written Buyer gate-exit approval based on objective achievement of the Performance Requirements Summary (PRS) standards in Section 4.0 *(phases may run as technical approval gates under a single contract or be structured as separate Option CLINs when funding or down-select off-ramps are required)*:

- **Phase 1 (PDR Gate):** Validated Preliminary Architecture & Allocated Baseline (WBS 1.1.1.1)

- **Phase 2 (PTA Gate / Optional CLIN):** Empirically Verified Prototype & Retired Technical Risk (WBS 1.1.1.2)

- **Phase 3 (Qual / FCA-PCA Gate / Optional CLIN):** Qualified Subsystem & Production-Ready Product TDP (WBS 1.1.1.3)

### 2.0 Mandatory Compliance & Interface Baselines

While the Contractor retains flexibility to select internal engineering processes and best commercial practices, the delivered subsystem design, digital artifacts, test evidence, and data rights shall strictly satisfy the external boundary specifications and statutory/safety standards in **Section 2.1 through Section 2.4 of the Program Baseline** ([SPEC-SYS-001], [SPEC-SUB-002], [ICD-SUB-003], `10 U.S.C. § 4401` MOSA, `DoDI 5000.97` Digital Engineering ASoT, `DoW Manual 5000.103` DT&E, [MIL-STD-882E / ISO 14971], [SAE AS5553D], and [NIST SP 800-171 / DFARS 252.204-7012]). Where commercial equivalents are proposed in lieu of defense standards, the Contractor shall demonstrate equivalency at Phase 1 kickoff.

### 3.0 Performance Requirements (Outcome-Driven Work Elements)

#### 3.1 Phased Hardware Redesign, Prototyping & Qualification Outcomes (WBS 1.1.1)

##### 3.1.1 Phase 1 Outcome — Validated Preliminary Architecture (WBS 1.1.1.1)

- **Required Result:** Establish an allocated technical baseline and preliminary subsystem design proven via physics-based modeling and trade studies to satisfy 100% of form-fit-function, safety, reliability, and producibility requirements without requiring modifications to the [Legacy Host System].

- **Performance Standards:**

- Complete preliminary design and trade-off documentation (DLV-01, DLV-02, DLV-03) demonstrating compliance with all threshold parameters in [SPEC-SUB-002] and [ICD-SUB-003] with positive design margins (thermal, structural, electrical).

- Identify all single-source, obsolete, or long-lead materials and establish viable supply-chain mitigations (DLV-17).

- Successfully achieve Preliminary Design Review (PDR) gate closure (DLV-04) with **zero (**0**) unresolved Critical/Severity-1 Request for Action (RFA) items** and actionable closure plans for all Major/Severity-2 RFAs within [10] business days post-PDR.

##### 3.1.2 Phase 2 Outcome — Empirically Verified Prototype & Risk Retirement (WBS 1.1.1.2)

- **Required Result:** Empirically demonstrate through physical, field-representative prototype hardware tested in operationally relevant environments that the subsystem architecture meets performance, interface, and safety thresholds and is ready for final build-to qualification design. *(Note: The Contractor determines the number of internal breadboard/brassboard iterations required to achieve verified prototype performance).*

- **Performance Standards:**

- Fabricate and test field-representative prototypes in accordance with Buyer-accepted Developmental Test Plans and Procedures (DLV-11, DLV-12), demonstrating ≥100% compliance with core electrical/thermal output and mechanical envelope thresholds in [SPEC-SUB-002].

- Retire or mitigate 100% of High/Critical technical, manufacturing, and safety risks to Moderate or Low levels prior to Phase 2 gate exit (DLV-02, DLV-14, DLV-15).

- Successfully pass the Prototype Testing Assessment (PTA) gate (DLV-04, DLV-13) and deliver an updated Developmental TDP (DLV-01) with **zero (**0**) unresolved Critical/Severity-1 RFAs**.

##### 3.1.3 Phase 3 Outcome — Qualified Product Baseline & LRIP-Ready TDP (WBS 1.1.1.3)

- **Required Result:** Deliver a fully qualified subsystem design backed by formal qualification test evidence, completed configuration audits, and an authoritative, build-to Product-Level Technical Data Package (TDP) enabling repeatable Low-Rate Initial Production (LRIP) without further engineering redesign.

- **Performance Standards:**

- Establish the detailed build-to baseline at Critical Design Review (CDR) (DLV-01, DLV-03, DLV-18) with **zero (**0**) unresolved Critical RFAs** prior to qualification unit fabrication.

- Pass Test Readiness Review (TRR) and execute formal Qualification Testing on production-representative hardware built via intended manufacturing processes, achieving **100% verified pass status** across all required functional, environmental, EMI/EMC, and safety qualification tests (DLV-10, DLV-11, DLV-12, DLV-13). Any test failure shall undergo formal Root Cause and Corrective Action (RCCA) and regression re-verification at Contractor expense.

- Complete Functional Configuration Audit (FCA) and Physical Configuration Audit (PCA) confirming ≥99% drawing-to-hardware dimensional/BOM accuracy (DLV-01, DLV-18) with **100% closure of all audit discrepancies** prior to final milestone acceptance, alongside delivery of the final Product Support & Maintainability Analysis (DLV-16).

#### 3.2 Systems Engineering, MOSA, Digital Engineering & Configuration Outcomes (WBS 1.1.2)

- **Required Result:** Deliver a modular open architecture (`10 U.S.C. § 4401`), authoritative digital engineering thread (`DoDI 5000.97`), unbroken requirements traceability, counterfeit-free component selection, and disciplined Request for Action (RFA) & configuration baseline integrity from initial allocation through final TDP delivery (DLV-09A–E, DLV-10).

- **Performance Standards:**

- **MOSA & Unlimited-Rights Interfaces:** Partition subsystem modules along open consensus standards documented in the OSMP (DLV-09B) and deliver external Form-Fit-Function boundaries in the ICD (DLV-03) with **100% Unlimited Rights** (`DFARS 252.227-7013`) and zero undisclosed proprietary lock-in.

- **Digital Engineering ASoT & Traceability:** Maintain continuous Buyer read-only access to the authoritative Digital System Model (DLV-09D) and **100% bi-directional traceability** in the Requirements Verification Traceability Matrix (DLV-10) linking every parent requirement in [SPEC-SUB-002] and [ICD-SUB-003] to design elements and objective verification evidence—with **zero (0) orphan or unverified requirements** at FCA.

- **Technical Review Packages & RFA Closure:** Deliver Technical Review Presentation Packages (TRPP, `DI-SESS-82168`, DLV-04A) ≥10 business days prior to PDR, PTA, CDR, TRR, and PRR. Adjudicate **100% of Critical (Severity-1) RFAs** within 5 business days (zero open Critical RFAs at gate exit) and **Major (Severity-2) RFAs** within 10 business days, closed only upon Government Review Chair written concurrence in Meeting Minutes (`DI-ADMN-81250C`, DLV-04C).

- **Configuration Control & Counterfeit Prevention:** Enforce strict baseline configuration control: **100% of post-baseline Class I changes** impacting form, fit, function, safety, interfaces, cost, or schedule are submitted via formal Engineering Change Proposal (`DI-SESS-80639E`) or Request for Variance (`DI-SESS-80640E`) for Buyer CCB approval prior to implementation. Achieve **zero (0) counterfeit electronic or mechanical parts** per [SAE AS5553D].

#### 3.3 Test & Verification Validity Outcomes (WBS 1.1.3)

- **Required Result:** Generate objective, repeatable, and independently witnessable verification data proving subsystem compliance across all test phases (DLV-11, DLV-12, DLV-13).

- **Performance Standards:**

- **100% of formal developmental and qualification tests** (`DoW Manual 5000.103`) are executed using NIST-traceable calibrated instrumentation under Buyer-approved Test Plans (`DI-NDTI-80566A`, DLV-11) and Test Procedures (`DI-NDTI-80603A`, DLV-12). Where Modeling & Simulation (M&S) is credited for verification, deliver an empirically correlated **M&S V&V Report (`DI-MSSM-81752`, DLV-13B)**.

- Provide Buyer and independent test representatives ≥10 business days advance notice and unobstructed witness access (on-site or live virtual telemetry/video) for **100% of formal qualification and gate-verification tests**.

- Deliver accurate **Test/Inspection Reports (`DI-NDTI-80809B`, DLV-13)** with raw unedited `.csv`/`.parquet` telemetry (and Cyber DT&E findings for firmware-enabled units) within 10 business days of test completion, requiring no more than one (1) revision cycle to resolve Buyer technical comments.

#### 3.4 Program Governance, Schedule & Cost Transparency Outcomes (WBS 1.1.4)

- **Required Result:** Provide continuous, accurate visibility into technical progress, critical-path schedule health, financial status, cybersecurity posture, and risk mitigation without administrative bottlenecks (DLV-04 through DLV-08, DLV-19 through DLV-21).

- **Performance Standards:**

- **Deliverable Timeliness & First-Time Quality:** Deliver ≥95% of all scheduled CDRL/SDRL data items on or before contractual due dates, achieving ≥90% first-time Buyer acceptance (requiring zero or minor administrative revisions only).

- **Schedule Predictability & Governance Transparency:** Maintain an accurate, logic-linked critical-path IMS delivered monthly in native `.mpp`/`.xml` format (`DI-MGMT-81861D`, tailored IPMDAR, DLV-08) synced with the MIL-STD-881F CWBS (`DI-MGMT-81334D`, DLV-06) and IMP (DLV-07). Deliver Meeting Agendas (`DI-ADMN-81249C`, DLV-04B) ≥5 business days prior and Meeting Minutes / Action Item Logs (`DI-ADMN-81250C`, DLV-04C) ≤5 business days after each formal review or TIM. Major gate reviews (PDR, PTA, CDR, FCA/PCA) shall occur within ≤10 business days of the baseline schedule unless excused by Buyer-caused delay. Any critical-path variance exceeding 10 business days shall include an actionable schedule recovery plan within 5 business days.

- **Financial & Risk Transparency:** Submit monthly Cost/Funds Status Reports (DLV-05) with ≥98% invoicing accuracy and maintain a live Risk Register (DLV-20) where **100% of High/Critical risks** have active mitigation plans, assigned owners, and tracked burn-down milestones reviewed with the Buyer at agreed governance touchpoints (DLV-04, DLV-19).

- **Cybersecurity Protection:** Maintain **zero (**0**) unauthorized disclosures or cybersecurity breaches** of Controlled Unclassified Information (CUI) / Buyer Confidential technical data under the Program Protection Plan (DLV-21).

#### 3.5 Safety, Data Rights & Logistics Compliance Outcomes (WBS 1.1.5 & 1.1.6)

- **Required Result:** Ensure zero unmitigated high-severity safety hazards, complete intellectual property transparency, safe hazardous-material transport, and full visibility into supporting engineering data (DLV-14, DLV-15, DLV-22 through DLV-24).

- **Performance Standards:**

- **System & Occupational Safety:** Conduct zero formal hardware tests prior to Buyer acceptance of the applicable SSHAR/SAR safety release (DLV-14, DLV-15). Achieve **zero (**0**) preventable Class A/B mishaps or lost-time facility injuries**, and meet **100% of mandatory incident notification timelines** (≤8 hours for injuries or major property damage ≥$100,000; ≤2 business days for minor incidents) (DLV-22).

- **IP & Data Rights Integrity:** Maintain an accurate, signed Data Rights / IP Matrix (DLV-24) at contract award and each design gate with **zero (**0**) undisclosed proprietary restrictions** introduced into the baseline TDP without prior written Contracting Officer / Procurement Lead approval. Maintain an up-to-date Data Accession List (DLV-23) indexing internal engineering analyses.

- **PHS&T Integrity:** Package, store, and ship all prototype/qualification hardware in strict compliance with [ASTM D3951] and hazardous-material regulations, achieving **100% damage-free and regulatory-compliant delivery**.

#### 3.6 Modular Performance Options (Tailoring Toggles for workstatement.com)

- **3.6.1 Operator & Maintenance Training Outcome (WBS 1.1.6.1):** [INACTIVE — Not required under base contract] *(If toggled Active: Deliver validated Training Materials DLV-25 and COTS Manuals DLV-26 achieving* ≥90% *trainee comprehension/pass rate during pilot validation)*.

- **3.6.2 Peculiar Support Equipment Outcome (WBS 1.1.6.2):** [INACTIVE — Not required under base contract].

- **3.6.3 Operational Site Activation Outcome (WBS 1.1.6.3):** [INACTIVE — Not required under base contract].

- **3.6.4 Initial Spares & Provisioning Outcome (WBS 1.2.5):** [INACTIVE — Excluded from base development].

### 4.0 Performance Requirements Summary (PRS) / SLA Matrix

The table below serves as the contractual **Performance Requirements Summary (PRS)** (Government) or **Milestone Service Level Agreement (SLA) Matrix** (Commercial). It links core PWS outcomes to measurable standards, Acceptable Quality Levels (AQLs), surveillance methods, and contractual incentives/remedies.

| PWS Ref & WBS | Performance Objective | Performance Standard | Acceptable Quality Level (AQL) / Threshold | Method of Surveillance | Contractual Incentive / Remedy |
| --- | --- | --- | --- | --- | --- |
| PO-1 (3.1.1 / WBS 1.1.1.1) | Phase 1 Preliminary Architecture & PDR | Preliminary TDP, ICD, and Trade Report prove 100% F3 compatibility & positive margins | Zero (0) unresolved Critical RFAs at PDR exit; Major RFAs closed ≤10 bus. days | 100% Inspection of PDR artifacts (DLV-01–DLV-03) & Gate Review | Milestone Payment release & eligibility for Phase 2 Option exercise; re-work at Contractor expense if rejected |
| PO-2 (3.1.2 / WBS 1.1.1.2) | Phase 2 Prototype Verification & PTA | Field-representative prototypes pass DT&E in relevant environments; High risks mitigated | 100% core threshold verification; Zero (0) unresolved Critical RFAs at PTA | Witnessed DT&E + 100% Inspection of DLV-01, DLV-13 | Eligibility for competitive Down-Select & Phase 3 Option exercise; withhold milestone payment until gate closure |
| PO-3 (3.1.3 / WBS 1.1.1.3) | Phase 3 Qualification & LRIP-Ready TDP | Production-representative units pass full Qualification; FCA/PCA verify build-to Product TDP | 100% Qualification test pass (post-RCCA); 100% FCA/PCA discrepancy closure | Witnessed Qual Testing + 100% Audit at CDR, TRR, FCA & PCA | Final Milestone / Incentive Fee release; CPARS / Supplier Scorecard rating; non-conforming re-test at Contractor cost |
| PO-4 (3.2 / WBS 1.1.2) | Requirements Traceability & Config Control | Bi-directional RVTM, CCB-controlled baselines, and counterfeit-free BOM | 100% requirements traced; Zero (0) unauthorized baseline changes or counterfeit parts | Periodic Audit of Digital Repository, DLV-10, & BOM (DLV-18) | Immediate stop-ship / quarantine and replacement of non-conforming/counterfeit material at Contractor expense |
| PO-5 (3.3 / WBS 1.1.3) | Test Validity & Buyer Witness Access | Calibrated testing per approved procedures with advance Buyer witness notification | 100% calibrated setups; ≥10 bus. days advance witness notice; ≤1 report rework cycle | On-site / Virtual Test Witnessing & Review of DLV-11–DLV-13 | Unwitnessed tests (without prior Buyer waiver) or uncalibrated runs invalidated and repeated at Contractor expense |
| PO-6 (3.4 / WBS 1.1.4) | Data Timeliness, First-Time Quality & Schedule Control | On-time, accurate CDRL/SDRL submittals and critical-path IMS predictability | ≥95% on-time delivery; ≥90% first-time acceptance; Major gates within ≤10 bus. days of baseline | Monthly Surveillance of Deliverable Log, DLV-05, & DLV-08 | Cure notice / corrective action plan; payment withhold on delinquent deliverables; CPARS / Scorecard adjustment |
| PO-7 (3.5 / WBS 1.1.5) | System Safety, IP Clarity & Security Compliance | Pre-test safety releases approved; timely mishap reporting; zero undisclosed proprietary lock-in or data breaches | Zero (0) unauthorized tests, data breaches, or undisclosed IP claims; 100% timely incident reporting | 100% Verification of DLV-14, DLV-15, DLV-21, DLV-24 & Safety Audits | Immediate test suspension for safety/cyber non-compliance; removal of unauthorized proprietary markings per contract clauses |

### 5.0 Quality Assurance Surveillance Plan (QASP) & Governance Framework

*(Practitioner Note for workstatement.com**: In Federal contracting under FAR 46.4, the QASP is often kept as a standalone living Government document paired with the PWS; in Commercial B2B contracting, it is typically embedded directly as the Governance & Acceptance Schedule. Including this summary section inside the PWS template ensures both parties understand how performance will be evaluated).*

#### 5.1 Contractor Quality Control Plan (QCP) vs. Buyer Quality Assurance (QASP)

- **Contractor Responsibility (Quality Control):** The Contractor is responsible for managing its own internal engineering quality, peer reviews, configuration audits, and supplier quality under an [SAE AS9100D / ISO 9001:2015] compliant Quality Management System to ensure deliverables meet PWS standards *before* submission to the Buyer.

- **Buyer Responsibility (Quality Assurance Surveillance):** The Buyer Technical Representative (COR / TPM) will monitor objective performance outcomes against the Section 4.0 PRS Matrix using four surveillance techniques:

- **100% Inspection:** Applied to high-consequence milestone gates (PDR, PTA, CDR, TRR, FCA/PCA), Final Product TDP (DLV-01), Safety Releases (DLV-14, DLV-15), and IP Assertions (DLV-24).

- **Direct Observation / Test Witnessing:** Applied by Integrated Test Team (ITT) representatives during developmental and formal qualification testing.

- **Periodic / Sampling Surveillance:** Applied monthly/quarterly to the Digital Engineering Repository, Requirements Traceability Matrix (DLV-10), IMS health (DLV-08), and Risk Register (DLV-20).

- **Validated Stakeholder Feedback:** Applied to collaborative engineering responsiveness and test facility coordination.

#### 5.2 Non-Conformance & Corrective Action Process

- When performance falls below an AQL threshold in Section 4.0, the COR / TPM will issue a formal **Contract Discrepancy Report (CDR) / Corrective Action Request (CAR)** documenting the objective variance.

- Within [5] business days of receipt, the Contractor shall submit a **Root Cause and Corrective Action (RCCA) Plan** detailing immediate containment, root cause, corrective steps, and prevention of recurrence.

- Re-performance, regression testing, or document re-submittal required to cure a Contractor-caused failure to meet PWS standards shall be performed at **no additional cost or schedule extension** to the Buyer.

- Only the warranted Contracting Officer (Government) or Authorized Procurement Lead (Commercial) has authority to modify PWS performance standards, waive AQL thresholds, or adjust contract price and period of performance.
- **Buyer Review Turnaround Clock:** Buyer will provide consolidated written approval or defect comments on all Approval-coded (`A`) deliverables within ten (10) business days of receipt.

### Appendix A: Aligned Product-Oriented WBS (MIL-STD-881F)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1.1.1 | 4 | Phase 1: Preliminary Design & Developmental TDP | 3.1.1 | DLV-01, DLV-02, DLV-03, DLV-04 |
| 1.1.1.2 | 4 | Phase 2: Prototype Fabrication & Iterative T&E | 3.1.2 | DLV-01, DLV-05, DLV-06, DLV-11, DLV-12, DLV-13 |
| 1.1.1.3 | 4 | Phase 3: Detailed Design, Qualification & Final TDP | 3.1.3 | DLV-01, DLV-07, DLV-13, DLV-16, DLV-17 |
| 1.1.2 | 3 | Systems Engineering, RVTM & Configuration Control | 3.2 | DLV-09, DLV-10, DLV-18, DLV-19 |
| 1.1.3 | 3 | Test, Verification & Buyer Witness Access | 3.3 | DLV-11, DLV-12, DLV-13 |
| 1.1.4 | 3 | Program Management, IMS & Risk Governance | 3.4 | DLV-05, DLV-08, DLV-20, DLV-22, DLV-23 |
| 1.1.5 | 3 | System Safety, Cyber / RMF & IP Rights (GRID) | 3.5 | DLV-14, DLV-15, DLV-21, DLV-24, DLV-25, DLV-26 |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

| ID | Deliverable Title | WBS | Cadence / Gate | Approval |
| --- | --- | --- | --- | --- |
| DLV-01 | Technical Data Package (TDP — Prelim / Dev / Final) | 1.1.1 | PDR / PTA / PCA | A (10d) |
| DLV-02 | Interface Control Document (ICD — Unlimited Rights) | 1.1.1.1 | PDR / CDR | A (10d) |
| DLV-03 | Architecture Trade Study & Design Analysis Report | 1.1.1.1 | PDR - 10d | A (10d) |
| DLV-04 | Preliminary Failure Modes & Effects Analysis (FMEA) | 1.1.1.1 | PDR / CDR | A (10d) |
| DLV-05 | Program Management Review (PMR) & Gate Briefs | 1.1.4 | Monthly / Per Gate | I |
| DLV-06 | Engineering Development Unit (EDU) Build & Inspection Log | 1.1.1.2 | PTA - 5d | A (10d) |
| DLV-07 | Functional & Physical Configuration Audit (FCA/PCA) Pack | 1.1.1.3 | FCA / PCA | A (10d) |
| DLV-08 | Integrated Master Schedule (IMS — Native `.mpp`/`.xml`) | 1.1.4 | Monthly (5th Bus. Day) | I |
| DLV-09 | Systems Engineering Management Plan (SEMP) | 1.1.2 | Award + 30d | A (10d) |
| DLV-10 | Requirements Verification Traceability Matrix (RVTM) | 1.1.2 | Living + Per Gate | A (10d) |
| DLV-11 | Master Test & Evaluation Plan (TEMP / QTP) | 1.1.3 | TRR - 15d | A (10d) |
| DLV-12 | Detailed Test Procedures & Witness Notice Pack | 1.1.3 | Test - 10d | A (10d) |
| DLV-13 | Developmental & Qualification Test Reports (Raw CSV) | 1.1.3 | PTA / FCA - 10d | A (10d) |
| DLV-14 | System Safety Hazard Analysis Report (SSHA) | 1.1.5 | PDR / CDR / TRR | A (10d) |
| DLV-15 | Pre-Test Safety Release & Mishap Notification Log | 1.1.5 | Pre-Test / ≤24h | A (5d) |
| DLV-16 | Manufacturing Readiness Assessment (MRA) Package | 1.1.1.3 | PRR - 10d | A (10d) |
| DLV-17 | Product Baseline Bill of Materials (BOM) & CoC | 1.1.1.3 | PCA + 10d | A (10d) |
| DLV-18 | Counterfeit Prevention & Parts Obsolescence (DMSMS) Plan | 1.1.2 | CDR / Semi-Annual | A (10d) |
| DLV-19 | Configuration Management & ECP/Variance Log | 1.1.2 | Continuous / Monthly | I |
| DLV-20 | Program Risk, Issue & Opportunity (RIO) Register | 1.1.4 | Monthly | I |
| DLV-21 | Cybersecurity / NIST SP 800-171 / SBOM Compliance Pack | 1.1.5 | Per Gate / Annual | A (10d) |
| DLV-22 | Monthly Status & Financial Variance Report | 1.1.4 | Monthly (10th Bus. Day) | I |
| DLV-23 | Data Accession List (DAL — DI-MGMT-81453C) | 1.1.4 | Monthly | I |
| DLV-24 | Pre-Award & Updated IP Rights Assertions (GRID) | 1.1.5 | Award + Per Mod | A (10d) |
| DLV-25 | Provisioning Parts List (PPL — Optional CLIN) | 1.1.5 | If Option Exercised | A (10d) |
| DLV-26 | Operator & Maintainer Technical Manual (Optional CLIN) | 1.1.5 | If Option Exercised | A (10d) |
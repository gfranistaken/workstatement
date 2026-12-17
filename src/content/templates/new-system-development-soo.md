---
title: "Clean-Sheet New System Development (TMRR / EMD / NPI) — Statement of Objectives (SOO)"
shortTitle: "1.5 Clean-Sheet System Development (SOO)"
description: "Outcome-driven Statement of Objectives for greenfield system/subsystem development from Capability Needs Statement through SRR, SFR, PDR, CDR, and Engineering Development Models (EDMs)—without legacy Form-Fit-Function host constraints."
archetypeCode: "1.5"
category: "Hardware Engineering & Systems Development"
format: "SOO"
groupSlug: "new-system-development"
contractTypes: "CPIF, FPIF, Competitive Multi-Award TMRR → EMD Down-Select"
typicalLength: "3–5 pages"
hasWbs: false
hasDeliverables: false
hasPrs: false
order: 1
---

<!-- ws-meta-start -->
> **Practitioner Note:** Use this SOO for **greenfield / clean-sheet development** (MCA Milestone A→B TMRR/EMD or Commercial NPI Phase 1–3) where no prior Form-Fit-Function baseline exists. Competing offerors propose their own architecture, system specification allocation, SOW/PWS, `MIL-STD-881F` CWBS, and MOSA Key Interface Profiles (KIPs).
<!-- ws-meta-end -->

## STATEMENT OF OBJECTIVES (SOO)

### Clean-Sheet [System / Subsystem Name] — Competitive Development & Engineering Maturation

- **Solicitation / RFP Number:** [RFP-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Program Office]

### 1.0 Purpose and Mission Context

**[Sponsoring Organization]** is initiating the clean-sheet development of **[System Name]** to satisfy the operational capability requirements defined in **[Capability Development Document (CDD) / Capability Needs Statement / Market Requirements Document ID]**. Unlike a legacy drop-in obsolescence redesign, **[System Name]** establishes a new-start modular hardware-and-software architecture built from the ground up for lifecycle affordability, rapid technology insertion, and multi-vendor competitive production.

Because competing architectural decompositions, hardware/software allocations, and manufacturing approaches can satisfy mission performance, this Statement of Objectives (SOO) defines top-level operational, technical, schedule, and programmatic objectives rather than prescriptive engineering tasks. Offerors shall propose their tailored Statement of Work (SOW) or Performance Work Statement (PWS), Contract Work Breakdown Structure (CWBS), Integrated Master Plan/Schedule (IMP/IMS), and upfront Intellectual Property / Data Rights strategy.

### 2.0 Scope and Phased Competitive Structure

This acquisition spans requirements synthesis, preliminary and detailed design, Engineering Development Model (EDM) fabrication, developmental test and evaluation (DT&E), concurrent product support planning, and delivery of a build-to Developmental Technical Data Package (`MIL-STD-31000C`) ready to enter formal qualification and Low-Rate Initial Production (LRIP).

To retire technical risk before committing full engineering funding, the program is structured into **three sequential phases** executed via discrete Option CLINs or formal technical proceed gates:

- **Phase 1 — Concept Synthesis & Functional Baseline (Base, SRR → SFR):** Derive and allocate system/subsystem requirements, execute architecture trade studies, establish Key Interface Profiles (KIPs) and the Digital Engineering Authoritative Source of Truth (ASoT), and lock the Functional Baseline at System Functional Review (SFR).
- **Phase 2 — Preliminary Design & Risk-Reduction Prototyping (Option 1, PDR → Brassboard/PTA):** Mature the allocated baseline through Preliminary Design Review (PDR), build and test risk-reduction brassboards/prototypes in relevant environments (`TRL 5→6`), and support competitive down-select.
- **Phase 3 — Detailed Engineering, CDR & EDM Delivery (Option 2, CDR → EDMs):** Complete detailed hardware and embedded software design, pass Critical Design Review (CDR), build and integrate Engineering Development Models (EDMs), verify `MRL 7`, and deliver the Developmental TDP ready for qualification and LRIP transition.

**[Sponsoring Organization]** reserves the right to award multiple Phase 1/2 contracts and down-select to one or more performers at subsequent phase gates.

### 3.0 Core Program Objectives

#### 3.1 Technical, Architecture & Engineering Objectives

- **Net-New Requirements & Mission Thread Traceability:** Flow down top-level operational needs into a complete, verifiable System and Subsystem Specification Tree (`HWCI` + embedded `CSCI`) with 100% bi-directional traceability from mission outcomes (`MOS/MOE`) to technical performance measures (`MOP/TPM`).
- **Modular Open Systems Approach (MOSA):** Partition the system from inception into cohesive, independently upgradable hardware and software modules separated by well-defined, non-proprietary **Key Interface Profiles (KIPs)** and **Unlimited-Rights Interface Control Documents (ICDs)** (`10 U.S.C. § 4401`), preventing single-vendor lifecycle lock-in.
- **Authoritative Digital Engineering (ASoT):** Develop and maintain a living, model-based engineering baseline (`DoDI 5000.97` / SysML, 3D CAD, BOM, and simulation models) that serves as the single authoritative source for technical reviews and downstream manufacturing.
- **Hardware-Software Co-Design & Cyber Resilience:** Co-engineer physical hardware, embedded firmware/RTOS, and mission software with built-in cybersecurity (`NIST SP 800-171` / Cyber DT&E), anti-tamper/supply-chain integrity, and system safety (`MIL-STD-882E` / `ISO 14971`).
- **Concurrent Producibility & Product Support (IPS / RAM):** Design for manufacturability (`MRL 5→7`), reliability, availability, and maintainability (`FMECA`, `LORA`, `RCM`) concurrently with design maturation rather than deferring sustainment and testability until after CDR.

#### 3.2 Schedule & Decision-Gate Objectives

- **Phase 1 Exit (Target: [6] Months ARO):** Approved System Requirements Review (SRR) and System Functional Review (SFR) locking the Functional Baseline, open interface strategy, and initial digital system model.
- **Phase 2 Exit (Target: [14] Months ARO):** Approved Preliminary Design Review (PDR) locking the Allocated Baseline, brassboard test correlation (`TRL 6`), and updated lifecycle cost/producibility estimates supporting down-select.
- **Phase 3 Exit (Target: [24–30] Months ARO):** Approved Critical Design Review (CDR), delivered and integrated Engineering Development Models (EDMs), completed developmental checkout, and an accepted `MIL-STD-31000C` Developmental TDP ready for formal qualification and LRIP.

#### 3.3 Management, Data Rights & Governance Objectives

- **Integrated Cost, Schedule & Risk Transparency:** Align the SOW/PWS, `MIL-STD-881F` CWBS, IMP, and logic-linked IMS to provide early visibility into critical-path shifts, technical performance margins, and cost variance.
- **Lean, High-Trust Review Cadence:** Favor live digital repository walkthroughs, model reviews, and witnessed developmental test events over redundant static paper reports.
- **Upfront IP & Data Rights Clarity:** Deliver an unambiguous pre-award IP assertion schedule (`GRID` / Background-Foreground IP Matrix) securing Buyer rights to system-level interfaces, developmental models, and reprocurement pathways while clearly demarcating privately funded internal module IP.

### 4.0 Key Constraints & Proposal Instructions

- **Governing Capability Baseline:** Attachment 1 (`[CDD / Capability Needs Statement ID]`) and Attachment 2 (`[External System-of-Systems ICD ID]`).
- **Buyer Review Clock:** Buyer will provide consolidated review comments on formal decision-gate packages within ten (10) business days of submission.
- **Excluded Scope (Base Development):** Formal production qualification lot builds, Low-Rate Initial Production (LRIP) lots, full-rate manufacturing, and operational site activation are excluded unless exercised via follow-on contract options.
- **Proposal Submittal:** Offerors shall submit a proposed **Contractor SOW (CSOW) or PWS** structured to the **Canonical 1.0–5.0 / 3.1–3.10 SOW/PWS Skeleton**, mapped 1:1 to a Level-3 `MIL-STD-881F` CWBS, Master Data Requirements List (CDRL/SDRL), and pre-award IP Assertion Matrix (`GRID`).

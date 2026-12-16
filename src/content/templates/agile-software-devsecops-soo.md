---
title: "Agile Custom Software & DevSecOps — Statement of Objectives (SOO)"
shortTitle: "2.1 Agile Software & DevSecOps (SOO)"
description: "DoDI 5000.87 Software Acquisition Pathway SOO separating MVP vs. ≤1-year MVCR, mandating MOSA open interfaces, Cyber DT&E, and zero-lock-in Git/CI-CD ownership."
archetypeCode: "2.1"
category: "Software, Digital, Data & AI Engineering"
format: "SOO"
groupSlug: "agile-software-devsecops"
contractTypes: "Modular FFP Capacity Pods, FPIF, OTA"
typicalLength: "3–4 pages"
hasWbs: false
hasDeliverables: false
hasPrs: false
order: 4
---

<!-- ws-meta-start -->
> **Practitioner Note:** Aligned to the **DoW/DoD Software Acquisition Pathway (`DoDI 5000.87`)**, **DoD Software Engineering Guidebook (July 2025)**, **SW DT&E in DevSecOps Guidebook (Jan 2025)**, and **Cyber DT&E Guidebook V3 (June 2025)**. Keeps the SOO pure (zero `"The Contractor shall..."` prescription) so offerors propose their optimal team topology, modular architecture, and DevSecOps execution plan.
<!-- ws-meta-end -->

## STATEMENT OF OBJECTIVES (SOO)

### [Application / Platform Name] — Agile Software Engineering & DevSecOps Delivery

### 1.0 Purpose & Operational Product Vision

[Sponsoring Organization] seeks a modern Agile software engineering partner to iteratively design, develop, secure, test, and deploy **[Application/Platform Name]** in support of the **[Capability Needs Statement (CNS) / Software Initial Capabilities Document (SW-ICD)]**. The platform will enable [target operational users] to [high-level mission outcome], incrementally retiring and decoupling legacy workflows across [Legacy System Name] via a Strangler-pattern transition without operational disruption.

### 2.0 Scope & Modular Acquisition Structure (`DoDI 5000.87`)

This acquisition follows the **Software Acquisition Pathway (`DoDI 5000.87`)** using modular, cross-functional capacity periods rather than fixed upfront feature specifications:

- **Base Period (Validation & Initial Operational Release):** Establish the DevSecOps pipeline and cloud Infrastructure-as-Code (IaC) runway, validate a user-tested **Minimum Viable Product (MVP)** within **[90–120] calendar days**, and deploy an accredited **Minimum Viable Capability Release (MVCR)** into the target operational environment **within 365 calendar days of initial funds obligation** (`DoDI 5000.87` statutory threshold).
- **Option Periods ([Four 6-Month] Iterative Expansion Periods):** Execute continuous capability releases (at least annually into operations, with biweekly Continuous Delivery to pre-production) guided by the Buyer Product Owner, the **User Agreement (UA)**, and **Annual Value Assessments** fusing operational user telemetry with DT&E results.

### 3.0 Core Program Objectives

Offerors are invited to propose an Agile Performance Work Statement (PWS), cross-functional Pod topology, modular architecture, and DevSecOps delivery approach achieving:

1. **Continuous Operational Value Delivery:** Deliver working, user-validated software increments into pre-production every [2 weeks] and into operations via decoupled release mechanisms (feature toggles, canary/blue-green deployments, automated rollback) prioritized dynamically in a shared Product Backlog.
2. **Modular Open Systems Approach (MOSA — `10 U.S.C. § 4401`):** Architect the system with cohesive, loosely coupled modules and open, versioned Key Interfaces (e.g., OpenAPI 3.x / AsyncAPI / Protobuf, OCI-compliant containers) so future capability swaps or multi-vendor competition occur without platform rewrite.
3. **Continuous DT&E & Built-In Cyber Resilience (`DoW Manual 5000.103`):** Embed an automated Test Pyramid (unit, API/contract, load/performance, accessibility, and STAT/combinatorial testing) and Cyber DT&E (threat modeling as code, automated SAST/DAST/SCA, SBOM + VEX + OSS license vetting, and Government CVI/CVPA access) directly inside CI/CD to achieve and sustain **Continuous Authority to Operate (cATO)** under `DoDI 8510.01`.
4. **Human-Centered Design & Operational Usability:** Co-design and validate workflows directly with operational end users prior to implementation, maintaining 100% compliance with **Section 508 / WCAG 2.1 Level AA** accessibility standards.
5. **Zero Vendor Lock-In & Clean-Room Portability:** Deliver 100% of source code, CI/CD pipeline-as-code definitions, IaC, container build recipes, automated test suites, and Architecture Decision Records (ADRs) daily into Government-owned repositories, continuously proving reproducible clean-room builds on Government-controlled runners.

### 4.0 Key Constraints, Boundaries & Proposal Submission Instructions

- **Statutory & Security Constraints:** Must deploy an accredited MVCR ≤ 365 calendar days from first obligation; must operate within **[DoD Cloud Computing SRG Impact Level IL-4 / IL-5 / IL-6]** and integrate with the designated Cybersecurity Service Provider (CSSP).
- **Government-Furnished Support (User Agreement):** The Buyer commits a dedicated Government Product Owner, operational SMEs under the User Agreement for sprint demos/UAT, and Government DT&E/SW ITT participants.
- **Required Proposal Artifacts (Section L / M):** Offerors shall submit: (a) a tailored **Agile PWS & PRS** structured to the **WorkStatement.com Canonical `1.0–5.0` / `3.1–3.10` Skeleton** (avoiding story-point velocity SLAs); (b) a concise **Draft Agile SDP** detailing Pod composition (DCWF-aligned), branching/CI-CD toolchain, and test pyramid; (c) a pre-award **Data Rights Assertion Matrix (GRID, `DFARS 252.227-7017`)** confirming Unlimited Rights on MOSA Key Interfaces and Government-funded code; and (d) a **Pod Capacity & Labor Rate Model** clearly bounding FFP capacity vs. dynamic backlog scope.

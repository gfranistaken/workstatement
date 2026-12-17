---
title: "Autonomous / Unmanned Systems (UxS) & Cyber-Physical Robotics — SOO"
shortTitle: "1.10 Autonomous / Unmanned Systems (SOO)"
description: "Outcome-driven Statement of Objectives for attritable or reusable Unmanned Systems (UAS/USV/UGV) and cyber-physical robotics—activating MIL-STD-881F Appendix G, dual-speed hardware/autonomy decoupling, MOSA open interfaces, and APUC unit-cost targets."
archetypeCode: "1.10"
category: "Hardware Engineering & Systems Development"
format: "SOO"
groupSlug: "autonomous-unmanned-systems"
contractTypes: "FPIF, FFP Payable Milestones, Competitive MTA / OTA / Commercial Pilot"
typicalLength: "3–5 pages"
hasWbs: false
hasDeliverables: false
hasPrs: false
order: 1
---

<!-- ws-meta-start -->
> **Practitioner Note:** Use this SOO for **embodied cyber-physical systems** (UAS, USV, UGV, attritable autonomous vehicles, or commercial/industrial AMRs) where physical hardware, sensors, edge compute, autonomy software, and Ground Control Stations (GCS) must co-evolve under **`MIL-STD-881F Appendix G`**. *(For cloud/enterprise AI & LLM pipelines without physical vehicles, use `2.3 Data & AI/ML Engineering`).*
<!-- ws-meta-end -->

## STATEMENT OF OBJECTIVES (SOO)

### [Unmanned / Autonomous System Name] — Cyber-Physical Development, Autonomy & Operational Demonstration

- **Solicitation / RFP Number:** [RFP-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Autonomy Program Office]

### 1.0 Purpose and Operational Context

**[Sponsoring Organization]** is acquiring a modular, software-defined **[Unmanned Aerial / Surface / Ground / Robotic System]** capable of executing **[Target Mission Threads]** inside contested, GPS-degraded, and communications-denied environments. Because autonomy algorithms evolve on a weekly cadence while airframes/chassis and sensors evolve on a multi-month manufacturing cadence, this acquisition deliberately decouples **physical platform hardware lots** from **continuous autonomy software drops**.

This Statement of Objectives (SOO) defines operational mission outcomes, unit-cost affordability ceilings, open interoperability interfaces, and physical safety guardrails. Offerors shall propose their tailored **Performance Work Statement (PWS)**, `MIL-STD-881F Appendix G` WBS (Vehicle + Payload/Autonomy + GCS/Datalink), and iterative SIL/HIL-to-field demonstration cadence.

### 2.0 Scope & Dual-Speed Acquisition Structure

The program encompasses cyber-physical platform engineering, modular payload integration, onboard edge-AI/autonomy software development, Ground Control Station (GCS) / fleet-management integration, range safety certification, and delivery of **[Qty: X]** operational vehicles plus continuous software releases:

- **Phase 1 — Open Architecture Lock, SIL/HIL & Benchtop Autonomy (Base, 4–6 Months):** Lock Vehicle/Payload/GCS Open ICDs, establish the Digital Twin / SIL-HIL simulation testbed, and verify core autonomous behaviors and safety-envelope interlocks (`Runtime Assurance`).
- **Phase 2 — Integrated Field Prototypes, Safety Release & Contested-Environment Demos (Option 1, 6–12 Months):** Deliver field-representative vehicles, achieve Range Safety / Airworthiness Clearance, and demonstrate autonomous mission execution under GPS-degraded / RF-jammed Operational Design Domain (ODD) conditions.
- **Phase 3 — Low-Rate Attritable Lot & Continuous Autonomy Software Drops (Option 2):** Deliver production-representative vehicle lots meeting the **Average Procurement Unit Cost (`APUC`)** ceiling while pushing verified bi-weekly autonomy software releases through automated CI/CD and HIL regression gates.

### 3.0 Core Program Objectives

#### 3.1 Cyber-Physical & Autonomy Objectives

- **Dual-Speed Hardware / Software Decoupling:** Architect the vehicle so containerized autonomy, perception, and mission-planning software updates deploy rapidly via CI/CD onto onboard edge compute without requiring hardware redesigns or re-certification of unchanged mechanical subsystems.
- **Open Modular Interoperability (MOSA):** Expose non-proprietary, **Unlimited-Rights Open Interfaces** across Vehicle ↔ Payload, Autonomy ↔ Flight/Drive Controller, and Vehicle ↔ GCS (`OMS/UCI`, `STANAG 4586`, `SOSA/CMOSS`, `ROS 2` / `DDS` / `MAVLink` profiles) enabling third-party payloads and Government-owned autonomy behaviors.
- **Contested-Environment Resilience:** Maintain safe autonomous navigation, target/obstacle perception, and graceful degradation during intermittent or denied GNSS/GPS and RF datalink disruptions.
- **Attritable / Affordable Unit Economics:** Engineer for manufacturability and commercial component reuse to meet the target **Unit Flyaway / `APUC` ceiling of [\$X per vehicle]** at lot production quantities.

#### 3.2 Physical Safety, Cyber & Supply-Chain Objectives

- **Verifiable Physical Safety & Kill-Switch Interlocks:** Enforce deterministic **Runtime Assurance (RTA)**, geofencing, lost-link failsafes, and independent hardware Flight/Motion Termination Systems (`RCC 319` / `ISO 10218` / `DoDD 3000.09` as applicable) verified through SIL/HIL prior to live range/field operation.
- **FOCI-Free Supply Chain & Embedded Cyber Resilience:** Guarantee 100% compliance with **`NDAA Section 848` / `Section 889` / Blue UAS** component restrictions across flight controllers, radios, batteries, optics, and edge processors, paired with signed firmware, `SBOM`/`AIBOM`, and embedded Cyber-EMSO testing.

### 4.0 Key Constraints & Proposal Instructions

- **Governing Operational Envelope:** Attachment 1 (`[Mission Threads, ODD & APUC Ceiling]`) and Attachment 2 (`[GCS / Datalink / Spectrum Constraints]`).
- **Accelerated Government Review Clock:** Buyer will review and return consolidated comments on milestone packages within **five (5) business days**.
- **Proposal Submittal:** Offerors shall submit a proposed **PWS** structured to the **Canonical `1.0–5.0` / `3.1–3.10` Skeleton**, mapped to **`MIL-STD-881F Appendix G`**, a unit-cost (`APUC`) breakdown, a FOCI-free BOM attestation, and an upfront IP / Open-Interface Matrix (`GRID`).

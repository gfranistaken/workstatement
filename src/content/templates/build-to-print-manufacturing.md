---
title: "Full-Rate Build-to-Print Manufacturing — Statement of Work (SOW)"
shortTitle: "1.4 Build-to-Print Manufacturing"
description: "Strict configuration-locked production SOW enforcing zero unauthorized design variances, AS9102 First Article Inspection (FAI/FAT), Statistical Process Control (SPC), and Lot Acceptance Testing."
archetypeCode: "1.4"
category: "Hardware Engineering & Systems Development"
format: "SOW"
groupSlug: "build-to-print-manufacturing"
contractTypes: "Firm-Fixed-Price (FFP) Production Lots"
typicalLength: "8–12 pages"
hasWbs: true
hasDeliverables: true
hasPrs: false
order: 11
---

- **Government Context:** Milestone C Full-Rate Production (FRP), Build-to-Print Hardware Procurement, FAR 52.209-4 First Article Approval

- **Commercial Context:** Contract Manufacturing Agreement (CMA), Electronics Manufacturing Services (EMS) / Precision Machining Build-to-Print SOW

- **Practitioner Callout for workstatement.com — Why Build-to-Print Requires a Strict SOW (Never an SOO):**

- Once a hardware design is locked (post-CDR/PCA) and the Buyer owns a validated **Product-Level Technical Data Package (TDP)**, innovation on product geometry or part selection is *dangerous* without formal engineering review.

- **How this Template Solves It:** Unlike Archetype 1.2 (where we solicited design creativity), this **Build-to-Print SOW** enforces **zero (**0**) unauthorized deviations** from the build-to TDP, strict **First Article Inspection & Testing (FAI/FAT)** before unlocking volume production, **Statistical Process Control (**Cpk ≥1.33**)** on Critical-to-Quality (CTQ) features, counterfeit-part traceability, and **Lot Acceptance Testing (LAT)**.

## Full-Text Build-to-Print Manufacturing Statement of Work (SOW)

### 1.0 Background and Scope

[Sponsoring Organization] requires turnkey build-to-print procurement, manufacturing, assembly, inspection, First Article Testing (FAT), Lot Acceptance Testing (LAT), serialization, and delivery of [Item Name, Part Number(s), Revision Level] strictly in accordance with the Buyer-furnished Product-Level Technical Data Package (TDP). The Contractor shall furnish all tooling (except designated GFP/CFP tooling), certified raw materials, electronic/mechanical components, calibrated inspection equipment, and facilities required to manufacture and deliver [Base Quantity + Option Quantities] conforming units.

### 2.0 Applicable Manufacturing, Quality & Packaging Standards

- **Buyer-Furnished Baseline:** Product-Level TDP [Drawing Package ID, Rev X], Bill of Materials [BOM ID], Acceptance Test Specification [ATS ID].

- **Quality & Inspection Standards:** [AS9100D (Aerospace/Defense) / ISO 9001:2015 / ISO 13485 (Medical) / IATF 16949 (Automotive)], **AS9102C** (First Article Inspection Requirement), **ANSI/ASQ Z1.4** (Sampling Procedures and Tables for Inspection by Attributes, c=0 Zero-Acceptance Number sampling), **ISO/IEC 17025 / ANSI Z540.3** (Calibration).

- **Workmanship, Marking & Counterfeit Prevention:** [IPC-A-610 / J-STD-001 Class 3 Soldering], [MIL-STD-130 (IUID) / GS1 Barcode Serialization], **SAE AS5553 / AS6171** (Counterfeit Electronic Parts Prevention), **ASTM D3951 / MIL-STD-2073** (Packaging).

### 3.0 Manufacturing, Quality & Acceptance Requirements

#### 3.1 Baseline Configuration Lock & Variance/ECP Prohibition (WBS 1.1)

- **Strict Build-to-Print Compliance:** The Contractor shall manufacture 100% of assemblies strictly to the revisions specified in the contract TDP. **Zero (**0**) part substitutions, material grade swaps, PCB layout edits, or dimensional modifications** are permitted without prior written Contracting Officer / Buyer Configuration Control Board (CCB) approval.

- **Requests for Variance (RFV) & Engineering Change Proposals (ECP):** If a component obsolescence issue or manufacturability enhancement arises, the Contractor shall submit a formal ECP or RFV (DLV-MFG-01) prior to altering fabrication.

#### 3.2 Manufacturing Readiness, First Article Inspection (FAI) & First Article Test (FAT) (WBS 1.2)

- **Production Readiness Review (PRR):** Prior to fabricating First Article units, host an on-site or virtual PRR demonstrating frozen shop-floor work travelers, calibrated fixtures/test stations, Supply Chain Certificates of Conformance (CoC), and Process Failure Mode and Effects Analysis (PFMEA) (DLV-MFG-02).

- **First Article Manufacture & Hold Gate:** Fabricate [Quantity, e.g., 3–5] First Article units using the **exact production tooling, personnel, sub-tier suppliers, and manufacturing processes** intended for full-rate production.

- **AS9102 First Article Inspection & Functional FAT:** Perform 100% dimensional/characteristic ballooned verification per AS9102 Forms 1–3 and full environmental/functional First Article Qualification Testing per [ATS ID], witnessed by the Buyer Quality Representative (DLV-MFG-03).

- **Mandatory Production Hold:** Fabrication of full-rate production lots prior to formal written Buyer approval of the FAI/FAT Report (DLV-MFG-03) is **strictly at the Contractor's sole financial risk**. Any subsequent change in manufacturing facility, major sub-tier vendor, tooling, or production hiatus exceeding [12] months triggers a mandatory Delta FAI.

#### 3.3 Full-Rate Production, Statistical Process Control (SPC) & Non-Conformance Control (WBS 1.3)

- **Process Capability (**Cpk**):** Track real-time Statistical Process Control (SPC) charts on all drawing Key Characteristics / Critical-to-Quality (CTQ) dimensions, maintaining process capability index:

Cpk ≥1.33

Any process dropping below Cpk=1.33 requires immediate 100% containment inspection and documented corrective action (DLV-MFG-04).

- **Material Review Board (MRB) Restriction:** The Contractor has **zero (**0**) unilateral "Use-As-Is" or "Repair" MRB authority** on non-conforming characteristics affecting form, fit, function, safety, reliability, or interchangeability. Non-conforming material shall be physically segregated in a locked/quarantined cage and dispositioned strictly as Scrap, Rework-to-Print, or submitted via RFV to the Buyer.

- **Counterfeit Mitigation & Lot Traceability:** Procure 100% of active/passive electronic parts and specialty metals exclusively from Original Component Manufacturers (OCMs), OEMs, or OCM-Authorized Franchised Distributors. Independent broker purchases are prohibited without prior written Buyer waiver and SAE AS6171 laboratory authentication testing. Maintain full serialized upward/downward lot genealogy from raw material heat/date-code lots to finished unit serial numbers.

#### 3.4 Lot Acceptance Testing (LAT), Serialization, Packaging & Delivery (WBS 1.4)

- **End-of-Line ATP & Lot Sampling:** Perform 100% functional Acceptance Test Procedure (ATP) screening on every manufactured unit, plus destructive/environmental Lot Acceptance Testing (LAT) per [ATS ID] on each production lot (DLV-MFG-05).

- **Serialization & Delivery Package:** Permanently mark each accepted unit per [MIL-STD-130 IUID / Buyer Serialization Spec], package with ESD/moisture-barrier protection per [ASTM D3951 / MIL-STD-2073], and include a signed **Certificate of Conformance (CoC) & Acceptance Data Package** (DLV-MFG-06, e.g., DD Form 250 / WAWF Receiving Report or Commercial Packing Release) with every shipment.

### 4.0 Build-to-Print Manufacturing WBS & Deliverables Matrix

#### 4.1 Aligned Production WBS (MIL-STD-881 / Manufacturing Standard)

1.0 [Hardware Item] Full-Rate Production Program

1.1 Manufacturing Planning, Tooling/Test Fixture Setup & Configuration Control

1.2 First Article Units, AS9102 FAI & First Article Qualification Testing (FAT)

1.3 Full-Rate Recurring Manufacturing, Sub-Tier Supply Chain & SPC Quality Control

1.4 End-of-Line ATP, Lot Acceptance Testing (LAT), Serialization, Packaging & Delivery

#### 4.2 Build-to-Print Production Deliverables (CDRL / SDRL Matrix)

| ID | Deliverable Title | Standard / DID Ref | Milestone / Cadence |
| --- | --- | --- | --- |
| DLV-MFG-01 | Engineering Change Proposal (ECP) / Request for Variance (RFV) | DI-SESS-80639E / 80640E | Event-Driven (Pre-Change) |
| DLV-MFG-02 | Manufacturing Quality Control Plan, PFMEA & Production Readiness Brief | ISO 9001 / AS9100 | 10 Days Pre-PRR |
| DLV-MFG-03 | AS9102 First Article Inspection (FAI) & First Article Test (FAT) Report | DI-NDTI-80809B / AS9102C | Pre-FRP Hold Gate |
| DLV-MFG-04 | Monthly Production Progress, Line-of-Balance (LOB), Yield & SPC (Cpk) Report | DI-MGMT-80258 | Monthly (5th Bus. Day) |
| DLV-MFG-05 | Lot Acceptance Test (LAT) & Non-Conformance / RCCA Report (8D Format) | DI-NDTI-80809B / 8D | Per Production Lot / Event |
| DLV-MFG-06 | Certificate of Conformance (CoC), As-Built Serialized Genealogy & DD 250 | FAR 52.246-15 / WAWF | Every Shipment |
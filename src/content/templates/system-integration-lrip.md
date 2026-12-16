---
title: "Full-Scale System Integration, Qualification & LRIP — Statement of Work (SOW)"
shortTitle: "System Integration & LRIP (SOW)"
description: "Prescriptive Engineering & Manufacturing Development (EMD) through Low-Rate Initial Production (LRIP) SOW covering DVT/PVT qualification, environmental testing, PCA/FCA audits, and pilot lot delivery."
archetypeCode: "1.3"
category: "Hardware Engineering & Systems Development"
format: "SOW"
groupSlug: "system-integration-lrip"
contractTypes: "CPIF / FPIF (EMD) + FFP Option (LRIP)"
typicalLength: "12–18 pages"
hasWbs: true
hasDeliverables: true
hasPrs: false
order: 3
---

## STATEMENT OF WORK (SOW)
### Full-Scale System Integration, Qualification & Low-Rate Initial Production (LRIP)

### 1.0 Background and Scope
This Statement of Work (SOW) defines the engineering, system integration, formal qualification testing, Manufacturing Readiness Level (MRL) maturation, and Low-Rate Initial Production (LRIP) tasks required by **[Sponsoring Organization]** for **[System Name]**. The contract is structured as a Base Engineering & Manufacturing Development (EMD) CLIN transitioning via a formal Production Readiness Review (PRR) gate to a severable Firm-Fixed-Price (FFP) LRIP Option CLIN.

### 2.0 Applicable Documents
Documents listed below are mandatory **only** to the exact sections and tailoring explicitly invoked in Section 3.0:
- **System Performance Specification (`[SPEC-ID]`):** Authoritative product performance and environmental requirements.
- **MIL-STD-881F / PMI WBS Standard:** Product-oriented Work Breakdown Structure hierarchy.
- **MIL-STD-810H (Methods 501.7, 502.7, 514.8, 516.8):** Environmental Qualification Testing.
- **MIL-STD-461G (CE102, RE102, CS114, RS103):** Electromagnetic Interference (EMI/EMC) Qualification.
- **AS9100D / ISO 9001 & AS9102:** Quality Management and First Article Inspection (FAI).

### 3.0 Requirements

#### 3.1 System Integration & Production-Representative Build (WBS 1.1)
The Contractor shall integrate all hardware, firmware, and embedded software subsystems into **[Qty: 6]** Production-Representative Qualification Units (QUs) conforming to the baselined Critical Design Review (CDR) Technical Data Package (TDP). The Contractor shall deliver the Integration Readiness Package (**DLV-01**) ten (10) business days prior to Test Readiness Review (TRR).

#### 3.2 Formal Qualification Testing — DVT / Environmental / EMI (WBS 1.2)
The Contractor shall submit the Qualification Test Plan & Procedures (**DLV-02**) for Buyer Approval at least fifteen (15) business days prior to TRR. Upon Buyer TRR authorization, the Contractor shall execute full Design Verification & Qualification Testing (thermal, vibration, shock, EMI/EMC, and reliability stress screening) and deliver the signed Qualification Test Report (**DLV-03**) with 100% traceability to the System Specification Verification Matrix.

#### 3.3 Functional & Physical Configuration Audits — FCA / PCA (WBS 1.3)
Following qualification test completion, the Contractor shall host a Buyer-witnessed Functional Configuration Audit (FCA) and Physical Configuration Audit (PCA) to establish the Product Baseline. The Contractor shall deliver the final Level-3 Product TDP (**DLV-04**) in native editable 3D CAD (STEP AP242 + native), schematics, BOM, and software build scripts with Unlimited / Government Purpose Rights for all open Form-Fit-Function interfaces.

#### 3.4 Production Readiness & Low-Rate Initial Production — LRIP Option (WBS 1.4)
Upon written exercise of the LRIP Option CLIN by the Contracting Officer (CO), the Contractor shall complete a Manufacturing Readiness Assessment (MRA to MRL 8), execute AS9102 First Article Inspection (**DLV-05**) on Lot 1 Unit 1, and manufacture, acceptance-test, and deliver **[Qty: 25]** LRIP units with Certificates of Conformance (**DLV-06**).

#### 3.5 Program Management, IMS & Bilateral Governance (WBS 1.5)
The Contractor shall maintain a resource-loaded Integrated Master Schedule (**DLV-07**) updated monthly by the 5th business day. The Buyer will provide consolidated written review comments or formal approval on all Approval-coded (`A`) deliverables within ten (10) business days of receipt.

### 4.0 Synchronized WBS & Deliverables Matrix

#### 4.1 Aligned Product-Oriented WBS
| WBS Code | Level | WBS Element Title | SOW Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | System Integration & Qualification Units | 3.1 | DLV-01 |
| 1.2 | 2 | Formal Qualification Testing (DVT / Env / EMI) | 3.2 | DLV-02, DLV-03 |
| 1.3 | 2 | Configuration Audits (FCA/PCA) & Final TDP | 3.3 | DLV-04 |
| 1.4 | 2 | Production Readiness & LRIP Option Lot | 3.4 | DLV-05, DLV-06 |
| 1.5 | 2 | Program Management & IMS | 3.5 | DLV-07 |

#### 4.2 Master Deliverables Matrix (CDRL / SDRL)
| ID | Deliverable Title | WBS | SOW Ref | Native Format | Due / Cadence | Approval |
| --- | --- | --- | --- | --- | --- | --- |
| DLV-01 | Integration Readiness Package | 1.1 | 3.1 | PDF + BOM `.xlsx` | TRR - 10 Bus. Days | A (10d) |
| DLV-02 | Qualification Test Plan & Procedures (QTP) | 1.2 | 3.2 | Native `.docx` + Matrix | TRR - 15 Bus. Days | A (10d) |
| DLV-03 | Qualification Test Report (QTR) | 1.2 | 3.2 | Native Report + Raw CSV | FCA - 10 Bus. Days | A (10d) |
| DLV-04 | Final Level-3 Product TDP & Open ICDs | 1.3 | 3.3 | STEP AP242 + Native CAD | PCA + 10 Bus. Days | A (10d) |
| DLV-05 | AS9102 First Article Inspection (FAI) Pack | 1.4 | 3.4 | AS9102 Forms 1–3 | Prior to Lot 1 Ship | A (10d) |
| DLV-06 | LRIP Acceptance Test Data & CoC | 1.4 | 3.4 | Signed CoC + CSV | Per Unit Shipment | A (5d) |
| DLV-07 | Integrated Master Schedule (IMS) | 1.5 | 3.5 | Native `.mpp` / `.xml` | Monthly (5th Bus. Day) | I |

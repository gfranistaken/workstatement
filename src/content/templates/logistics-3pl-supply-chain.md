---
title: "Logistics, Supply Chain, Warehousing & 3PL Distribution — Performance Work Statement (PWS)"
shortTitle: "Logistics, Warehousing & 3PL (PWS)"
description: "Performance-based PWS for 3PL warehousing, inventory control, PHS&T packaging, hazmat/cold-chain handling, and global order fulfillment with OTIF and inventory accuracy SLAs."
archetypeCode: "3.3"
category: "Sustainment, Operations & Managed Services"
format: "PWS"
groupSlug: "logistics-3pl-supply-chain"
contractTypes: "FFP Monthly Storage + Per-Transaction Unit Rate"
typicalLength: "8–12 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 10
---

## PERFORMANCE WORK STATEMENT (PWS)
### Logistics, Supply Chain, Warehousing & 3PL Distribution Operations

### 1.0 Background and Scope
**[Sponsoring Organization]** requires end-to-end third-party logistics (3PL), climate-controlled/secure warehousing, inventory management, Packaging, Handling, Storage & Transportation (PHS&T), and multi-modal distribution for **[Product Line / Fleet Spares Portfolio]**.

### 2.0 Applicable Logistics & Safety Standards
- **ISO 9001:2015 / AS9120B** (Aerospace/Industrial Warehousing & Distribution Quality).
- **MIL-STD-2073-1E / ASTM D3951** (Military & Commercial Preservation and Packaging).
- **49 CFR / IATA / IMDG** (Hazardous Materials / Dangerous Goods Transport Compliance).

### 3.0 Performance Requirements

#### 3.1 Receiving, Inspection & Put-Away (WBS 1.1)
**Required Result:** Receive inbound shipments, verify quantity/condition against packing lists, serialize/barcode assets in the Warehouse Management System (WMS), and complete put-away with automated receipt confirmation (**DLV-01**).
**Performance Standard:** ≥99.0% of inbound receipts processed into WMS within **24 clock hours** of dock arrival; 100% discrepancy reporting (OS&D) within 1 business day.

#### 3.2 Inventory Control, Cycle Counting & Shelf-Life Management (WBS 1.2)
**Required Result:** Maintain real-time lot, serial, and FIFO/FEFO shelf-life traceability across all stored inventory via live WMS portal and Monthly Inventory Accuracy Report (**DLV-02**).
**Performance Standard:** ≥99.5% wall-to-wall and cycle-count unit accuracy; zero (0) expired shelf-life items shipped to field units.

#### 3.3 Pick, Pack, PHS&T & On-Time Fulfillment (WBS 1.3)
**Required Result:** Pick, preserve, package, label, and dispatch routine and mission-critical (AOG / Priority 1) requisitions with full chain-of-custody tracking (**DLV-03**).
**Performance Standard:** Priority/AOG orders shipped within **4 clock hours** (≥99% on-time); Routine orders shipped within **24 business hours** (≥98% OTIF); picking error rate ≤ **0.2%**.

#### 3.4 Reverse Logistics, Quarantine & Hazmat Compliance (WBS 1.4)
**Required Result:** Segregate unserviceable returns, manage Material Review Board (MRB) quarantine cages, and maintain 100% DOT/IATA compliance for hazardous materials (**DLV-04**).
**Performance Standard:** Zero (0) regulatory hazmat citations or improper disposal incidents.

### 4.0 WBS, Deliverables & Performance Requirements Summary (PRS)

#### 4.1 Aligned Logistics WBS
| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Inbound Receiving & Dock-to-Stock | 3.1 | DLV-01 |
| 1.2 | 2 | Inventory Control & Cycle Counting | 3.2 | DLV-02 |
| 1.3 | 2 | Order Fulfillment, PHS&T & Distribution | 3.3 | DLV-03 |
| 1.4 | 2 | Reverse Logistics, Quarantine & Compliance | 3.4 | DLV-04 |

#### 4.2 Deliverables Matrix (CDRL / SDRL)
| ID | Deliverable Title | WBS | PWS Ref | Format | Cadence | Approval |
| --- | --- | --- | --- | --- | --- | --- |
| DLV-01 | Daily Inbound Receipt & OS&D Feed | 1.1 | 3.1 | Automated EDI / API / CSV | Daily | I |
| DLV-02 | Inventory Accuracy & Shelf-Life Report | 1.2 | 3.2 | Live WMS + Monthly CSV | Monthly (3rd Bus. Day) | A (5d) |
| DLV-03 | OTIF Fulfillment & Carrier KPI Scorecard | 1.3 | 3.3 | Dashboard + Monthly Pack | Monthly (5th Bus. Day) | I |
| DLV-04 | Hazmat Compliance & Annual Audit Log | 1.4 | 3.4 | Signed Audit Package | Quarterly / Annual | A (10d) |

#### 4.3 Performance Requirements Summary (PRS / SLA Matrix)
| Ref | Required Outcome | Acceptable Quality Level (AQL) | Surveillance Method | Remedy / Credit |
| --- | --- | --- | --- | --- |
| PO-1 | Dock-to-Stock Speed | ≥99.0% within 24 hours | WMS Timestamp Audit | 2% monthly fee credit |
| PO-2 | Inventory Accuracy | ≥99.5% unit & location accuracy | Quarterly Blind Audit | 3% credit + shrink reimbursement |
| PO-3 | On-Time In-Full (OTIF) | ≥99% Priority (≤4h); ≥98% Routine (≤24h) | Carrier Scan / WMS Diff | 3% monthly fee credit |
| PO-4 | Picking & Packaging Quality | ≤0.2% error; 0 hazmat violations | Customer Defect Log | Free reshipment + 2% credit |

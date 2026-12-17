---
title: "Logistics, Supply Chain, Warehousing & 3PL Distribution — Performance Work Statement (PWS)"
shortTitle: "3.3 Logistics, Warehousing & 3PL (PWS)"
description: "Performance Work Statement for third-party logistics, warehousing, inventory management, and distribution—with accuracy, on-time fulfillment, and cold-chain or hazmat handling SLAs."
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

<!-- ws-meta-start -->
> **When to Use This Template:** Use this template when outsourcing warehouse operations, inventory accuracy, packaging, and order fulfillment to a logistics provider. Keep the buyer’s surveillance plan (QASP) as a separate document.
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### Logistics, Supply Chain, Warehousing & 3PL Distribution Operations

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

**[Sponsoring Organization]** requires third-party logistics (3PL), climate-controlled/secure warehousing, inventory control, Packaging, Handling, Storage & Transportation (PHS&T), and multi-modal distribution for **[Product Line / Fleet Spares Portfolio]**.

#### 1.2 Outcome Scope

Scope encompasses inbound receiving, serialized/shelf-life inventory management, routine and AOG/Priority 1 pick-pack-ship fulfillment, reverse logistics/MRB quarantine, and Phase-In/Phase-Out inventory transition.

#### 1.3 Contract Structure

Base Year plus Option Years combining FFP monthly storage CLINs with per-transaction receiving/fulfillment unit-rate CLINs.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents listed in Section 2.0 are mandatory **ONLY** to the exact section, method, or tailoring explicitly invoked in Section 3.0. All other portions of referenced MIL-STDs, handbooks, and industry standards are provided for engineering guidance only and shall not be construed as binding contractual requirements. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Catalogs (Sec. J):** Master Spares Catalog & Shelf-Life Matrix (`[CAT-ID]`).
- **2.2 Mandatory Tailored Standards:** `AS9120B` / `ISO 9001:2015` (Warehousing QMS), `MIL-STD-2073-1E` / `ASTM D3951` (PHS&T), `MIL-STD-130N` (IUID), `49 CFR` / `IATA` / `IMDG` (Hazmat), `OSHA 29 CFR 1910`, `NIST SP 800-171` / `DFARS 252.204-7012` (WMS/EDI Security), `ITAR / EAR` (Export Controls), `FAR 52.245-1` (GFP Custody), and `MIL-STD-881F`.
- **2.3 Non-Binding Reference:** *DoD Supply Chain Materiel Management Regulation (`DoDM 4140.01`)*.

### 3.0 Performance Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1, 1.2 & 1.3)

- **3.1.1 Receiving, Inspection & Put-Away:** Receive inbound shipments, verify condition, serialize/barcode assets in WMS, and complete put-away with automated **Daily Inbound & OS&D Feed (DLV-01, `DI-MGMT-81991`)**: **≥99.0% processed ≤24 clock hours**; 100% OS&D reporting ≤1 business day.
- **3.1.2 Inventory Control & Shelf-Life Management:** Maintain real-time lot, serial, IUID, and FIFO/FEFO shelf-life traceability via live WMS and **Monthly Inventory Accuracy Report (DLV-02, `DI-PSSS-82301`)**: **≥99.5% wall-to-wall/cycle-count accuracy**; **0 expired items shipped**.
- **3.1.3 Pick, Pack, PHS&T & On-Time Fulfillment:** Pick, preserve (`MIL-STD-2073-1E`/`ASTM D3951`), label, and dispatch orders (**DLV-03, `DI-MGMT-81991`**): **Priority/AOG shipped ≤4 clock hours (≥99%)**; **Routine ≤24 business hours (≥98% OTIF)**; **picking error ≤0.2%**.

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.4)

- **Quality System & Quarantine Control:** Maintain `AS9120B` certification (`DI-QCIC-81722`) and physically segregate unserviceable returns and suspect items in locked MRB quarantine cages.

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.2)

- **Blind Cycle-Count & Annual Wall-to-Wall Audits:** Support quarterly Buyer blind cycle-count audits and annual 100% wall-to-wall physical inventory reconciliations verifying ≥99.5% location and unit accuracy.

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration (WBS 1.4)

- **Hazmat, Cold-Chain & Warehouse Safety:** Maintain 100% compliance with `49 CFR` / `IATA` / `IMDG` dangerous goods transport, `OSHA 29 CFR 1910` material handling, and environmental disposal (**DLV-04**, **0 regulatory hazmat citations**). Notify CO/COR ≤8 hours of any reportable safety/hazmat incident.

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.3)

- **Monthly KPI Reviews & Bilateral Clock:** Deliver monthly **OTIF & Carrier KPI Scorecards (DLV-03, `DI-MGMT-81991`)** by the 5th business day (`DI-ADMN-81250C`). **Buyer Review Clock:** Buyer will issue written approval or discrepancy comments on Inventory & Hazmat Audits (DLV-02, DLV-04) within **5–10 business days** of receipt.

#### 3.6 Data Management, Repository Access (DAL) & Intellectual Property / Data Rights (GRID) (WBS 1.2)

- **WMS Data Ownership & EDI/API Feeds:** 100% of serialized inventory records, lot genealogy, and shipment history are Buyer property delivered via open EDI/API/CSV feeds with Unlimited Rights.

#### 3.7 Security, Cybersecurity, OPSEC, DD 254 & Supply Chain Risk Management (WBS 1.4)

- **Physical Warehouse, ITAR/EAR & WMS Cybersecurity:** Maintain physical access control (badged access, CCTV, locked high-value/AA&E cages), `ITAR`/`EAR` export compliance, and `NIST SP 800-171` / `DFARS 252.204-7012` cybersecurity on WMS/EDI interfaces.

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.1 & 1.3)

- **3.8.1 Phase-In (30 Days):** Execute initial stock transfer, WMS catalog load, and 100% baseline wall-to-wall reconciliation within 30 calendar days.
- **3.8.2 PHS&T & Spares Distribution — [RESERVED — Governed Under Section 3.1].**
- **3.8.3 Training — [RESERVED — Excluded from Base Contract].**
- **3.8.4 Phase-Out (60 Days):** Conduct final wall-to-wall inventory audit, pack/stage stock for successor carrier pickup, and export complete serialized WMS history prior to contract expiration.

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

- **GFP Inventory Custody (`FAR 52.245-1`):** Maintain strict `FAR 52.245-1` property accountability, shrink/loss investigation (FLIPL support), and IUID Registry updates for 100% of stored Government inventory. Buyer will provide Master Catalog updates (`GFI`), shipping account credentials, and timely MRB disposition instructions.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

- **Facility Operations & Authority:** Operate climate-controlled/secure warehouse facilities with 24×7 AOG on-call dispatch and unrestricted Buyer/DCMA audit access. Enforce Contractor ID, Non-Personal Services, CO-only scope-modification authority, and ≥10-day notice for Warehouse Operations Manager changes.

### 4.0 Performance Requirements Summary (PRS / SLA Matrix)

*(Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| Ref | Required Outcome | Acceptable Quality Level (AQL) | Surveillance Method | Remedy / Credit |
| --- | --- | --- | --- | --- |
| **PO-1 (3.1.1)** | Dock-to-Stock Speed | ≥99.0% within 24 clock hours | WMS Timestamp Audit | 2% monthly fee credit |
| **PO-2 (3.1.2, 3.3)** | Inventory Accuracy | ≥99.5% unit & location accuracy; 0 expired shipped | Quarterly Blind Audit | 3% credit + shrink reimbursement per `52.245-1` |
| **PO-3 (3.1.3)** | On-Time In-Full (OTIF) | ≥99% Priority (≤4h); ≥98% Routine (≤24h) | Carrier Scan / WMS Diff | 3% monthly fee credit |
| **PO-4 (3.1.3, 3.4)** | Picking & Hazmat Quality | ≤0.2% picking error; 0 hazmat violations | Defect & Audit Log | Free reshipment + 2% credit |

### 5.0 Acronyms, Abbreviations & Definitions

`3PL` (Third-Party Logistics) · `AOG` (Aircraft-on-Ground) · `EDI` (Electronic Data Interchange) · `FEFO/FIFO` (First-Expired/First-In, First-Out) · `FLIPL` (Financial Liability Investigation of Property Loss) · `GFP` (Government-Furnished Property) · `IATA/IMDG` (International Air / Maritime Dangerous Goods) · `IUID` (Item Unique Identification) · `MRB` (Material Review Board) · `OS&D` (Over, Short & Damaged) · `OTIF` (On-Time In-Full) · `PHS&T` (Packaging, Handling, Storage & Transportation) · `WMS` (Warehouse Management System).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F`)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Inbound Receiving, Dock-to-Stock & Transition | 3.1.1, 3.8 | DLV-01 |
| 1.2 | 2 | Inventory Control, Cycle Counting & WMS Data | 3.1.2, 3.3, 3.6 | DLV-02 |
| 1.3 | 2 | Order Fulfillment, PHS&T, Distribution & Program Mgmt | 3.1.3, 3.5, 3.10 | DLV-03 |
| 1.4 | 2 | Reverse Logistics, Quarantine, Physical/WMS Security & Hazmat | 3.2, 3.4, 3.7 | DLV-04 |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

| ID | Deliverable Title | Verified Active DID | WBS | PWS Ref | Format | Cadence | Appr. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| DLV-01 | Daily Inbound Receipt & OS&D Feed | DI-MGMT-81991 | 1.1 | 3.1.1 | Automated EDI / API / CSV | Daily | I |
| DLV-02 | Inventory Accuracy, Serialized Catalog & Shelf-Life Report | DI-PSSS-82301 | 1.2 | 3.1.2 | Live WMS + Monthly CSV | Monthly (3rd Bus. Day) | A (5d) |
| DLV-03 | OTIF Fulfillment & Carrier KPI Scorecard | DI-MGMT-81991 | 1.3 | 3.1.3, 3.5 | Dashboard + Monthly Pack | Monthly (5th Bus. Day) | I |
| DLV-04 | Hazmat Compliance, QMS & Annual Audit Log | DI-QCIC-81722 | 1.4 | 3.2, 3.4 | Signed Audit Package | Quarterly / Annual | A (10d) |

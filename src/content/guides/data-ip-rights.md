---
title: "Data Requirements & IP Rights Demystified (CDRLs, SDRLs, DIDs & GRID)"
description: "Prevent data bloat, silent IP lock-in, and orphan deliverables. Learn how to structure bulletproof CDRLs/SDRLs, tailor DIDs, and enforce Modular Open Systems Approach (MOSA) boundaries."
eyebrow: "Practitioner Guide · Volume 3"
order: 3
prevTitle: "WBS & The Golden Thread"
prevHref: "/guides/wbs-golden-thread"
nextTitle: "Red-Team Anti-Patterns"
nextHref: "/guides/red-team-checklist"
---

Hardware breaks, software gets refactored, and service contracts expire—but **technical data and intellectual property rights** determine whether a Buyer owns a sustainable capability for the next twenty years or gets trapped in a permanent single-vendor monopoly.

Despite its strategic importance, data management is routinely misunderstood. Engineers casually paste thirty deliverables into an SOW without checking what they cost, or fail to distinguish **buying physical delivery of a drawing** from **buying the legal license right to hand that drawing to a competing manufacturer**.

This guide decodes the mechanics of **CDRLs, SDRLs, DIDs, Data Accession Lists (DALs), Deferred Ordering, and Intellectual Property / Data Rights (GRID)** across Government and Commercial contracting.

## 1. The Core Architecture of Contract Data

In disciplined acquisition, **the SOW/PWS never specifies formatting rules for a deliverable**, and **the Data List never invents technical work**. Instead, three distinct components work in harmony:

[SOW / PWS Paragraph]           [CDRL (DD Form 1423) / SDRL]          [DID / Format Template]

Authorizes the technical  ───►  Governs WHEN, TO WHOM, HOW OFTEN, ───► Defines WHAT GOES INSIDE

activity that generates         review turnaround days, inspection/    the document (sections,

the information.                approval authority & distribution.     CAD format, schema).

### Government vs. Commercial Terminology Crosswalk

| Concept | Government (FAR / DFARS) | Commercial Enterprise (B2B) |
| --- | --- | --- |
| Master Deliverable Schedule | CDRL (Contract Data Requirements List, DD Form 1423) | SDRL (Supplier Data Requirements List) or Schedule B Deliverables Matrix |
| Content & Format Standard | DID (Data Item Description, e.g., DI-SESS-81000F listed in ASSIST database) | Data Format Specification (DFS) / Company Template / ISO-STEP / OpenAPI Standard |
| Internal Vendor Data Index | DAL (Data Accession List, DI-MGMT-81453B) | Vendor Engineering Artifact Index / Escrowed Documentation Inventory |
| IP & License Disclosure | Data Rights Assertions Table (DFARS 252.227-7017) / GRID (Gov Rights in Data) | Background vs. Foreground IP Schedule (MSA Exhibit) |

## 2. Anatomy of a Bulletproof CDRL (DD Form 1423) or Commercial SDRL

Every row in your Master Data Requirements List (or DD Form 1423 block) must answer seven operational questions unambiguously:

- **Data Item Number & Title (Block 1 & 2):** Unique identifier (A001 or DLV-01). *Rule: Never reuse the same sub-number for two different reports!*

- **Authority / DID (Block 4):** The exact Data Item Description (e.g., DI-NDTI-80566A for a Test Plan) or commercial format standard, **tailored** in Block 16 to strip out unneeded sections.

- **Contract / SOW Reference (Block 5):** The exact SOW/PWS paragraph authorizing the work (e.g., SOW 3.3.1).

- **Approval vs. Information Code (Block 8):**

- **A (Approval Required):** High-stakes gates (Test Plans, Product TDP, Safety Hazard Reports, Critical Design Baselines) where the Contractor *cannot proceed* without formal written Buyer approval.

- **Blank / I (Information / Review Only):** Routine status reports, meeting minutes, or CFSRs. *Warning: Marking every CDRL "A" paralyzes the Buyer's engineering team in administrative sign-off bottlenecks!*

- **Distribution & Marking (Block 9 & 14):** Who receives copies, delivery portal (ide/PLM/Git), and export-control / CUI / Proprietary markings.

- **Frequency & Submittal Timing (Block 10–13):** Standardized shorthand codes keep schedules crisp:

- ONE/R = One time with revisions | MTHLY = Monthly | QTRLY = Quarterly | ASREQ = As Required

- Milestone-tied codes: I = Initial Draft (e.g., 30 DAC [Days After Contract Award] or 15 Days Pre-PDR), U = Update, F = Final (30 Days Post-FCA).

- **Buyer Review Turnaround Window (Block 16 Remarks):** Always specify bilateral clock rules! Example: *"Buyer has* 15 *business days to approve or return consolidated comments; Contractor has* 10 *business days to incorporate comments and resubmit."* Without a Buyer turnaround clock, a late Buyer review gives the Contractor an excusable delay claim!

## 3. DID Tailoring & The High Cost of "Data Bloat"

Uncurated DIDs were written to cover everything from nuclear submarines to microchips. Invoking an un-tailored DID forces the vendor to write—and bill you for—dozens of irrelevant subsections.

### Smart Cost-Saving Data Strategies

- **Tailor Downward in Block 16:** Explicitly strike out inapplicable DID paragraphs and accept **Contractor Native Format** whenever commercial CAD/PLM exports, Jira dashboards, or existing ISO 9001 manuals satisfy the technical intent.

- **Use the Data Accession List (DAL) Instead of Over-Ordering:** Rather than paying formal CDRL publication fees for hundreds of internal trade studies, thermal simulations, and lab notebooks, require a single **Data Accession List (DI-MGMT-81453B)**. The DAL is a quarterly index of all internal engineering artifacts generated by the vendor during the contract—allowing the Buyer to cherry-pick and request only the specific items it actually needs.

- **Leverage Deferred Ordering (DFARS 252.227-7027 / Commercial Call-Option):** Preserves the Buyer's right up to 3 years after contract closeout to order technical data or software generated during performance, paying only the direct reproduction/delivery cost rather than upfront speculative authoring fees.

## 4. The Critical Distinction: Data Delivery vs. Data Rights (IP)

**Memorize This Rule:**

- **CDRLs / SDRLs** govern physical or digital **DELIVERY** (getting the file onto your server).

- **IP Clauses / GRID** govern legal **LICENSE RIGHTS** (what you are legally allowed to *do* with that file once you open it).

You can require delivery of a 3D CAD assembly via CDRL A027, yet if that component carries **Limited Rights** (Gov) or **Vendor Background IP Restrictions** (Commercial), handing that CAD file to a machine shop to build competitive spare parts violates federal law / contract IP covenants!

## 5. Navigating the IP & Data Rights Spectrum

Both Government (DFARS 252.227-7013 for Technical Data / -7014 for Computer Software) and Commercial MSAs determine license rights primarily by **who funded the development** down at the **lowest practicable segregable component, subassembly, or software module level**.

### Dual-Sector IP License Tiers Compared

| Funding / Origin Scenario | Government License Tier (DFARS) | Commercial Equivalent (B2B MSA) | Can Buyer Share With 3rd-Party Competitors for Re-Procurement / Sustainment? |
| --- | --- | --- | --- |
| 100% Buyer-Funded (Developed exclusively under this contract) + Form-Fit-Function / Interface / O&M Data | Unlimited Rights | Buyer-Owned Foreground IP(or Perpetual, Royalty-Free Exclusive/Unrestricted License) | YES — Unrestricted use, modification, reproduction, and competitive 3rd-party release. |
| Mixed Funding (Co-funded by Buyer & Vendor IR&D / Joint Venture) | Government Purpose Rights (GPR)(typically converts to Unlimited Rights after 5 years) | Broad Enterprise / Dual-Source License(with field-of-use guardrails) | YES (for Buyer Purposes) — Can share with competing contractors strictly to build/maintain for the Buyer (under non-disclosure), never for commercial resale. |
| 100% Privately Funded Hardware/Process (Pre-existing Vendor IP) | Limited Rights | Vendor Background IP(Restricted Internal Use License) | NO — Cannot release outside the Buyer or use for competitive manufacturing without written Vendor permission (except emergency repair). |
| 100% Privately Funded Non-Commercial Software | Restricted Rights | Proprietary Object/Source License(Strict seat/host limits) | NO — Strict execution/backup limits; third-party support contractors require strict non-disclosure authorization. |
| Specially Negotiated | Specifically Negotiated License Rights (SNLR) | Custom Negotiated IP Schedule / Source Escrow | Tailored — Customized rights (e.g., depot repair access or bankruptcy escrow triggers) priced explicitly at award. |

## 6. Modular Open Systems Approach (MOSA) & Preventing "IP Ambush"

How do smart Program Managers respect a vendor's legitimate private R&D investments (*Vendor Background IP*) without getting locked into overpriced sole-source sustainment forever?

### Strategy 1: Segregate at the Module Boundary (MOSA)

Never evaluate IP rights at the whole-box level! Use **Open Interface Control Documents (ICDs)**.

- **Example:** A vendor invented a proprietary internal thermal battery cell chemistry on their own dime (100% private funding → *Limited Rights / Background IP*). However, the **outer mechanical housing, mounting pins, electrical connector pinout, thermal envelope, and power output curve** are **Form-Fit-Function & Interface Data** (*Unlimited Rights* by statute even if privately funded!).

- By requiring delivery of an Unlimited-Rights **Interface Control Document (ICD)**, the Buyer protects the vendor's secret cell chemistry while retaining 100% freedom to qualify a second vendor's drop-in battery module later.

### Strategy 2: Require Upfront Assertions (GRID / IP Matrix) Before Contract Award

Leverage drops to zero the second a sole-source or development contract is signed. Always require offerors to submit a signed **Government Rights in Data (GRID) / Pre-Award IP Assertions Matrix** with their proposal:

| Subsystem / Software Module | Development Funding Source | Asserted License Category | Impact on Competitive Sustainment / Re-Procurement | Mitigation (Open ICD / Escrow / Priced Buyout Option) |
| --- | --- | --- | --- | --- |
| Outer Enclosure & Mounting Interface | 100%Buyer Funded | Unlimited Rights / Foreground IP | None — Fully Re-Procurable | Full 3D CAD & tolerances in TDP (DLV-01) |
| Embedded Diagnostic API & Telemetry Schema | 100%Buyer Funded | Unlimited Rights / OpenAPI | None — Open Integration | Published in Buyer Git Repo |
| Core Proprietary Cell Chemistry / Algorithm | 100%Private IR&D | Limited Rights / Background IP | Internal cell is sole-source | Bounded behind Unlimited-Rights Form-Fit-Function ICD (DLV-02) |

## 7. Top 5 Data & IP Red-Team Audit Checks

Before releasing any RFP, SOW, or PWS on your program, run this five-point Data Manager audit:

- **Zero Orphan or Ghost Deliverables:** Every CDRL/SDRL item in Appendix B appears at least once in Section 3 of the SOW/PWS (*no orphans*), and every deliverable mentioned in Section 3 has a matching row in Appendix B (*no ghosts*).

- **Title & Sub-Number Consistency:** Verify CDRL A059.101 doesn't say *"Risk Analysis Report"* in SOW Section 3.1 and *"Long-Lead Parts List"* in Appendix B (a classic copy-paste casualty!).

- **Balanced Approval Codes ("A" vs. "I"):** Reserve formal Approval ("A") strictly for baseline-defining engineering, test, and safety gates, and define an explicit Buyer review turnaround clock (e.g., 10–15 business days).

- **Native Digital Formats Over Static PDFs:** Never accept flattened PDF printouts of an IMS schedule, CAD model, or architecture model! Mandate native editable/machine-readable files (MS Project / Primavera .xer, ISO 10303 STEP + Native CAD, SysML / ReqIF, Markdown / Git) alongside review PDFs.

- **Signed Pre-Award IP / GRID Schedule:** Confirm that any Background IP or Limited/Restricted Rights claims are bounded down to the lowest subassembly level and isolated behind Unlimited-Rights Form-Fit-Function Interface Control Documents.

---
title: "Canonical Section Architecture (Fixed 3.1–3.10 Spine)"
description: "Why every SOW and PWS template on WorkStatement.com uses the exact same unchanging 1.0–5.0 and 3.1–3.10 numbering skeleton—and how protest-proof [RESERVED] sections work."
eyebrow: "Standard Architecture"
order: 1
prevTitle: "All Guides & Playbooks"
prevHref: "/guides"
nextTitle: "SOO vs. SOW vs. PWS"
nextHref: "/guides/soo-vs-sow-vs-pws"
readTime: "6 min read"
---

## Why a Fixed, Ubiquitous Skeleton?

In most acquisition offices, every work statement invents its own numbering from scratch. In one RFP, Program Management is Section `3.4` and Data Rights is `4.2`; in the next, Program Management is `3.7`, Security is buried inside `3.1`, and GFP is missing entirely. Program Managers, Engineers, and Contracting Officers burn hours hunting for basic clauses—and critical requirements silently fall through the cracks.

**WorkStatement.com solves this with one unchanging Canonical Section Architecture across all 28 lifecycle archetypes (41 full templates):**

- **Section `3.5` is ALWAYS Program Management, Governance, Schedule & Cost Controls.**
- **Section `3.7` is ALWAYS Security, Cybersecurity, OPSEC, `DD 254` & C-SCRM.**
- **Section `3.9` is ALWAYS Government-Furnished Property, Information, Equipment & Buyer Obligations.**
- **Non-applicable sections are never deleted or renumbered**—they remain in place with an explicit, protest-proof `[RESERVED]` designation.

When you download any Word (`.docx`) template from WorkStatement.com, every core CDRL and requirement is already integrated into its exact canonical section—ready to tailor and release.

---

## 1. Canonical Top-Level Structure (All SOWs & PWSs)

| Section | Canonical Title | SOW vs. PWS Behavior |
| :--- | :--- | :--- |
| **`1.0`** | **Background, Scope & Acquisition Structure** | `1.1` Background (non-binding context), `1.2` Scope & Boundaries, `1.3` Phased Approval Gates (or Optional CLINs / Capacity Boundary) |
| **`2.0`** | **Applicable Documents & Tailored Baselines** | `2.1` Governing Specs/ICDs (Sec. J), `2.2` Tailored Mandatory Standards (invoked *only* via §3.0), `2.3` Non-Binding Engineering Guidebooks & Precedence |
| **`3.0`** | **Requirements (`3.1`–`3.10` Fixed Spine)** | **SOW:** *"Task Requirements"* (`The Contractor shall...`) · **PWS:** *"Performance Requirements"* (`Required Result` + `Performance Standards`) |
| **`4.0`** | **Performance Requirements Summary (`PRS`)** | **PWS:** Full PRS / SLA Matrix · **SOW:** `[RESERVED — Not Applicable to Prescriptive SOW; Acceptance Governed by Section E & Appendix B]` |
| **`5.0`** | **Acronyms, Abbreviations & Definitions** | Always Section `5.0` |
| **`Appendix A`** | **Aligned Product-Oriented WBS (`MIL-STD-881F`)** | Extract to Section J Attachment in formal UCF solicitations |
| **`Appendix B`** | **Master Data Requirements List (`CDRL / SDRL`)** | Formalized on DD Form 1423 in Exhibit A in formal UCF solicitations |

> **Why QASP Is NOT Section 6.0:** Under `FAR 37.604`, the **Quality Assurance Surveillance Plan (QASP)** is a unilateral Government surveillance document (Section E / Section J companion). Embedding the QASP inside Section C bilaterally freezes Government inspection methods.
>
> **How SOOs Connect to This Spine:** Statements of Objectives (SOOs) remain lean 2–4 page Section J solicitation documents (`1.0 Purpose & Vision`, `2.0 Scope`, `3.0 Core Objectives`, `4.0 Constraints & Proposal Instructions`). In Section 4.0, instruct offerors to submit their proposed SOW/PWS structured to this exact **`1.0–5.0` / `3.1–3.10` Canonical Skeleton** for instant apples-to-apples evaluation.

---

## 2. The Fixed `3.1`–`3.10` Section Spine (Never Renumbered)

| Fixed Slot | Canonical Section Title | What Always Lives Here |
| :--- | :--- | :--- |
| **`3.1`** | **Core Mission / Technical Execution & Primary Delivery** | Domain work packages (`3.1.1–3.1.n`) mapped to `MIL-STD-881F` WBS `1.1` (Design/Proto/Qual, Agile Sprints/MVCR, AI Data/Models, MRO Induction, Service Desk/NOC, 3PL, SETA, IV&V, Training, A-E/DB Phases). |
| **`3.2`** | **Systems Engineering, Architecture (`MOSA`), Digital Engineering (`ASoT`) & Configuration Management** | SEMP/SDP, `10 U.S.C. § 4401` MOSA/OSMP/ICDs, `DoDI 5000.97` DEMP/ASoT/Models, Technical Reviews (`TRPP` + 3-tier **RFA / DRB** Closure Protocol), `EIA-649C` CM (`ECP/RFV/FCA/PCA`), ITIL CMDB/CAB, and Contractor QCP. |
| **`3.3`** | **Test, Verification, Validation & Producibility / Quality Assurance** | `DoW Manual 5000.103` DT&E, M&S VV&A (`DoDI 5000.61`), `AS9102C` FAI/FAT Hold Gate, `MIL-STD-1916` LAT, Automated Test Pyramid/SW ITT, AI ODD/Calibration/HMT, MRA/MRL 7–9, `AS9103B` SPC/Gage R&R, FRACAS/RCCA, Commissioning/TAB, Witnessing & Raw Telemetry. |
| **`3.4`** | **System Safety, Environmental, Occupational Health & Human Systems Integration (`ESOH / HSI`)** | `MIL-STD-882E` SSHAR/SAR, AI STPA/Runtime Assurance + optional `DoDD 3000.09` toggle, `OSHA`/`SSHASP`, `NEPA`/Hazmat/49 CFR, ≤8h Mishap Notice, `Section 508 / WCAG 2.1 AA`, and Privacy/PII. |
| **`3.5`** | **Program Management, Governance, Meetings, Schedule & Cost Controls** | Kickoff, PMRs, TIMs, separated **Agendas (`DI-ADMN-81249C`) / Slides (`DI-ADMN-81373`) / Minutes (`DI-ADMN-81250C`)**, CWBS (`DI-MGMT-81334D`), IMP/Tailored IPMDAR IMS (`DI-MGMT-81861D`), CFSR/LOB/DORA/SRDR, RIO Risk Register, and **Bilateral Buyer Review Turnaround Clock**. |
| **`3.6`** | **Data Management, Repository Access (`DAL`) & Intellectual Property / Data Rights (`GRID`)** | Repository-as-Delivery, native editable formats (`STEP AP242`, Git, Revit, `safetensors`), DAL (`DI-MGMT-81453C`), Deferred Ordering (`DFARS 252.227-7027`), Pre-Award `GRID` (`DFARS 252.227-7017`), Unlimited-Rights MOSA ICDs, OSS License Gate, `FAR 52.227-17` Special Works, and AI Zero-External-Training. |
| **`3.7`** | **Security, Cybersecurity, OPSEC, `DD 254` & Supply Chain Risk Management (`C-SCRM`)** | Clearances / `DD 254` (Sec. J), CAC/Site Badging, OPSEC, CUI (`NIST 800-171` / `DFARS 252.204-7012` 72h reporting), RMF/cATO (`OSCAL`), **FRCS Cyber** (`UFC 4-010-06` in Facilities), Cyber DT&E / `MITRE ATLAS` / CVI-CVPA, SBOM/AIBOM (`DI-SCRE-82505`), Counterfeit (`AS5553E`/`AS6174A`/GIDEP), and FOCI/Sec 889. |
| **`3.8`** | **Integrated Product Support (`IPS`), Sustainment, Training & Transition (`Phase-In / Phase-Out`)** | `3.8.1` Phase-In/Mobilization, `3.8.2` Sustainment/Spares/DMSMS/PHS&T/IUID/`ST/STE`, `3.8.3` Training/T3/O&M Manuals, `3.8.4` Phase-Out Continuity & Quarterly Clean-Room Rebuilds (`DI-IPSC-81429A`). |
| **`3.9`** | **Government-Furnished Property, Information, Equipment & Buyer Obligations (`GFP / GFI / GFE`)** | Cross-ref Section J GFP Attachment (`FAR 52.245-1`), receipt inspection, custody/CAP, GFI specs/T.O.s/drawings, accredited cloud/Git/ITSM/LMS enclaves, **User Agreement** PO/SME availability, and site right-of-entry. |
| **`3.10`** | **Place & Hours of Performance, Travel, Non-Personal Services, `OCI` & Key Personnel** | Contractor vs. Gov site, core hours/holidays, pre-travel COR concurrence (`FAR 31.205-46`/JTR), Contractor ID (`DFARS 211.106`), Non-Personal Services & **CO vs. COR authority line**, OCI Mitigation & NDAs (`FAR 9.5`), and Key Personnel / DCWF vacancy backfill SLAs. |

---

## 3. Three Protest-Proof `[RESERVED]` Patterns

Never leave a naked `"N/A"` or `"TBD"` in a solicitation, and never delete a section number. Use one of these three exact patterns (with zero `shall` verbs or `DLV-XX` pointers inside a reserved block):

1. **Pattern A — Non-Applicable Section:**
   > **`3.X [Standard Title] — [RESERVED — Not Applicable to This Contract]`**  
   > *This section number is intentionally reserved to preserve standard document numbering. No requirements apply under this section for this contract; any incidental cross-reference in cited guidance documents is void.*
2. **Pattern B — Consolidated Into Core Scope (`3.1`):** *(Use when a specialty contract's core mission IS that domain—e.g., `3.3` in IV&V Testing or `3.7` in Cyber Ops—so you never accidentally negate your own core scope.)*
   > **`3.X [Standard Title] — [RESERVED — Governed Under Section 3.1]`**  
   > *This section number is intentionally reserved to preserve standard document numbering. All [testing / cybersecurity / training] requirements for this contract are consolidated and governed exclusively under Section 3.1.*
3. **Pattern C — Unexercised Optional Module (`3.8.x`):**
   > **`3.8.X [Module Title] — [RESERVED — Excluded from Base Contract]`**  
   > *This module is excluded from contract scope and pricing unless and until added via priced Option CLIN exercise or bilateral contract modification by the Contracting Officer.*

---

## 4. What Does NOT Belong in Section C (UCF Stowaway Blacklist)

Keep these out of your SOW or PWS to avoid Order-of-Precedence (`FAR 52.215-8`) collisions and constructive change claims:

| Stowaway Content | True UCF Home | Why It Breaks Section C |
| :--- | :--- | :--- |
| CLIN pricing, labor rates, fee caps, Travel NTE `$` | **Section B** | Conflicts with priced CLIN schedule and creates ceiling ambiguities. |
| Unilateral Government QASP, warranties, DD 250 rules | **Section E / J** | Embedding QASP in Section C bilaterally freezes Government surveillance methods. |
| Hardcoded calendar dates (`1 Oct 2026`), F.O.B., DODAACs | **Section F** | Award delays instantly make hardcoded Section C dates impossible on Day 1. Use relative durations (`Award + 30 days`). |
| Named COR emails/phones, invoicing/WAWF routing, ACRNs | **Section G** | Personnel rotate; hardcoded `.mil` emails create OPSEC leaks and require admin mods. Reference roles (`the COR`), never names. |
| OCI bidding bans, SNLR IP deals, Option exercise clauses | **Section H** | Legal exclusions and option mechanics require H clauses; Section C only tasks execution of plans/mitigations. |
| Paraphrased FAR/DFARS clauses (`52.245-1`, `252.227-7013`) | **Section I** | Paraphrasing creates legal deviations; Section I outranks Section C anyway. Invoke by reference only. |
| Proposal instructions (`"Offerors shall..."`), scoring criteria | **Sections L & M** | L & M drop out at award; leaving `"The Offeror shall"` in Section C binds nobody post-award. |

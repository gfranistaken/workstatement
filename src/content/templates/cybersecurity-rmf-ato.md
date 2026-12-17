---
title: "Cybersecurity Operations, RMF ATO & Compliance Engineering — Performance Work Statement (PWS)"
shortTitle: "2.4 Cybersecurity, RMF ATO & SOC (PWS)"
description: "Performance Work Statement for cybersecurity engineering, security accreditation (ATO), continuous monitoring, penetration testing, and 24/7 threat detection and response."
archetypeCode: "2.4"
category: "Software, Digital, Data & AI Engineering"
format: "PWS"
groupSlug: "cybersecurity-rmf-ato"
contractTypes: "FFP Monthly Recurring + Milestone ATO CLIN"
typicalLength: "8–12 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 7
---

<!-- ws-meta-start -->
> **When to Use This Template:** Use this template for standing up security operations, achieving or maintaining system accreditation, and enforcing vulnerability patching timelines. Keep the buyer’s surveillance plan (QASP) as a separate document.
<!-- ws-meta-end -->

## PERFORMANCE WORK STATEMENT (PWS)

### Cybersecurity Engineering, RMF Authority to Operate (ATO) & Managed Detection/Response

- **Solicitation / Contract Number:** [Contract-XXXX-XXXX]
- **Date:** [Date]
- **Prepared By:** [Sponsoring Organization / Buyer Program Office]

### 1.0 Background, Scope & Acquisition Structure

#### 1.1 Background & Mission Context *(Non-Binding)*

**[Sponsoring Organization]** requires outcome-driven cybersecurity engineering, Risk Management Framework (RMF) authorization, continuous vulnerability management, penetration testing, and 24/7 Managed Detection and Response (MDR/SOC) for **[Enclave / Application Portfolio]**.

#### 1.2 Outcome Scope & AO Authority Boundary

The Contractor owns internal security engineering and SOC execution against Section 4.0 PRS metrics. *(The Government Authorizing Official [AO] owns final ATO decision timelines; Contractor accountability is strictly bounded to package completeness, zero overdue Contractor-owned POA&Ms, and remediation speed.)*

#### 1.3 Contract Structure

Structured as an initial RMF Authorization Milestone paired with recurring monthly Continuous Monitoring / MDR / SOC Base and Option Periods.

### 2.0 Applicable Documents & Tailored Compliance Baselines

Documents listed in Section 2.0 are mandatory **ONLY** to the exact section, method, or tailoring explicitly invoked in Section 3.0. All other portions of referenced MIL-STDs, handbooks, and industry standards are provided for engineering guidance only and shall not be construed as binding contractual requirements. Order of precedence follows `FAR 52.215-8`.

- **2.1 Governing Enclave Baselines (Sec. J):** Enclave Boundary Diagram (`[NET-ID]`), Designated CSSP Service Level Agreement.
- **2.2 Mandatory Tailored Standards:** `DoDI 8510.01` (RMF/cATO), `DoDI 8531.01` & `CISA KEV` (Timed Vulnerability Remediation), `NIST SP 800-53 Rev 5` / `NIST SP 800-171` / `CMMC 2.0`, `NIST SP 800-161r1` (C-SCRM), `DoDD 8140` / DCWF, `DFARS 252.204-7012` (72h Reporting), and `MIL-STD-881F` (App J).
- **2.3 Non-Binding Reference:** *DoD Cyber DT&E Guidebook V3 (June 2025)*.

### 3.0 Performance Requirements

#### 3.1 Core Mission / Technical Execution & Primary Delivery (WBS 1.1)

- **3.1.1 RMF / ATO Authorization Package (`DI-MGMT-82001A`, DLV-01):** Maintain a complete, audit-ready Authorization Package (SSP, Control Traceability Matrix, ConMon Plan, POA&M) in native **OSCAL / eMASS** format achieving 100% control evidence completeness prior to Independent Assessment and zero overdue Contractor-owned Critical/High POA&Ms.
- **3.1.2 Continuous Vulnerability & SBOM Compliance (`DI-MGMT-81991` / `DI-SCRE-82505`, DLV-02):** Operate automated authenticated scanning across ≥99% of active CMDB assets, remediating **100% of CISA KEV ≤7 calendar days**, **non-KEV Critical ≤15 calendar days**, and **≥95% of High CVEs ≤30 calendar days**.
- **3.1.3 24/7 Threat Monitoring, MDR & Incident Response (DLV-04):** Provide 24×7×365 SIEM/EDR detection, alert triage, containment, and formal Incident Post-Mortem Reports within 72 hours of P1/P2 events, achieving **P1 MTTA ≤15 minutes**, **MTTC ≤60 minutes**, and **0 false-negative escapes** on confirmed P1 intrusions.

#### 3.2 Systems Engineering, Architecture (MOSA), Digital Engineering (ASoT) & Configuration Management (WBS 1.4)

- **Enclave Baseline & Drift Control (`NIST CM-2 / CM-3`):** Maintain Zero Trust segmentation documentation (`DI-MGMT-82002B`) and monitor configuration drift across enclave baselines; route all security-impacting changes through the Buyer CCB prior to deployment.

#### 3.3 Test, Verification, Validation & Producibility / Quality Assurance (WBS 1.5)

- **Semi-Annual Penetration Testing & Purple-Team Validation (`DI-NDTI-80809B`, DLV-03):** Execute semi-annual adversarial penetration tests simulating realistic threat TTPs against external, internal, and API attack surfaces (`DI-IPSC-82250A`), verifying **100% of exploitable Critical/High findings closed via retest within 15 business days** of remediation.

#### 3.4 System Safety, Environmental, Occupational Health & Human Systems Integration

**[RESERVED — Not Applicable to This Contract]**

*This section number is intentionally reserved to preserve standard document numbering. No physical hardware safety or environmental compliance requirements apply to this cybersecurity operations contract (operational safety coordination during active incident containment is governed under Section 3.1.3).*

#### 3.5 Program Management, Governance, Meetings, Schedule & Cost Controls (WBS 1.7)

- **Monthly Risk & SLA Reviews:** Deliver monthly Vulnerability/SOC SLA Scorecards (DLV-02, `DI-MGMT-81991`) and brief quarterly executive risk posture with Agendas (`DI-ADMN-81249C`) and Minutes (`DI-ADMN-81250C`).
- **Bilateral Buyer Review Turnaround Clock:** Buyer will issue consolidated written approval or defect comments within **5 business days** (Incident Post-Mortems) or **10 business days** (OSCAL RMF Package, Pen-Test Reports).

#### 3.6 Data Management, Repository Access (DAL) & Intellectual Property / Data Rights (GRID) (WBS 1.6)

- **SIEM Rules, Playbooks & DAL:** All SIEM correlation rules, SOAR playbooks, OSCAL packages, and scan telemetry created under this contract are delivered into Buyer repositories with Unlimited Rights (`DFARS 252.227-7014`), indexed via monthly **DAL (DLV-05B, `DI-MGMT-81453C`)**.

#### 3.7 Security, Cybersecurity, OPSEC, DD 254 & Supply Chain Risk Management (WBS 1.4)

- **Contractor Clearances, C-SCRM & DD 254:** *(Mission SOC/RMF operations are governed in §3.1).* Contractor personnel shall hold required clearances per the **Section J DD Form 254**, maintain `NIST SP 800-171` / `DFARS 252.204-7012` compliance on Contractor support networks, and enforce `NIST SP 800-161r1` **C-SCRM (DLV-05A, `DI-MGMT-82256A`)** & FOCI/Section 889 vetting across all security tooling and SBOMs (`DI-SCRE-82505`).

#### 3.8 Integrated Product Support (IPS), Sustainment, Training & Transition (WBS 1.6)

- **3.8.1 Phase-In (30 Days):** Complete SIEM/EDR onboarding, credentialing, and CSSP escalation drills within 30 calendar days.
- **3.8.2 Sustainment / Spares — [RESERVED — Not Applicable to Cyber Operations].**
- **3.8.3 Knowledge Transfer & Phase-Out (`DI-IPSC-81429A`):** Maintain living SOC runbooks and execute a 30-day shadowed Phase-Out transferring all SIEM rules, active POA&Ms, and incident histories cleanly to the successor team.

#### 3.9 Government-Furnished Property, Information, Equipment & Buyer Obligations (Non-CWBS)

- **Buyer Commitments:** The Buyer will provide enclave admin/sensor access, eMASS/GRC accounts, timely AO/SCA coordination, and the 5/10-business-day review clocks in §3.5. Any Section J GFE workstations/tokens follow `FAR 52.245-1`.

#### 3.10 Place & Hours of Performance, Travel, Non-Personal Services, OCI & Key Personnel

- **24/7 Operations, DCWF Qualifications & Authority:** Maintain 24×7×365 SOC shift coverage with `DoDD 8140` / DCWF-certified analysts (`511`, `531`, `541`, `612`), ≤10-business-day Key Personnel backfill, Contractor identification (`DFARS 211.106`), Non-Personal Services, and CO-only modification authority.

### 4.0 Performance Requirements Summary (PRS / SLA Matrix)

*(Government surveillance procedures reside in the companion standalone QASP in Section E / Section J).*

| Ref | Required Outcome | Acceptable Quality Level (AQL) | Surveillance Method | Remedy / Credit |
| --- | --- | --- | --- | --- |
| **PO-1 (3.1.2)** | CISA KEV / Critical Remediation | 100% ≤7d (KEV) / ≤15d (Crit); ≥95% High ≤30d | Automated Scanner Audit | 5% monthly fee credit per Sec. B/G |
| **PO-2 (3.1.3)** | P1 Threat Detection & Containment | MTTA ≤15 min; MTTC ≤60 min (≥98%); 0 P1 escapes | SIEM Timestamp Audit | 5% credit per P1 miss |
| **PO-3 (3.1.2)** | Asset Scan Coverage | ≥99% of active CMDB assets scanned weekly | Cloud/EDR Inventory Diff | 2% monthly fee credit |
| **PO-4 (3.1.1)** | ATO Package & POA&M Hygiene | 100% audit-ready OSCAL; 0 overdue Contractor High POA&Ms | Quarterly GRC Audit | Hold milestone / CPARS impact |
| **PO-5 (3.3)** | Pen-Test Retest Verification | 100% Critical/High findings retested closed ≤15 bus. days | Pen-Test Report Audit | Re-test at Contractor cost |

### 5.0 Acronyms, Abbreviations & Definitions

`AO` (Authorizing Official) · `ATO` (Authority to Operate) · `CMDB` (Configuration Management Database) · `C-SCRM` (Cybersecurity Supply Chain Risk Management) · `CSSP` (Cybersecurity Service Provider) · `DCWF` (DoD Cyber Workforce Framework) · `EDR` (Endpoint Detection & Response) · `eMASS` (Enterprise Mission Assurance Support Service) · `KEV` (Known Exploited Vulnerability) · `MDR` (Managed Detection & Response) · `MTTA/MTTC` (Mean Time to Acknowledge / Contain) · `OSCAL` (Open Security Controls Assessment Language) · `POA&M` (Plan of Action & Milestones) · `RMF` (Risk Management Framework) · `SIEM/SOAR` (Security Information & Event Mgmt / Orchestration) · `SSP` (System Security Plan).

### Appendix A: Aligned Product-Oriented Work Breakdown Structure (`MIL-STD-881F` App J)

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | RMF / ATO, Continuous Vulnerability & 24/7 MDR/SOC Operations | 3.1 | DLV-01, DLV-02, DLV-04 |
| 1.4 | 2 | Security Architecture, CM Drift Control & Contractor C-SCRM | 3.2, 3.7 | DLV-01, DLV-05A |
| 1.5 | 2 | Adversarial Penetration Testing & Purple-Team Validation | 3.3 | DLV-03 |
| 1.6 | 2 | Data, SIEM/SOAR Playbooks, DAL & Phase-In/Out Transition | 3.6, 3.8 | DLV-05B / Runbooks |
| 1.7 | 2 | Program Management, SLA Governance & DCWF Staffing | 3.5, 3.10 | DLV-02 / Minutes |

### Appendix B: Master Data Requirements List (CDRL / SDRL Matrix)

| ID | Deliverable Title | Verified Active DID | WBS | PWS Ref | Format | Cadence | Appr. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| DLV-01 | Living SSP, OSCAL Evidence & POA&M | DI-MGMT-82001A | 1.1 | 3.1.1 | OSCAL / eMASS Repo | Baseline + Monthly | A (10d) |
| DLV-02 | Vulnerability, KEV, SBOM & SOC SLA Scorecard | DI-MGMT-81991 / DI-SCRE-82505 | 1.1 | 3.1.2, 3.5 | Dashboard + CSV/JSON | Monthly (3rd Bus. Day) | I |
| DLV-03 | Penetration Test & Retest Verification Report | DI-NDTI-80809B / DI-IPSC-82250A | 1.5 | 3.3 | Report + PoC Evidence | Semi-Annual | A (10d) |
| DLV-04 | Security Incident & Root-Cause Post-Mortem | DI-MGMT-82002B | 1.1 | 3.1.3 | Structured IR Report | Within 72h of P1/P2 | A (5d) |
| DLV-05A | Cybersecurity Supply Chain Risk Management (C-SCRM) Plan | DI-MGMT-82256A | 1.4 | 3.7 | Plan + Vetting Log | Award +30d / Annual | A (10d) |
| DLV-05B | Data Accession List (SIEM Rules, SOAR Playbooks & Runbooks) | DI-MGMT-81453C | 1.6 | 3.6 | Repo Manifest | Monthly | I |

---
title: "IT Managed Services, NOC/SOC & Help Desk Operations — Performance Work Statement (PWS)"
shortTitle: "3.2 IT Managed Services & NOC/SOC"
description: "Enterprise MSP / IT O&M PWS with 30/60/90-day transition-in, Tier 1–3 Service Desk, NOC/SOC incident response, Priority P1–P4 response matrix, and SLA Fee-at-Risk service credit schedule."
archetypeCode: "3.2"
category: "Sustainment, Operations & Managed Services"
format: "PWS"
groupSlug: "it-managed-services"
contractTypes: "FFP Monthly Recurring + Surge CLIN, MSA Exhibit"
typicalLength: "10–14 pages"
hasWbs: true
hasDeliverables: true
hasPrs: true
order: 10
---

- **Government Context:** Enterprise IT Operations & Maintenance (IT O&M), Consolidated Service Desk & Cybersecurity Operations Center (CSOC) PWS

- **Commercial Context:** Managed Service Provider (MSP) Master Agreement, Managed Security Service Provider (MSSP) SLA, Outsourced Global IT Service Desk

- **Practitioner Callout for workstatement.com — Eliminating the "Ticket-Churn" Perverse Incentive:**

- Poorly written IT Help Desk contracts price support **per ticket closed** or measure raw ticket volume. That rewards the vendor for applying temporary band-aids that generate repeat tickets rather than fixing underlying root causes!

- **How this Template Solves It:** This ITIL v4-aligned **Managed Services PWS** pairs **First-Contact Resolution (**FCR ≥75%**)** and strict **Severity-1 to Severity-4 Response/Resolution SLAs** with mandatory **Problem Management**—requiring permanent root-cause elimination that *reduces* recurring ticket volume per user over time, backed by a **Monthly At-Risk Service Credit Pool**.

## Full-Text IT Managed Services & Service Desk Performance Work Statement (PWS)

### 1.0 Background and Scope

[Sponsoring Organization] requires turnkey, ITIL-aligned Managed IT Services supporting approximately [X,XXX] end users, [X,XXX] endpoints, and [XX] cloud/on-premise enclaves across [Geographic Locations / Time Zones]. Scope includes Phase-In/Phase-Out transition, 24×7×365 Tier 1–3 Enterprise Service Desk, End-User Compute (EUC) lifecycle management, Network & Cloud Infrastructure Operations (NOC), Patch & Vulnerability Management, and 24×7 Security Operations Center (SOC) monitoring and incident response.

### 2.0 Applicable IT Service & Security Standards

- **Service Management:** ISO/IEC 20000-1 (IT Service Management), ITIL v4 Practices (Incident, Problem, Change, Asset, and Configuration Management).

- **Cybersecurity & Endpoint Baselines:** [NIST SP 800-53 / CIS Critical Security Controls v8 / DISA STIGs / CMMC Level 2 / ISO 27001].

- **ITSM Platform Ownership:** All tickets, Knowledge Base (KB) articles, Configuration Management Database (CMDB) records, and monitoring logs shall reside in the Buyer-owned ITSM instance ([ServiceNow / Jira Service Management / BMC Helix]).

### 3.0 Performance Requirements

#### 3.1 Phase-In Transition & Operational Cutover (WBS 1.1)

- **Required Result:** Assume full operational responsibility from the incumbent/in-house team within [30–60] calendar days of contract award with **zero (**0**) unplanned service outages** (DLV-IT-01).

- **Performance Standards:**

- Complete job shadowing, telephony/ITSM queue integration, credential provisioning, CMDB baseline audit, and runbook validation at least 5 business days prior to Cutover Readiness Review.

#### 3.2 Enterprise Service Desk (Tiers 1–3) & End-User Compute (WBS 1.2)

- **Required Result:** Provide responsive, multi-channel (phone, portal, chat, walk-up) technical support, automated endpoint provisioning ([Intune / Jamf / SCCM]), and user onboarding/offboarding (DLV-IT-02).

- **Performance Standards:**

- **Call/Chat Responsiveness:** Maintain Average Speed of Answer (ASA) ≤60 seconds and Call Abandonment Rate ≤5%.

- **First-Contact Resolution (**FCR**):** Resolve ≥75% of eligible Tier 1 incidents during initial contact without escalation, and maintain Ticket Reopen Rate ≤3%.

- **Onboarding / Offboarding Timeliness:** Provision 100% of standard new-hire accounts/laptops prior to Day-1 start (when requested ≥3 business days ahead), and revoke 100% of terminated user access within ≤15 minutes of urgent HR/Security notice (≤4 hours routine).

- **Customer Satisfaction (**CSAT**):** Maintain rolling monthly transactional CSAT ≥4.5/5.0 (≥90% positive).

#### 3.3 Cloud / Network Operations (NOC), Availability & Patch Management (WBS 1.3)

- **Required Result:** Maintain high availability, backup recoverability, CMDB accuracy, and continuous vulnerability patching across core network, server, and cloud infrastructure (DLV-IT-03).

- **Performance Standards:**

- **Core Infrastructure Uptime:** Maintain ≥99.9% monthly unplanned availability across mission-critical production networks, identity services, and cloud workloads (excluding approved maintenance windows).

- **Patch & Vulnerability SLA:** Remediate 100% of actively exploited Zero-Day / CISA KEV vulnerabilities within ≤48 hours, Critical vulnerabilities (CVSS ≥9.0) within ≤7 calendar days, and High vulnerabilities (CVSS 7.0–8.9) within ≤14 calendar days.

- **Backup & Disaster Recovery Verification:** Achieve ≥99% automated daily backup success and execute semi-annual live restoration/failover drills meeting RPO ≤[4] hours and RTO ≤[8] hours (DLV-IT-03).

#### 3.4 24×7×365 Security Operations (SOC) & Incident Response (WBS 1.4)

- **Required Result:** Continuously ingest SIEM/EDR telemetry, triage alerts, contain cyber threats, and report incidents in accordance with regulatory timelines (DLV-IT-04).

- **Performance Standards:**

- **Mean Time to Detect (**MTTD**) & Contain (**MTTC**):** Triage Critical SIEM/EDR alerts within ≤15 minutes of generation, isolate compromised endpoints within ≤30 minutes of confirmed malicious activity, and notify the Buyer CISO / ISSM within ≤1 hour (DLV-IT-04).

#### 3.5 Problem Management, Knowledge Base & Continuous Automation (WBS 1.5)

- **Required Result:** Eliminate repeat incidents through structured root-cause Problem Management, self-service automation, and living Knowledge Base curation (DLV-IT-05, DLV-IT-06).

- **Performance Standards:**

- Open a formal Problem Record with Root Cause Analysis (RCA) within ≤5 business days for every Priority-1/Priority-2 outage and for any incident category generating ≥10 repeat tickets per month (DLV-IT-05).

- Maintain 100% of operational runbooks and self-service KB articles inside the Buyer's ITSM portal, updating KBs monthly to drive year-over-year reduction in preventable Tier-1 ticket volume per user.

### 4.0 Priority Definitions, Deliverables & SLA Service-Credit Matrix

#### 4.1 Incident Priority Classification Matrix

| Priority Level | Operational Impact Definition | Initial Response SLA | Restoration / Resolution SLA |
| --- | --- | --- | --- |
| P1 — Critical | Enterprise/site-wide outage, critical production system down, or active security breach | ≤15 minutes(24×7) | ≤2 hours(95% target) |
| P2 — High | Major department/VIP impact or degraded core service with no practical workaround | ≤30 minutes(24×7) | ≤4 hours(95% target) |
| P3 — Medium | Single-user productivity blocked or non-critical system issue with workaround | ≤2 business hours | ≤1 business day(92% target) |
| P4 — Low / Request | Standard service request, how-to inquiry, or minor cosmetic issue | ≤4 business hours | ≤3 business days(95% target) |

#### 4.2 Aligned IT Managed Services WBS & Deliverables

| WBS Code | Level | WBS Element Title | PWS Ref | Linked Deliverables |
| --- | --- | --- | --- | --- |
| 1.1 | 2 | Phase-In Transition & Operational Cutover | 3.1 | DLV-IT-01 |
| 1.2 | 2 | Enterprise Service Desk (Tiers 1–3) & EUC | 3.2 | DLV-IT-02 |
| 1.3 | 2 | Cloud / Network Operations (NOC) & Patching | 3.3 | DLV-IT-03 |
| 1.4 | 2 | 24×7 Security Operations (SOC) & Incident Response | 3.4 | DLV-IT-04 |
| 1.5 | 2 | Problem Management, KB & Phase-Out Continuity | 3.5 | DLV-IT-05, DLV-IT-06 |

| ID | Deliverable Title | WBS | Cadence / Due | Approval |
| --- | --- | --- | --- | --- |
| DLV-IT-01 | Phase-In Cutover Plan & Phase-Out Continuity Package | 1.1 | Award +10d / Close -60d | A (10d) |
| DLV-IT-02 | Monthly SLA Performance, FCR, CSAT & Service-Credit Report | 1.2 | Monthly (5th Bus. Day) | I |
| DLV-IT-03 | Patch Compliance, CMDB Accuracy (≥98%) & DR Failover Report | 1.3 | Monthly / Semi-Annual | A (10d) |
| DLV-IT-04 | Security Incident Notification & Forensic Post-Mortem | 1.4 | ≤1 Hr Initial / ≤72 Hr Final | A (5d) |
| DLV-IT-05 | Major Incident Post-Incident Review (PIR) & RCA Log | 1.5 | ≤5 Bus. Days Post-P1/P2 | A (5d) |
| DLV-IT-06 | Living ITSM Knowledge Base (KB) & SOP Library | 1.5 | Continuous in Buyer ITSM | I |

#### 4.3 SLA Fee-at-Risk & Service Credit Schedule

- **At-Risk Pool:** 15% of the monthly Firm-Fixed-Price (FFP) invoice is designated as the **At-Risk SLA Pool**. Each missed KPI below deducts its assigned weight from the monthly invoice (without limiting Buyer remedies for chronic default):

| KPI | Target AQL | Measurement Source | Monthly Fee-at-Risk Weight |
| --- | --- | --- | --- |
| Core Production Availability | ≥99.9% uptime | Automated Synthetic/NOC Monitoring | 4%credit per 0.1% below target |
| P1 / P2 Restoration Timeliness | ≥95% within SLA (≤2h P1, ≤4h P2) | Buyer ITSM Timestamp Audit | 3%credit if<95% |
| Critical/KEV Patch & Offboarding SLA | 100%KEV ≤48h, Crit ≤7d, Urgent Offboard ≤15m | Vulnerability Scanner & IAM Logs | 3%credit for any unexcused breach |
| First-Contact Resolution (FCR) & Reopen Rate | FCR ≥75% AND Reopen ≤3% | Buyer ITSM Analytics | 2.5%credit if missed |
| Telephony ASA & End-UserCSAT | ASA ≤60sANDCSAT ≥4.5/5.0 | ACD / ITSM Survey Logs | 2.5%credit if missed |
export interface EngineeringReference {
  id: string;
  code: string;
  title: string;
  date: string;
  authority: 'Directive / Manual' | 'Engineering Guidebook' | 'Statute / FAR';
  category: 'Systems & Digital Eng' | 'T&E & M&S' | 'Software & Cyber' | 'AI & Autonomy' | 'Manufacturing' | 'Acquisition & Sustainment';
  summary: string;
  whatToPutInSow: string[];
  considerDids: string[];
  appliedTemplates: { label: string; href: string }[];
}

export const ENGINEERING_REFERENCES: EngineeringReference[] = [
  {
    id: 'dodi-5000-88',
    code: 'DoDI 5000.88',
    title: 'Engineering of Defense Systems',
    date: 'Nov 2020 (Active)',
    authority: 'Directive / Manual',
    category: 'Systems & Digital Eng',
    summary:
      'Foundational DoW/DoD systems engineering policy governing technical planning, Modular Open Systems Approach (10 U.S.C. § 4401), technical reviews, reliability/maintainability, and software sizing (SRDR).',
    whatToPutInSow: [
      'Mandate MOSA modular partitioning, Key Interface Profiles (KIPs), and Unlimited-Rights external ICDs upfront — never defer until PCA.',
      'Require tailored SEMP governance defining Technical Performance Measures (TPMs), CCB rules, and formal review entry/exit criteria.',
      'Invoke automated SRDR software sizing/effort reporting where ACAT/SWP thresholds apply.',
    ],
    considerDids: ['DI-SESS-81785B', 'DI-MGMT-82099A', 'DI-SESS-81248B', 'DI-MGMT-82035A'],
    appliedTemplates: [
      { label: 'Hardware Redesign (SOW/PWS)', href: '/templates/hardware-redesign?format=sow' },
      { label: 'System Integration & LRIP', href: '/templates/system-integration-lrip' },
      { label: 'Agile Software & DevSecOps', href: '/templates/agile-software-devsecops?format=pws' },
    ],
  },
  {
    id: 'dodi-5000-97',
    code: 'DoDI 5000.97',
    title: 'Digital Engineering',
    date: 'Dec 2023 (Active)',
    authority: 'Directive / Manual',
    category: 'Systems & Digital Eng',
    summary:
      'Establishes the Authoritative Source of Truth (ASoT), digital thread traceability, native model exchange (SysML / STEP AP242), and continuous Government read-only digital repository access.',
    whatToPutInSow: [
      'Define the ASoT repository, model exchange standards (STEP AP242, SysML/XMI, Git/CI-CD), and Government read-only enclave credentials in a tailored DEMP.',
      'Waive redundant static Word/PDF binders whenever live digital models or Git repositories serve as the authoritative deliverable.',
      'Use a living Data Accession List (DAL) to grant 5-business-day on-demand access to internal engineering artifacts.',
    ],
    considerDids: ['DI-SESS-82538', 'DI-SESS-82364', 'DI-SESS-81000F', 'DI-MGMT-81453C'],
    appliedTemplates: [
      { label: 'Hardware Redesign (SOW/PWS)', href: '/templates/hardware-redesign?format=sow' },
      { label: 'Agile Software & DevSecOps', href: '/templates/agile-software-devsecops?format=pws' },
      { label: 'Data, AI/ML & Autonomy', href: '/templates/ai-ml-engineering' },
    ],
  },
  {
    id: 'se-guidebook-2022',
    code: 'SE Guidebook',
    title: 'DoD Systems Engineering Guidebook',
    date: 'Feb 2022',
    authority: 'Engineering Guidebook',
    category: 'Systems & Digital Eng',
    summary:
      'Practitioner playbook for technical review entry/exit criteria (SRR, PDR, CDR, TRR, PRR, FCA, PCA), Request for Action (RFA) adjudication, ICWG governance, FRACAS, and baseline configuration control.',
    whatToPutInSow: [
      'Separate Technical Review Presentation Packages (TRPP, T-10d), Meeting Agendas (T-5d), and Meeting Minutes / RFA Closure Logs (T+5d).',
      'Codify a 3-tier RFA protocol (Critical 5d / Major 10d) where formal closure requires objective evidence + Government Review Chair concurrence.',
      'Enforce correct gate sequencing: FCA on EMD Qualification Units → PRR (MRL 8) as LRIP entry gate → FAI + PCA on LRIP production hardware.',
    ],
    considerDids: ['DI-SESS-82168', 'DI-ADMN-81249C', 'DI-ADMN-81250C', 'DI-SESS-81022E'],
    appliedTemplates: [
      { label: 'Hardware Redesign (SOW/PWS)', href: '/templates/hardware-redesign?format=sow' },
      { label: 'System Integration & LRIP', href: '/templates/system-integration-lrip' },
    ],
  },
  {
    id: 'meg-2-0',
    code: 'MEG 2.0',
    title: 'Mission Engineering Guide 2.0',
    date: 'Oct 2023',
    authority: 'Engineering Guidebook',
    category: 'Systems & Digital Eng',
    summary:
      'Connects individual weapon/subsystem requirements to end-to-end Mission Threads (MT) and Mission Engineering Threads (MET) across System-of-Systems (SoS) nodes.',
    whatToPutInSow: [
      'Flow down Mission Outcome Success (MOS) → Measures of Effectiveness (MOE) → Measures of Performance (MOP) / Critical Technical Parameters (CTP) in the RTVM.',
      'Validate end-to-end Mission Engineering Threads across companion SoS nodes in SIL/HIL integration labs rather than testing boxes in isolation.',
      'Establish Interface Control Working Groups (ICWGs) early to govern cross-system physical, logical, and cyber boundaries.',
    ],
    considerDids: ['DI-MGMT-82133A', 'DI-SESS-81248B', 'DI-MSSM-81752'],
    appliedTemplates: [
      { label: 'System Integration & LRIP', href: '/templates/system-integration-lrip' },
      { label: 'Hardware Redesign (SOW/PWS)', href: '/templates/hardware-redesign?format=sow' },
    ],
  },
  {
    id: 'dowm-5000-103',
    code: 'DoW Manual 5000.103',
    title: 'Developmental Test & Evaluation and Assessment (DT&E)',
    date: 'Feb 2026',
    authority: 'Directive / Manual',
    category: 'T&E & M&S',
    summary:
      'Authoritative DoW manual governing DT&E planning, Integrated Test Teams (ITTs), Cyber DT&E, Non-IP/embedded bus & Cyber-EMSO testing, Supply Chain Illumination, and manufacturing/test environment cyber access.',
    whatToPutInSow: [
      'Require DoDD 8140.01-qualified cyber testers and unobstructed Government Cyber DT&E access to dev, manufacturing, test, and SIL/HIL environments.',
      'Mandate raw unedited telemetry datasets (.csv/.parquet/JUnit/SARIF), NIST-traceable calibration, and 10-business-day advance witness notice.',
      'Include Supply Chain Illumination, Non-IP/embedded bus cyber testing, and JDRS/eMASS deficiency tracking for embedded hardware/firmware systems.',
    ],
    considerDids: ['DI-NDTI-80566A', 'DI-NDTI-80603A', 'DI-NDTI-80809B', 'DI-MGMT-82256A'],
    appliedTemplates: [
      { label: 'System Integration & LRIP', href: '/templates/system-integration-lrip' },
      { label: 'Hardware Redesign (SOW/PWS)', href: '/templates/hardware-redesign?format=sow' },
      { label: 'Agile Software & DevSecOps', href: '/templates/agile-software-devsecops?format=pws' },
    ],
  },
  {
    id: 'ms-te-2025',
    code: 'M&S in T&E',
    title: 'DoD Modeling & Simulation (M&S) in T&E Guidebook',
    date: 'May 2025',
    authority: 'Engineering Guidebook',
    category: 'T&E & M&S',
    summary:
      'Establishes rigorous DoDI 5000.61 / MIL-STD-3022 Verification, Validation & Accreditation (VV&A), Model-Test-Model loops, Space-Filling DOE, Uncertainty Quantification (UQ), and Model Validation Levels (MVL 0–9).',
    whatToPutInSow: [
      'Require empirical model-to-test correlation against physical prototype/live referent datasets before granting verification credit for M&S.',
      'Specify Space-Filling DOE coverage, 95% UQ tolerance intervals, and accredited MVL thresholds in digital validation notebooks.',
      'For AI/ML systems, explicitly verify synthetic-to-real distributional equivalence so models do not overfit simulation artifacts.',
    ],
    considerDids: ['DI-MSSM-81752', 'DI-NDTI-80809B', 'DI-SESS-82364'],
    appliedTemplates: [
      { label: 'Data, AI/ML & Autonomy', href: '/templates/ai-ml-engineering' },
      { label: 'Hardware Redesign (SOW/PWS)', href: '/templates/hardware-redesign?format=sow' },
    ],
  },
  {
    id: 'swe-guide-2025',
    code: 'SWE Guide (2025)',
    title: 'DoD Software Engineering Guidebook',
    date: 'July 2025',
    authority: 'Engineering Guidebook',
    category: 'Software & Cyber',
    summary:
      'Modernizes DoD software acquisition under DoDI 5000.87 (SWP): MVP vs. ≤365d operational MVCR, User Agreements, anti-gaming flow metrics, Strangler-pattern legacy decoupling, and CI/CD pipeline-as-code ownership.',
    whatToPutInSow: [
      'Never use story-point velocity (%) as a contractual SLA — replace with Cycle Time, PI Business Value Features, Recidivism (≤10%), and enforceable DORA AQLs.',
      'Separate MVP (90–120d validation) from accredited operational MVCR (≤365d from first obligation) and define Buyer User Agreement SME obligations.',
      'Mandate daily commits of CI/CD pipeline-as-code + IaC into Government Git and prove zero lock-in via Quarterly Clean-Room Builds on Buyer runners.',
    ],
    considerDids: ['DI-IPSC-81427B', 'DI-IPSC-81436A', 'DI-IPSC-81442A', 'DI-IPSC-81429A'],
    appliedTemplates: [
      { label: 'Agile Software & DevSecOps (SOO/PWS)', href: '/templates/agile-software-devsecops?format=pws' },
    ],
  },
  {
    id: 'sw-dte-devsecops-2025',
    code: 'SW DT&E DevSecOps',
    title: 'Software DT&E in DevSecOps Guidebook',
    date: 'Jan 2025',
    authority: 'Engineering Guidebook',
    category: 'Software & Cyber',
    summary:
      'Integrates continuous DT&E directly into DevSecOps factories: 4-tier environment parity, Automated Test Pyramids, STAT/combinatorial testing, SW ITT read-only factory access, and OSS license gating.',
    whatToPutInSow: [
      'Embed executable BDD/Gherkin acceptance tests, API/contract tests, load/stress/soak tests, and STAT combinatorial suites directly in CI/CD.',
      'Grant Government SW ITT / DT&E / OT&E continuous read-only access to repos, CI/CD logs, and raw JUnit/SARIF artifacts for test reciprocity.',
      'Enforce an automated pre-merge OSS License Compatibility Gate prohibiting unapproved copyleft licenses (GPL/AGPL) alongside CycloneDX/SPDX SBOMs.',
    ],
    considerDids: ['DI-IPSC-81438A', 'DI-IPSC-81440A', 'DI-SCRE-82505', 'DI-MGMT-81453C'],
    appliedTemplates: [
      { label: 'Agile Software & DevSecOps (SOO/PWS)', href: '/templates/agile-software-devsecops?format=pws' },
    ],
  },
  {
    id: 'cyber-dte-v3-2025',
    code: 'Cyber DT&E V3',
    title: 'DoD Cyber DT&E Guidebook (Version 3)',
    date: 'June 2025',
    authority: 'Engineering Guidebook',
    category: 'Software & Cyber',
    summary:
      'End-to-end cyber T&E playbook covering Cyber Working Groups (CyWG), Threat Modeling as Code (STRIDE / MITRE ATT&CK / MITRE ATLAS), timed DoDI 8531.01 CVE SLAs, OSCAL cATO, and CVI/CVPA/Adversarial Assessment access.',
    whatToPutInSow: [
      'Replace impossible "zero findings" scan gates with timed DoDI 8531.01 remediation SLAs (CISA KEV ≤7d, Critical ≤15d, High ≤30d) + POA&M/VEX governance.',
      'Mandate Threat Modeling as Code, Attack Surface Analysis (SASAR), and unobstructed access for Government CVI, CVPA, and Red Team assessments.',
      'Require machine-readable OSCAL/eMASS RMF packages and CycloneDX SBOM/AIBOM with SLSA build provenance and FOCI/Section 889 vetting.',
    ],
    considerDids: ['DI-MGMT-82001A', 'DI-MGMT-82002B', 'DI-IPSC-82250A', 'DI-SCRE-82505'],
    appliedTemplates: [
      { label: 'Agile Software & DevSecOps (PWS)', href: '/templates/agile-software-devsecops?format=pws' },
      { label: 'Data, AI/ML & Autonomy (PWS)', href: '/templates/ai-ml-engineering' },
      { label: 'Hardware Redesign (SOW)', href: '/templates/hardware-redesign?format=sow' },
    ],
  },
  {
    id: 'te-aies-2025',
    code: 'T&E of AIES (2025)',
    title: 'T&E of AI-Enabled Systems (AIES) Guidebook',
    date: 'Feb 2025',
    authority: 'Engineering Guidebook',
    category: 'AI & Autonomy',
    summary:
      'Addresses ML brittleness, DoDI 5000.61 TVT dataset VV&A, Data/Model Cards, beyond-F1 asymmetric metrics & probability calibration (ECE/Brier), Human-Machine Teaming (HMT), MITRE ATLAS, and explicit AI data/model IP enumeration.',
    whatToPutInSow: [
      'Mandate Operational Design Domain (ODD) boundaries, Data Cards, TVT contamination firewalls, anti-poisoning checks, and OOD abstention.',
      'Replace symmetric F1-only targets with mission-weighted ROC/PR points, Expected Calibration Error (ECE ≤ 0.05), and HMT trust-calibration trials.',
      'Explicitly enumerate TVT datasets, synthetic generators, weights/LoRAs, and evaluation harnesses in DFARS 252.227-7013/-7014/-7017 IP clauses.',
    ],
    considerDids: ['DI-NDTI-80566A', 'DI-NDTI-80809B', 'DI-MSSM-81752', 'DI-SCRE-82505'],
    appliedTemplates: [
      { label: 'Data, AI/ML & Autonomy (PWS)', href: '/templates/ai-ml-engineering' },
    ],
  },
  {
    id: 'dte-as-gb',
    code: 'DT&E of Autonomy',
    title: 'DT&E of Autonomous Systems Guidebook',
    date: 'Active Reference',
    authority: 'Engineering Guidebook',
    category: 'AI & Autonomy',
    summary:
      'Guides T&E of cyber-physical autonomous systems: Runtime Assurance (RTA) monitors & deterministic safe fallbacks, STPA Unsafe Control Actions, Cognitive Instrumentation, online-learning locks, and DoDD 3000.09 reviews.',
    whatToPutInSow: [
      'Isolate probabilistic ML controllers from verified Runtime Monitors and deterministic Safe Fallbacks with bounded switchover latency (≤10–50ms).',
      'Pair MIL-STD-882E with STPA hazard analysis, Assurance Cases, and flight-data-recorder-style Cognitive Instrumentation for post-mission forensics.',
      'Include a tailorable DoDD 3000.09 toggle for autonomous weapon systems covering disengagement/timeout verification and rapid reprogramming regression.',
    ],
    considerDids: ['DI-SAFT-80101D', 'DI-SAFT-80102D', 'DI-IPSC-81436A', 'DI-MSSM-81752'],
    appliedTemplates: [
      { label: 'Data, AI/ML & Autonomy (PWS)', href: '/templates/ai-ml-engineering' },
    ],
  },
  {
    id: 'mil-std-31000c',
    code: 'MIL-STD-31000C',
    title: 'Technical Data Packages (TDP)',
    date: 'Feb 2025 (Active)',
    authority: 'Directive / Manual',
    category: 'Manufacturing',
    summary:
      'Authoritative DoD standard defining Conceptual (Level 1), Developmental (Level 2), and Product (Level 3) Technical Data Packages, 3D Model-Based Definition (MBD / STEP AP242), TDP Option Selection Worksheets, and competitive re-procurement completeness.',
    whatToPutInSow: [
      'Specify exact TDP Level (Level 2 Developmental at PDR/PTA; Level 3 Product locked at LRIP PCA) and attach a completed TDP Option Selection Worksheet.',
      'Mandate native editable 3D CAD + ISO 10303 STEP AP242, schematics, indented BOM, and firmware build scripts — explicitly rejecting PDF-only submittals.',
      'Pair Level-3 Product TDP delivery with upfront DFARS 252.227-7017 GRID data-rights assertions and separate Special Tooling/Test Equipment (ST/STE) buyout terms.',
    ],
    considerDids: ['DI-SESS-81000F', 'DI-SESS-81002F', 'DI-SESS-81022E', 'DI-SESS-81253E'],
    appliedTemplates: [
      { label: 'Hardware Redesign (SOW)', href: '/templates/hardware-redesign?format=sow' },
      { label: 'System Integration & LRIP (SOW)', href: '/templates/system-integration-lrip' },
      { label: 'Build-to-Print Manufacturing (SOW)', href: '/templates/build-to-print-manufacturing' },
    ],
  },
  {
    id: 'dod-producibility-2024',
    code: 'Producibility (2024)',
    title: 'DoD Producibility and Manufacturability Guide',
    date: 'May 2024',
    authority: 'Engineering Guidebook',
    category: 'Manufacturing',
    summary:
      'Practical manufacturing transition guide covering staged MRL 7→8→9 assessments, SAE AS6500A Manufacturing Plans, AS9103B Key Characteristics & Gage R&R (P/T ≤ 0.25), MIL-STD-1916 sampling, AS9102C FAI hold gates, and ST/STE governance.',
    whatToPutInSow: [
      'Replace legacy ANSI/ASQ Z1.4 with MIL-STD-1916 and require MSA/Gage R&R (P/T ≤ 0.25) before trusting Cpk ≥ 1.33 SPC charts.',
      'Pair FAR 52.209-3 AS9102C FAI Production Hold Gates with a bilateral 10-business-day Buyer approval clock and explicit Delta-FAI triggers.',
      'Enforce SAE AS5553E (electronics) + SAE AS6174A (mechanical) counterfeit controls, 30-day GIDEP screening, and Special Tooling/Test Equipment (ST/STE) title/buyout rights.',
    ],
    considerDids: ['DI-SESS-81974', 'DI-MGMT-81889B', 'DI-QCIC-82323A', 'DI-NDTI-82326'],
    appliedTemplates: [
      { label: 'Build-to-Print Manufacturing (SOW)', href: '/templates/build-to-print-manufacturing' },
      { label: 'System Integration & LRIP (SOW)', href: '/templates/system-integration-lrip' },
      { label: 'Hardware Redesign (SOW)', href: '/templates/hardware-redesign?format=sow' },
    ],
  },
  {
    id: 'dodi-5000-80',
    code: 'DoDI 5000.80',
    title: 'Operation of the Middle Tier of Acquisition (MTA)',
    date: 'Dec 2019 (Active)',
    authority: 'Directive / Manual',
    category: 'Acquisition & Sustainment',
    summary:
      'Governs Rapid Prototyping and Rapid Fielding (2–5 year horizon) exempt from JCIDS and DoDI 5000.85 milestones, empowering PMs to replace formal SRR/PDR/CDR/FCA-PCA with tailored Decision Gates and lean deliverables.',
    whatToPutInSow: [
      'Replace legacy MCA technical reviews with 2–4 PM-tailored Decision Gates (e.g., Gate 1 Architecture Lock, Gate 2 Prototype Readiness, Gate 3 Operational Demo).',
      'Waive heavy SEMP, IPMDAR/EVMS, and static PDF CDRLs in favor of a living Data Accession List (DAL) and Unlimited-Rights Open ICDs.',
      'Enforce a 5-business-day bilateral Government review clock and define clear exit criteria for Residual Operational Capability (ROC) transition.',
    ],
    considerDids: ['DI-MGMT-81453C', 'DI-SESS-81248B', 'DI-NDTI-80809B', 'DI-SESS-81000F'],
    appliedTemplates: [
      { label: 'MTA Rapid Prototyping (SOO · PWS)', href: '/templates/mta-rapid-prototyping' },
      { label: 'Hardware Redesign (MTA)', href: '/templates/hardware-redesign?pathway=mta' },
      { label: 'Clean-Sheet System Development (MTA)', href: '/templates/new-system-development?pathway=mta' },
      { label: 'Autonomous / Unmanned Systems (MTA)', href: '/templates/autonomous-unmanned-systems?pathway=mta' },
    ],
  },
  {
    id: 'usc-4022-ota',
    code: '10 U.S.C. § 4022',
    title: 'Other Transaction Authority (OTA) for Prototype Projects',
    date: 'Active Statute',
    authority: 'Statute / FAR',
    category: 'Acquisition & Sustainment',
    summary:
      'Non-FAR statutory authority enabling rapid prototype agreements with Non-Traditional Defense Contractors (NTDCs) using Fixed-Price Payable Milestones, Agreements Officer (AO) governance, bespoke IP articles, and § 4022(f) follow-on production.',
    whatToPutInSow: [
      'Strip all FAR/DFARS/DD 1423 terminology — use Agreements Officer (AO), Agreements Officer’s Representative (AOR), Statement of Need, and Payable Milestone Acceptance Criteria.',
      'Include explicit 10 U.S.C. § 4022(f) Follow-On Production notice upfront in the solicitation and agreement so successful prototypes can transition without re-competition.',
      'Negotiate a custom IP & MOSA Open-Interface Article directly in the agreement defining Background IP, Foreground IP, and Unlimited-Rights external ICDs.',
    ],
    considerDids: ['DI-SESS-81248B', 'DI-NDTI-80809B'],
    appliedTemplates: [
      { label: 'OTA Prototype Agreement (SOO · PWS)', href: '/templates/ota-prototype' },
      { label: 'Hardware Redesign (OTA)', href: '/templates/hardware-redesign?pathway=ota' },
      { label: 'Agile Software & DevSecOps (OTA)', href: '/templates/agile-software-devsecops?pathway=ota' },
      { label: 'Data & AI/ML Engineering (OTA)', href: '/templates/ai-ml-engineering?pathway=ota' },
    ],
  },
  {
    id: 'dodi-5000-87',
    code: 'DoDI 5000.87',
    title: 'Operation of the Software Acquisition Pathway (SWP)',
    date: 'Oct 2020 (Active)',
    authority: 'Directive / Manual',
    category: 'Software & Cyber',
    summary:
      'Establishes continuous software acquisition for Custom Software and Embedded Software — requiring a Minimum Viable Product (MVP) or Minimum Viable Capability Release (MVCR) within 1 year of first obligation, User Agreements, and continuous ATO (cATO).',
    whatToPutInSow: [
      'Replace waterfall milestones and static document CDRLs with a contractual Definition of Done (DoD), sprint demos, and continuous Git/CI-CD delivery.',
      'Bind the contractor to objective DORA/Flow metrics (Deployment Frequency, Lead Time, Change Failure Rate, MTTR) rather than gameable story-point velocity.',
      'Pair automated DevSecOps security gates (SAST/DAST/SCA + CycloneDX SBOM) with machine-readable OSCAL packages for Continuous ATO (cATO).',
    ],
    considerDids: ['DI-MGMT-82001A', 'DI-IPSC-81431A', 'DI-IPSC-81442A', 'DI-SCRE-82505'],
    appliedTemplates: [
      { label: 'Agile Software & DevSecOps (SWP)', href: '/templates/agile-software-devsecops?pathway=swp' },
      { label: 'Cloud Migration & Modernization (SWP)', href: '/templates/cloud-migration-modernization?pathway=swp' },
      { label: 'Cybersecurity, RMF & cATO (cATO)', href: '/templates/cybersecurity-rmf-ato?pathway=cato' },
    ],
  },
  {
    id: 'far-37-6-pbsa',
    code: 'FAR Subpart 37.6',
    title: 'Performance-Based Services Acquisition (PBSA)',
    date: 'Active FAR / DoDI 5000.74',
    authority: 'Statute / FAR',
    category: 'Acquisition & Sustainment',
    summary:
      'Mandates outcome-based Performance Work Statements (PWS) as the default for federal services — pairing measurable Acceptable Quality Levels (AQLs) in a PRS with a standalone unilateral Government QASP (FAR 46.4) and Non-Personal Services guardrails (FAR 37.104).',
    whatToPutInSow: [
      'Write every Section 3.0 task as a measurable outcome ("what"), never a labor-hour staffing directive ("how"), and map each KPI to a PRS row with an objective AQL and incentive/disincentive.',
      'Keep the QASP as a separate unilateral Government surveillance plan outside the bilateral contract so surveillance methods can adapt without contract mods.',
      'For SETA/A&AS advisory support, include explicit FAR 37.104 Non-Personal Services boundaries and FAR 9.5 OCI firewall clauses.',
    ],
    considerDids: ['DI-MGMT-81991', 'DI-SESS-80255B', 'DI-MGMT-82273'],
    appliedTemplates: [
      { label: 'CLS & Fleet Availability PBL (PWS)', href: '/templates/cls-pbl-fleet-sustainment' },
      { label: 'Depot MRO & Sustainment (PWS)', href: '/templates/depot-mro-sustainment' },
      { label: 'IT Managed Services & NOC/SOC (PWS)', href: '/templates/it-managed-services' },
      { label: 'Engineering & Advisory / SETA (SOW)', href: '/templates/engineering-advisory' },
    ],
  },
  {
    id: 'mil-hdbk-516c',
    code: 'MIL-HDBK-516C',
    title: 'Airworthiness Certification Criteria',
    date: 'Dec 2014 (Active)',
    authority: 'Engineering Guidebook',
    category: 'T&E & M&S',
    summary:
      'Comprehensive DoD airworthiness criteria covering flight systems, structures, propulsion, avionics, software (DO-178C / DAL), cybersecurity, and A-Kit/B-Kit platform modifications required to earn Military Flight Release (MFR) or Military Type Certificate (MTC).',
    whatToPutInSow: [
      'Require a tailored Airworthiness Certification Basis (ACB) and Compliance Matrix agreed with the Service Airworthiness Authority (TAA) before PDR.',
      'Clearly separate A-Kit permanent airframe/vehicle modification qualification from B-Kit removable mission payload certification and GFP/Bailment liability.',
      'Bind software safety criticality levels (DAL A–D) and flight-test safety release packages (SSHA) to gate exit criteria prior to first flight.',
    ],
    considerDids: ['DI-SAFT-80101D', 'DI-NDTI-80566A', 'DI-NDTI-80809B', 'DI-SESS-81248B'],
    appliedTemplates: [
      { label: 'Platform Mod & A/B-Kit Integration (SOW)', href: '/templates/platform-modification-integration' },
      { label: 'Autonomous / Unmanned Systems (SOO · PWS)', href: '/templates/autonomous-unmanned-systems' },
      { label: 'Independent V&V & Certification (SOW)', href: '/templates/independent-vv-testing' },
    ],
  },
  {
    id: 'mil-std-1540e',
    code: 'MIL-STD-1540E',
    title: 'Product Verification Requirements for Launch, Upper Stage & Space Vehicles',
    date: 'Active Standard',
    authority: 'Directive / Manual',
    category: 'T&E & M&S',
    summary:
      'Governs space vehicle and payload environmental qualification and acceptance testing (thermal-vacuum, acoustic, pyroshock, random vibration, EMC), parts/materials/processes (PMP) radiation assurance, and Pre-Ship Review (PSR) readiness.',
    whatToPutInSow: [
      'Tailor qualification vs. protoflight vs. acceptance test margins explicitly to the mission risk class (Class A–D / DoD Space Risk Classification) to avoid over-testing tactical smallsats.',
      'Require radiation hardness assurance (TID/SEE) part screening, cleanliness/outgassing compliance, and Orbital Debris Assessment Report (ODAR) / End-of-Life passivation verification.',
      'Tie final payment holdback (e.g., 10–15%) to successful On-Orbit Checkout (OOC) verification rather than factory dock delivery alone.',
    ],
    considerDids: ['DI-NDTI-80566A', 'DI-NDTI-80809B', 'DI-SESS-81000F', 'DI-SESS-81248B'],
    appliedTemplates: [
      { label: 'Space Systems & Payload Integration (SOW · PWS)', href: '/templates/space-systems-payload' },
      { label: 'Clean-Sheet System Development (SOO · SOW)', href: '/templates/new-system-development' },
    ],
  },
];

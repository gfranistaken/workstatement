export interface ConsiderDid {
  did: string;
  title: string;
  tier: 'Core' | 'Consider' | 'Lean-Skip';
  whenToConsider: string;
  block16Tip: string;
  didfinderUrl: string;
}

export interface Wbs881Element {
  code: string;
  title: string;
  sowSection: string;
  isCore: boolean;
  defaultEnabled: boolean;
  included: string;
  excluded: string;
  writingGuidance: string;
  considerDids: ConsiderDid[];
}

export const COMMODITY_PMP_EXAMPLES: Record<
  string,
  {
    label: string;
    appendix: string;
    children: string[];
    templates: { label: string; href: string }[];
  }
> = {
  electronic: {
    label: 'Electronic / Hardware Subsystem',
    appendix: 'Appendix B (Electronic Systems)',
    children: ['1.1.1 Prime Mission Hardware / Sensor / Power Unit', '1.1.2 Embedded Firmware & Processing', '1.1.3 Subsystem Integration, Assembly & Checkout'],
    templates: [
      { label: 'Hardware Subsystem Redesign (SOO · SOW · PWS)', href: '/templates/hardware-redesign' },
      { label: 'Clean-Sheet System Development (SOO · SOW)', href: '/templates/new-system-development' },
      { label: 'System Integration & LRIP (SOW)', href: '/templates/system-integration-lrip' },
      { label: 'Build-to-Print Manufacturing (SOW)', href: '/templates/build-to-print-manufacturing' },
    ],
  },
  aircraft: {
    label: 'Aircraft / Air Vehicle System',
    appendix: 'Appendix A (Aircraft Systems)',
    children: ['1.1.1 Airframe & Structures', '1.1.2 Propulsion Subsystem', '1.1.3 Avionics & Mission Systems', '1.1.4 Integration, Assembly, Test & Checkout'],
    templates: [
      { label: 'Platform Mod & A/B-Kit Integration (SOW)', href: '/templates/platform-modification-integration' },
      { label: 'Clean-Sheet System Development (SOO · SOW)', href: '/templates/new-system-development' },
      { label: 'CLS & Fleet Availability PBL (PWS)', href: '/templates/cls-pbl-fleet-sustainment' },
    ],
  },
  software: {
    label: 'Software / Enterprise IT Product',
    appendix: 'Appendix J (Information Systems & Defense Business Systems / Software)',
    children: ['1.1.1 Core Application / Value Stream Release', '1.1.2 Cloud Infrastructure & DevSecOps Pipeline', '1.1.3 Data Platform, APIs & External Integrations'],
    templates: [
      { label: 'Agile Software & DevSecOps (SOO · PWS)', href: '/templates/agile-software-devsecops' },
      { label: 'Data & AI/ML Engineering (SOO · PWS)', href: '/templates/ai-ml-engineering' },
      { label: 'Cloud Migration & Modernization (PWS)', href: '/templates/cloud-migration-modernization' },
      { label: 'Enterprise COTS / SaaS Integration (SOW · PWS)', href: '/templates/cots-saas-integration' },
    ],
  },
  unmanned: {
    label: 'Unmanned / Autonomous System',
    appendix: 'Appendix G (Unmanned Systems)',
    children: ['1.1.1 Unmanned Vehicle / Platform', '1.1.2 Payload & Autonomy Software', '1.1.3 Ground Control Station (GCS) & Data Link'],
    templates: [
      { label: 'Autonomous / Unmanned Systems (SOO · PWS)', href: '/templates/autonomous-unmanned-systems' },
      { label: 'MTA Rapid Prototyping (SOO · PWS)', href: '/templates/mta-rapid-prototyping' },
      { label: 'OTA Prototype Agreement (SOO · PWS)', href: '/templates/ota-prototype' },
    ],
  },
  space: {
    label: 'Space System',
    appendix: 'Appendix F (Space Systems)',
    children: ['1.1.1 Space Vehicle (Bus + Payload)', '1.1.2 Launch Segment & Integration', '1.1.3 Ground Command & Telemetry Segment'],
    templates: [
      { label: 'Space Systems & Payload Integration (SOW · PWS)', href: '/templates/space-systems-payload' },
      { label: 'Product / Capacity-as-a-Service XaaS (PWS)', href: '/templates/product-capacity-as-a-service' },
    ],
  },
};

export const WBS_881F_GENERAL: Wbs881Element[] = [
  {
    code: '1.1',
    title: 'Prime Mission Product (PMP)',
    sowSection: '§3.1 System / Subsystem Design, Prototyping, Integration & Build',
    isCore: true,
    defaultEnabled: true,
    included: 'All physical hardware, embedded firmware, and mission software assemblies that make up the operational product—decomposed by product/subsystem (nouns), never by organizational department.',
    excluded: 'Systems engineering management (1.2), program management (1.3), formal qualification test campaigns (1.4), and training (1.5).',
    writingGuidance: 'Align §3.1 subsections 1:1 to your Level-3 product subsystems (1.1.1, 1.1.2, 1.1.3). Keep technical performance parameters in the System Specification—use §3.1 to define engineering gates, prototyping outcomes, or build-to-print configuration lock.',
    considerDids: [
      {
        did: 'DI-SESS-81248B',
        title: 'Interface Control Document (ICD)',
        tier: 'Core',
        whenToConsider: 'Strongly consider on nearly every hardware/software program to lock down MOSA open Form-Fit-Function boundaries with Unlimited Rights.',
        block16Tip: 'Require external mechanical, electrical, thermal, and API interfaces with Unlimited Rights (DFARS 252.227-7013).',
        didfinderUrl: 'https://didfinder.com/did/di-sess-81248b',
      },
      {
        did: 'DI-SESS-81000F',
        title: 'Technical Data Package (TDP)',
        tier: 'Consider',
        whenToConsider: 'Consider when you plan to competitively re-procure production or perform organic depot sustainment; skip for pure COTS/SaaS.',
        block16Tip: 'Specify MIL-STD-31000C Level 2 (Dev) or Level 3 (Product) in native STEP AP242 + native CAD; reject PDF-only.',
        didfinderUrl: 'https://didfinder.com/did/di-sess-81000f',
      },
      {
        did: 'DI-IPSC-81431A',
        title: 'Software / System Architecture Description',
        tier: 'Consider',
        whenToConsider: 'Consider for custom software/autonomy builds—tailor to living Git ADRs & OpenAPI specs instead of 200-page Word docs.',
        block16Tip: 'Deliver living Markdown ADRs and C4 diagrams inside Government Git repository in lieu of static Word SRS.',
        didfinderUrl: 'https://didfinder.com/did/di-ipsc-81431a',
      },
    ],
  },
  {
    code: '1.2',
    title: 'Systems Engineering (SE)',
    sowSection: '§3.2 Systems Engineering, Configuration Control, Safety & Cyber',
    isCore: true,
    defaultEnabled: true,
    included: 'Requirements management (RVTM), technical reviews (SRR/PDR/CDR/FCA/PCA), configuration management (CCB/ECPs), reliability/maintainability, system safety (MIL-STD-882E), and cybersecurity/RMF.',
    excluded: 'Physical prototype fabrication (1.1) and actual lab test execution (1.4).',
    writingGuidance: 'Scale §3.2 to your AAF Pathway: MCA programs need formal SEMP/CM/Safety gates; MTA/SWP/OTA efforts should keep §3.2 lean and rely on living digital engineering repositories and automated CI/CD security gates.',
    considerDids: [
      {
        did: 'DI-SESS-81785B',
        title: 'Systems Engineering Management Plan (SEMP)',
        tier: 'Lean-Skip',
        whenToConsider: 'Consider for complex MCA EMD programs; skip on lean MTA/OTA/SWP efforts where a 2-page technical review schedule suffices.',
        block16Tip: 'Cap at ≤25 pages focused on review entry/exit criteria, RVTM workflow, and CCB authority.',
        didfinderUrl: 'https://didfinder.com/did/di-sess-81785b',
      },
      {
        did: 'DI-SESS-80858D',
        title: 'Configuration Management Plan (CMP)',
        tier: 'Consider',
        whenToConsider: 'Consider whenever baseline lock, Class I/II ECPs, or multi-lot hardware/software configuration control is critical.',
        block16Tip: 'Tailor to EIA-649C baseline control and prohibit unilateral Class I variances.',
        didfinderUrl: 'https://didfinder.com/did/di-sess-80858d',
      },
      {
        did: 'DI-SAFT-80101D',
        title: 'System Safety Hazard Analysis Report (SSHA)',
        tier: 'Consider',
        whenToConsider: 'Strongly consider whenever energetics, high-voltage power, flight/vehicle safety, or personnel hazards exist.',
        block16Tip: 'Limit formal MIL-STD-882E tracking to Cat I/II hazards via living Hazard Tracking System export.',
        didfinderUrl: 'https://didfinder.com/did/di-saft-80101d',
      },
      {
        did: 'DI-MGMT-82001A',
        title: 'RMF / Cybersecurity Authorization Package (SSP & POA&M)',
        tier: 'Consider',
        whenToConsider: 'Consider for any system connecting to DoD networks, handling CUI, or requiring an ATO / cATO.',
        block16Tip: 'Deliver in native OSCAL/eMASS format paired with automated CycloneDX SBOMs.',
        didfinderUrl: 'https://didfinder.com/did/di-mgmt-82001a',
      },
    ],
  },
  {
    code: '1.3',
    title: 'Program Management (PM)',
    sowSection: '§3.3 Program Management, Schedule, Risk & Cost Governance',
    isCore: true,
    defaultEnabled: true,
    included: 'Integrated Master Schedule (IMS), Contract WBS maintenance, Risk/Issue/Opportunity (RIO) management, subcontract management, and Program Management Reviews (PMRs).',
    excluded: 'Government PMO / SETA oversight costs (those live in the Government PWBS, never the Contractor CWBS).',
    writingGuidance: 'Avoid dictating weekly 60-minute meeting agendas in §3.3. Define objective schedule visibility (IMS), decision-gate briefings, and bilateral Buyer review clocks (e.g., 10 business days).',
    considerDids: [
      {
        did: 'DI-MGMT-81334D',
        title: 'Contract Work Breakdown Structure (CWBS)',
        tier: 'Core',
        whenToConsider: 'Consider on every structured development/production contract so cost, IMS, and SOW share one backbone.',
        block16Tip: 'Deliver native Excel/XML aligned to MIL-STD-881F Level 3; WBS Dictionary for Level 3+ only.',
        didfinderUrl: 'https://didfinder.com/did/di-mgmt-81334d',
      },
      {
        did: 'DI-MGMT-81861D',
        title: 'Integrated Program Management Data & Analysis (IPMDAR)',
        tier: 'Consider',
        whenToConsider: 'Full EVMS is only required on cost/incentive contracts ≥$20M; under $20M or FFP, tailor strictly to native IMS + short variance narrative.',
        block16Tip: 'Tailor to native MS Project (.mpp/.xml) IMS + 2-page monthly Variance Narrative; waive ANSI/EIA-748 EVMS.',
        didfinderUrl: 'https://didfinder.com/did/di-mgmt-81861d',
      },
      {
        did: 'DI-ADMN-81373',
        title: 'Presentation Material (PMR Briefing)',
        tier: 'Consider',
        whenToConsider: 'Consider for monthly/quarterly executive alignment; cap slide count to prevent contractor slide-deck theater.',
        block16Tip: 'Contractor native slides ≤20 pages covering critical path, top 5 risks, and open actions; submit 3 bus. days prior.',
        didfinderUrl: 'https://didfinder.com/did/di-admn-81373',
      },
    ],
  },
  {
    code: '1.4',
    title: 'System Test & Evaluation (ST&E)',
    sowSection: '§3.4 Developmental, Qualification & Acceptance Testing',
    isCore: true,
    defaultEnabled: true,
    included: 'Developmental Test & Evaluation (DT&E), environmental/EMI qualification testing, lab/range integration, test witnessing, and First Article / Lot Acceptance Testing.',
    excluded: 'Routine in-process factory board checks performed inside 1.1 fabrication.',
    writingGuidance: 'Always specify Buyer witness notice periods (e.g., 10 business days prior to test), NIST-traceable calibration, and raw telemetry delivery so test conclusions can be independently verified.',
    considerDids: [
      {
        did: 'DI-NDTI-80566A',
        title: 'Test Plan & Procedures',
        tier: 'Core',
        whenToConsider: 'Consider prior to any qualification, acceptance, or field-representative prototype test campaign.',
        block16Tip: 'Contractor format acceptable with 100% RVTM traceability; Buyer approval clock is 10 business days.',
        didfinderUrl: 'https://didfinder.com/did/di-ndti-80566a',
      },
      {
        did: 'DI-NDTI-80809B',
        title: 'Test / Inspection Report',
        tier: 'Core',
        whenToConsider: 'Consider after every major test event to establish objective gate-exit evidence (PTA, FCA, Qual).',
        block16Tip: 'Include pass/fail RVTM rollup, anomaly/RCCA log, and raw unedited CSV/parquet telemetry.',
        didfinderUrl: 'https://didfinder.com/did/di-ndti-80809b',
      },
      {
        did: 'DI-QCIC-81722',
        title: 'Quality Program Plan / AS9102 FAI Package',
        tier: 'Consider',
        whenToConsider: 'Consider when transitioning to LRIP or Full-Rate Build-to-Print production.',
        block16Tip: 'Accept active AS9100D cert in lieu of custom QPP; mandate AS9102 Forms 1–3 FAI before Lot 1 ship.',
        didfinderUrl: 'https://didfinder.com/did/di-qcic-81722',
      },
    ],
  },
  {
    code: '1.5',
    title: 'Training',
    sowSection: '§3.5 Operator & Maintainer Training (Modular Option)',
    isCore: false,
    defaultEnabled: false,
    included: 'Instructional Systems Design (ISD), training equipment/simulators, courseware authoring, and operator/maintainer cohort delivery.',
    excluded: 'Routine engineering knowledge transfer covered under 1.2/1.3.',
    writingGuidance: 'Include §3.5 ONLY if fielding introduces new operator or maintainer tasks. If not needed, omit WBS 1.5 entirely (never leave half-deleted training boilerplate in Section 3!).',
    considerDids: [
      {
        did: 'DI-SESS-81521B',
        title: 'Training Program Structure & Courseware Source',
        tier: 'Consider',
        whenToConsider: 'Consider when fielding to military/field operators who need repeatable organic training.',
        block16Tip: 'Require native editable source + SCORM/xAPI runtime with Unlimited Rights so Government instructors can update lessons.',
        didfinderUrl: 'https://didfinder.com/did/di-sess-81521b',
      },
    ],
  },
  {
    code: '1.6',
    title: 'Data',
    sowSection: '§3.6 Data Management, Digital Repository & Data Rights (GRID)',
    isCore: true,
    defaultEnabled: true,
    included: 'The effort required to format, verify, mark, and deliver Exhibit A CDRLs, maintain the Data Accession List (DAL), and operate the shared Digital Engineering Repository.',
    excluded: 'The underlying engineering work itself (captured in 1.1–1.5).',
    writingGuidance: 'Per MIL-STD-881F, WBS 1.6 tracks data delivery effort so you can see—and challenge—the true cost of CDRL bloat. Default to a Data Accession List (DAL) + live repository over static monthly PDFs.',
    considerDids: [
      {
        did: 'DI-MGMT-81453C',
        title: 'Data Accession List (DAL)',
        tier: 'Core',
        whenToConsider: 'Strongly consider on EVERY DoW program—the single best tool for cutting CDRL count by 50–70% while retaining visibility into internal engineering artifacts.',
        block16Tip: 'Index internal working artifacts monthly; provide digital repository access within 5 bus. days of request (DFARS 252.227-7027).',
        didfinderUrl: 'https://didfinder.com/did/di-mgmt-81453c',
      },
    ],
  },
  {
    code: '1.7',
    title: 'Peculiar Support Equipment (PSE)',
    sowSection: '§3.7 Special Test, Ground & Maintenance Equipment (Optional)',
    isCore: false,
    defaultEnabled: false,
    included: 'Unique test benches, specialized harnesses, loaders, and calibration rigs required exclusively to test or maintain the Prime Mission Product.',
    excluded: 'Off-the-shelf multimeters, oscilloscopes, or standard depot tools (1.8).',
    writingGuidance: 'Include only if the new system cannot be tested or maintained using existing depot/field equipment. Specify Unlimited Rights on test-rig interface drawings so depots aren\'t locked in.',
    considerDids: [
      {
        did: 'DI-SESS-81000F',
        title: 'PSE Drawings & Calibration Procedures',
        tier: 'Consider',
        whenToConsider: 'Consider if the Government depot will replicate or maintain custom test fixtures.',
        block16Tip: 'Tailor to schematic, harness pinout, and calibration procedure only.',
        didfinderUrl: 'https://didfinder.com/did/di-sess-81000f',
      },
    ],
  },
  {
    code: '1.8',
    title: 'Common Support Equipment (CSE)',
    sowSection: '§3.7.2 Common / Commercial Support Equipment (Optional)',
    isCore: false,
    defaultEnabled: false,
    included: 'Off-the-shelf commercial or standard military test equipment, general-purpose tools, and common handling gear procured to support the Prime Mission Product.',
    excluded: 'Unique custom test benches or specialized harnesses (1.7 Peculiar Support Equipment).',
    writingGuidance: 'Keep §3.7.2 lean—specify commercial manuals and standard NIST calibration certs rather than custom engineering DIDs.',
    considerDids: [
      {
        did: 'DI-TMSS-80527D',
        title: 'Commercial Off-the-Shelf (COTS) Manuals and Associated Supplemental Data',
        tier: 'Consider',
        whenToConsider: 'Consider when procuring standard test racks or commercial tooling alongside hardware.',
        block16Tip: 'Accept standard OEM commercial manuals and calibration certificates; avoid custom military technical manuals.',
        didfinderUrl: 'https://didfinder.com/did/di-tmss-80527d',
      },
    ],
  },
  {
    code: '1.9',
    title: 'Operational / Site Activation',
    sowSection: '§3.8.2–3.8.4 Site Preparation, Installation & Commissioning (Optional)',
    isCore: false,
    defaultEnabled: false,
    included: 'Facility/platform modifications, physical installation, site integration, and operational handover at fielded locations.',
    excluded: 'Factory assembly & checkout (1.1) and manufacturing plant tooling (1.10).',
    writingGuidance: 'Include only for fixed-site infrastructure, cleanrooms, SCIFs, shipboard/vehicle platform integrations, or on-prem enclave installations.',
    considerDids: [
      {
        did: 'DI-FACR-80966A',
        title: 'Site Activation & Installation Plan / As-Built Pack',
        tier: 'Consider',
        whenToConsider: 'Consider whenever physical facility utilities, safety clearances, or platform downtime must be coordinated.',
        block16Tip: 'Deliver native CAD/BIM redlines and commissioning checklist 15 days prior to site cutover.',
        didfinderUrl: 'https://didfinder.com/did/di-facr-80966a',
      },
    ],
  },
  {
    code: '1.10',
    title: 'Industrial Facilities',
    sowSection: '§3.8.2 Manufacturing Tooling & Plant Activation (Optional)',
    isCore: false,
    defaultEnabled: false,
    included: 'Construction, conversion, or expansion of industrial/contractor production facilities, special manufacturing tooling, and production line activation required for LRIP/FRP.',
    excluded: 'Operational fielded site activation (1.9) and unit-level manufacturing labor (1.1).',
    writingGuidance: 'Include when transitioning from EMD to LRIP/FRP requires Government-funded special tooling, test cells, or factory line qualification.',
    considerDids: [
      {
        did: 'DI-SESS-81974',
        title: 'Assessment of Manufacturing Risk and Readiness (MRA)',
        tier: 'Consider',
        whenToConsider: 'Consider prior to Production Readiness Review (PRR) for Milestone C / LRIP transitions.',
        block16Tip: 'Tie tooling acceptance to MRL 8 exit criteria and property accountability log (GFP/Special Tooling).',
        didfinderUrl: 'https://didfinder.com/did/di-sess-81974',
      },
    ],
  },
  {
    code: '1.11',
    title: 'Initial Spares, Provisioning & Sustainment',
    sowSection: '§3.9 Spares, DMSMS & FRACAS Sustainment (Modular Option)',
    isCore: false,
    defaultEnabled: false,
    included: 'Initial spare assemblies, repair parts, Provisioning Parts Lists (PPL), DMSMS obsolescence monitoring, and FRACAS reliability tracking.',
    excluded: 'Development prototype spares consumed during 1.4 testing.',
    writingGuidance: 'Structure as a severable Option CLIN whenever possible so spares are priced cleanly without distorting development pricing.',
    considerDids: [
      {
        did: 'DI-MGMT-82273',
        title: 'DMSMS Health Assessment Report',
        tier: 'Consider',
        whenToConsider: 'Strongly consider for hardware expected to remain in service >5 years.',
        block16Tip: 'Quarterly BOM health export flagging EOL components ≥6 months prior to depletion.',
        didfinderUrl: 'https://didfinder.com/did/di-mgmt-82273',
      },
      {
        did: 'DI-SESS-80255B',
        title: 'FRACAS Failure & Reliability Log',
        tier: 'Consider',
        whenToConsider: 'Consider for LRIP, FRP, and Depot MRO / PBL sustainment contracts.',
        block16Tip: 'Closed-loop database export; trigger formal RCCA when identical failure occurs ≥3 times in 90 days.',
        didfinderUrl: 'https://didfinder.com/did/di-sess-80255b',
      },
    ],
  },
];

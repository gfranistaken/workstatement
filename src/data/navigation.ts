export interface NavItem {
  title: string;
  href: string;
  badge?: 'SOO' | 'SOW' | 'PWS' | 'SOO · SOW · PWS' | 'SOO · PWS' | 'TOOL' | 'GUIDE' | 'AAF' | 'DID';
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface TopTab {
  label: string;
  href: string;
  matchPrefix: string[];
}

export const TOP_TABS: TopTab[] = [
  { label: 'Pathways', href: '/pathways', matchPrefix: ['/pathways'] },
  { label: 'Guides', href: '/guides', matchPrefix: ['/guides', '/taxonomy', '/clauses', '/teardowns', '/rosetta', '/wbs-881f', '/engineering'] },
  { label: 'Templates', href: '/templates', matchPrefix: ['/templates'] },
  { label: 'DIDs & CDRLs', href: '/dids', matchPrefix: ['/dids'] },
  { label: 'Studio & Linter', href: '/builder', matchPrefix: ['/builder'] },
];

export const SIDEBAR_NAV: NavGroup[] = [
  {
    title: 'DoW / DoD Acquisition Core',
    items: [
      { title: 'Overview', href: '/' },
      { title: 'AAF Pathways (MCA · MTA · SWP)', href: '/pathways', badge: 'AAF' },
      { title: 'DoW Engineering Hub (13 Guides)', href: '/engineering', badge: 'GUIDE' },
      { title: 'MIL-STD-881F WBS × DID Overlay', href: '/wbs-881f', badge: 'TOOL' },
      { title: 'DID & CDRL Library (DIDFinder)', href: '/dids', badge: 'DID' },
      { title: '60-Second Format Selector', href: '/guides/format-selector', badge: 'TOOL' },
      { title: 'Project Domain Map (16/16)', href: '/taxonomy' },
      { title: 'Dual-Use / Commercial Rosetta', href: '/rosetta' },
    ],
  },
  {
    title: 'Practitioner Master Guides',
    items: [
      { title: 'All Guides & Playbooks', href: '/guides' },
      { title: 'Canonical Architecture (3.1–3.10)', href: '/guides/canonical-architecture', badge: 'GUIDE' },
      { title: 'SOO vs. SOW vs. PWS', href: '/guides/soo-vs-sow-vs-pws', badge: 'GUIDE' },
      { title: 'WBS & The Golden Thread (881F)', href: '/guides/wbs-golden-thread', badge: 'GUIDE' },
      { title: 'Data Rights, CDRLs & GRID', href: '/guides/data-ip-rights', badge: 'GUIDE' },
      { title: 'MIL-HDBK-245E Playbook', href: '/guides/mil-hdbk-245-playbook', badge: 'GUIDE' },
      { title: 'Red-Team Anti-Patterns', href: '/guides/red-team-checklist', badge: 'GUIDE' },
      { title: 'Atomic Clause Library', href: '/clauses', badge: 'GUIDE' },
      { title: 'Red-Team Teardowns', href: '/teardowns', badge: 'TOOL' },
    ],
  },
  {
    title: 'Templates · Hardware & Systems',
    items: [
      { title: 'Browse All 16 Templates', href: '/templates' },
      { title: 'R&D & Concept Exploration', href: '/templates/rd-concept-exploration', badge: 'SOO' },
      { title: 'Hardware Subsystem Redesign', href: '/templates/hardware-redesign', badge: 'SOO · SOW · PWS' },
      { title: 'System Integration & LRIP', href: '/templates/system-integration-lrip', badge: 'SOW' },
      { title: 'Build-to-Print Manufacturing', href: '/templates/build-to-print-manufacturing', badge: 'SOW' },
    ],
  },
  {
    title: 'Templates · Software, AI & Cyber',
    items: [
      { title: 'Agile Software & DevSecOps', href: '/templates/agile-software-devsecops', badge: 'SOO · PWS' },
      { title: 'Enterprise COTS / DBS Integration', href: '/templates/cots-saas-integration', badge: 'SOW' },
      { title: 'Data & AI/ML Engineering', href: '/templates/ai-ml-engineering', badge: 'PWS' },
      { title: 'Cybersecurity, RMF ATO & SOC', href: '/templates/cybersecurity-rmf-ato', badge: 'PWS' },
    ],
  },
  {
    title: 'Templates · Sustainment & Services',
    items: [
      { title: 'Depot MRO & Sustainment (PBL)', href: '/templates/depot-mro-sustainment', badge: 'PWS' },
      { title: 'IT Managed Services & NOC/SOC', href: '/templates/it-managed-services', badge: 'PWS' },
      { title: 'Logistics, Warehousing & 3PL', href: '/templates/logistics-3pl-supply-chain', badge: 'PWS' },
      { title: 'Engineering & Advisory (SETA)', href: '/templates/engineering-advisory', badge: 'SOW' },
      { title: 'Independent V&V & Certification', href: '/templates/independent-vv-testing', badge: 'SOW' },
      { title: 'Training Curriculum & Delivery', href: '/templates/training-curriculum-delivery', badge: 'PWS' },
      { title: 'A-E Design & Environmental', href: '/templates/ae-design-environmental', badge: 'SOW' },
      { title: 'Design-Build Facility (MILCON)', href: '/templates/design-build-facility', badge: 'SOW' },
    ],
  },
  {
    title: 'Interactive Tools',
    items: [
      { title: 'Golden-Thread Builder (.docx)', href: '/builder', badge: 'TOOL' },
      { title: 'Red-Team Auditor (WS-LINT)', href: '/builder#linter', badge: 'TOOL' },
      { title: 'Bidder RFP Shredder', href: '/builder#shredder', badge: 'TOOL' },
    ],
  },
];

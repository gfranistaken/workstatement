export interface NavItem {
  title: string;
  href: string;
  badge?: 'SOO' | 'SOW' | 'PWS' | 'SOO · SOW · PWS' | 'SOO · PWS' | 'TOOL' | 'GUIDE';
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
  { label: 'Guides', href: '/guides/soo-vs-sow-vs-pws', matchPrefix: ['/guides', '/taxonomy', '/clauses', '/teardowns'] },
  { label: 'Templates', href: '/templates', matchPrefix: ['/templates'] },
  { label: 'WBS & Data', href: '/guides/wbs-golden-thread', matchPrefix: ['/guides/wbs-golden-thread', '/guides/data-ip-rights'] },
  { label: 'Rosetta Stone', href: '/rosetta', matchPrefix: ['/rosetta'] },
  { label: 'Studio & Linter', href: '/builder', matchPrefix: ['/builder'] },
];

export const SIDEBAR_NAV: NavGroup[] = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Overview', href: '/' },
      { title: '60-Second Format Selector', href: '/guides/format-selector', badge: 'TOOL' },
      { title: 'Project Domain Map (16/16)', href: '/taxonomy' },
      { title: 'Gov ↔ Commercial Rosetta Stone', href: '/rosetta' },
    ],
  },
  {
    title: 'Practitioner Master Guides',
    items: [
      { title: 'SOO vs. SOW vs. PWS', href: '/guides/soo-vs-sow-vs-pws', badge: 'GUIDE' },
      { title: 'WBS & The Golden Thread', href: '/guides/wbs-golden-thread', badge: 'GUIDE' },
      { title: 'Data Requirements & IP Rights', href: '/guides/data-ip-rights', badge: 'GUIDE' },
      { title: 'MIL-HDBK-245E Playbook', href: '/guides/mil-hdbk-245-playbook', badge: 'GUIDE' },
      { title: 'Red-Team Anti-Patterns', href: '/guides/red-team-checklist', badge: 'GUIDE' },
      { title: 'Atomic Clause Library', href: '/clauses', badge: 'GUIDE' },
      { title: 'Red-Team Teardowns', href: '/teardowns', badge: 'TOOL' },
    ],
  },
  {
    title: 'Templates · Hardware',
    items: [
      { title: 'Browse All 16 Templates', href: '/templates' },
      { title: 'R&D & Concept Exploration', href: '/templates/rd-concept-exploration', badge: 'SOO' },
      { title: 'Hardware Subsystem Redesign', href: '/templates/hardware-redesign', badge: 'SOO · SOW · PWS' },
      { title: 'System Integration & LRIP', href: '/templates/system-integration-lrip', badge: 'SOW' },
      { title: 'Build-to-Print Manufacturing', href: '/templates/build-to-print-manufacturing', badge: 'SOW' },
    ],
  },
  {
    title: 'Templates · Software & AI',
    items: [
      { title: 'Agile Software & DevSecOps', href: '/templates/agile-software-devsecops', badge: 'SOO · PWS' },
      { title: 'Enterprise COTS / SaaS Integration', href: '/templates/cots-saas-integration', badge: 'SOW' },
      { title: 'Data & AI/ML Engineering', href: '/templates/ai-ml-engineering', badge: 'PWS' },
      { title: 'Cybersecurity, RMF ATO & SOC', href: '/templates/cybersecurity-rmf-ato', badge: 'PWS' },
    ],
  },
  {
    title: 'Templates · Operations & Services',
    items: [
      { title: 'Depot MRO & Sustainment', href: '/templates/depot-mro-sustainment', badge: 'PWS' },
      { title: 'IT Managed Services & NOC/SOC', href: '/templates/it-managed-services', badge: 'PWS' },
      { title: 'Logistics, Warehousing & 3PL', href: '/templates/logistics-3pl-supply-chain', badge: 'PWS' },
      { title: 'Engineering & Advisory (SETA)', href: '/templates/engineering-advisory', badge: 'SOW' },
      { title: 'Independent V&V & Certification', href: '/templates/independent-vv-testing', badge: 'SOW' },
      { title: 'Training Curriculum & Delivery', href: '/templates/training-curriculum-delivery', badge: 'PWS' },
      { title: 'A-E Design & Environmental', href: '/templates/ae-design-environmental', badge: 'SOW' },
      { title: 'Design-Build Facility Mod', href: '/templates/design-build-facility', badge: 'SOW' },
    ],
  },
  {
    title: 'Interactive Tools',
    items: [
      { title: 'Golden-Thread Builder', href: '/builder', badge: 'TOOL' },
      { title: 'Red-Team Auditor (.docx)', href: '/builder#linter', badge: 'TOOL' },
      { title: 'Bidder RFP Shredder', href: '/builder#shredder', badge: 'TOOL' },
    ],
  },
];

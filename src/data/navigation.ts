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
  { label: 'Guides', href: '/guides/soo-vs-sow-vs-pws', matchPrefix: ['/guides', '/taxonomy'] },
  { label: 'Templates', href: '/templates', matchPrefix: ['/templates'] },
  { label: 'WBS & Data', href: '/guides/wbs-golden-thread', matchPrefix: ['/guides/wbs-golden-thread', '/guides/data-ip-rights'] },
  { label: 'Rosetta Stone', href: '/rosetta', matchPrefix: ['/rosetta'] },
  { label: 'Builder & Linter', href: '/builder', matchPrefix: ['/builder'] },
];

export const SIDEBAR_NAV: NavGroup[] = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Overview', href: '/' },
      { title: '60-Second Format Selector', href: '/guides/format-selector', badge: 'TOOL' },
      { title: 'Project Domain Map', href: '/taxonomy' },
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
    ],
  },
  {
    title: 'Templates · Hardware',
    items: [
      { title: 'Browse All Templates', href: '/templates' },
      { title: 'Hardware Subsystem Redesign', href: '/templates/hardware-redesign', badge: 'SOO · SOW · PWS' },
      { title: 'Build-to-Print Manufacturing', href: '/templates/build-to-print-manufacturing', badge: 'SOW' },
    ],
  },
  {
    title: 'Templates · Software & AI',
    items: [
      { title: 'Agile Software & DevSecOps', href: '/templates/agile-software-devsecops', badge: 'SOO · PWS' },
      { title: 'Data & AI/ML Engineering', href: '/templates/ai-ml-engineering', badge: 'PWS' },
    ],
  },
  {
    title: 'Templates · Operations & Services',
    items: [
      { title: 'Depot MRO & Sustainment', href: '/templates/depot-mro-sustainment', badge: 'PWS' },
      { title: 'IT Managed Services & NOC/SOC', href: '/templates/it-managed-services', badge: 'PWS' },
      { title: 'Engineering & Advisory (SETA)', href: '/templates/engineering-advisory', badge: 'SOW' },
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

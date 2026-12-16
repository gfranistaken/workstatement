export interface Archetype {
  code: string;
  name: string;
  categoryId: string;
  govContext: string;
  commercialContext: string;
  bestFormats: ('SOO' | 'SOW' | 'PWS')[];
  templateHref?: string;
  isFlagship?: boolean;
}

export interface TaxonomyCategory {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  archetypes: Archetype[];
}

export const TAXONOMY: TaxonomyCategory[] = [
  {
    id: 'hardware',
    number: 1,
    title: 'Hardware Engineering & Systems Development',
    subtitle: 'R&D prototyping, obsolescence redesign, qualification, and build-to-print manufacturing.',
    archetypes: [
      {
        code: '1.1',
        name: 'Clean-Sheet System Research & Concept Exploration',
        categoryId: 'hardware',
        govContext: 'Pre-Milestone A / Applied R&D / SBIR Phase I–II / BAA',
        commercialContext: 'R&D Feasibility Study, Proof-of-Concept (PoC), White-Space Product Incubation',
        bestFormats: ['SOO', 'SOW'],
        templateHref: '/templates/rd-concept-exploration',
        isFlagship: true,
      },
      {
        code: '1.2',
        name: 'Hardware Subsystem Redesign & Phased Prototyping (Form-Fit-Function)',
        categoryId: 'hardware',
        govContext: 'Milestone A/B, TMRR into EMD, Obsolescence / DMSMS Redesign',
        commercialContext: 'Next-Gen Subsystem Modernization, Obsolete Component Redesign, Stage-Gate Hardware Dev',
        bestFormats: ['SOO', 'SOW', 'PWS'],
        templateHref: '/templates/hardware-redesign',
        isFlagship: true,
      },
      {
        code: '1.3',
        name: 'Full-Scale System Integration, Qualification & LRIP',
        categoryId: 'hardware',
        govContext: 'Milestone B to C, EMD through Low-Rate Initial Production (LRIP)',
        commercialContext: 'New Product Introduction (NPI), DVT / PVT, Pilot Manufacturing',
        bestFormats: ['SOW', 'PWS'],
        templateHref: '/templates/system-integration-lrip',
        isFlagship: true,
      },
      {
        code: '1.4',
        name: 'Full-Rate Manufacturing & Build-to-Print Production',
        categoryId: 'hardware',
        govContext: 'Milestone C / Full-Rate Production (FRP)',
        commercialContext: 'Contract Manufacturing (CM) / OEM Supply Agreement Scope',
        bestFormats: ['SOW', 'PWS'],
        templateHref: '/templates/build-to-print-manufacturing',
        isFlagship: true,
      },
    ],
  },
  {
    id: 'software',
    number: 2,
    title: 'Software, Digital, Data & AI Engineering',
    subtitle: 'Agile DevSecOps, cloud-native builds, COTS/SaaS integration, and production AI/ML.',
    archetypes: [
      {
        code: '2.1',
        name: 'Custom Software & Cloud-Native Application Development (Agile / DevSecOps)',
        categoryId: 'software',
        govContext: 'Software Acquisition Pathway (DoDI 5000.87), Modular Contracting',
        commercialContext: 'SaaS Product Build, Digital Transformation, Agile Pod Engagement',
        bestFormats: ['SOO', 'PWS'],
        templateHref: '/templates/agile-software-devsecops',
        isFlagship: true,
      },
      {
        code: '2.2',
        name: 'Enterprise COTS / SaaS Implementation & Systems Integration',
        categoryId: 'software',
        govContext: 'ERP / CRM / HRMS Modernization',
        commercialContext: 'Enterprise Platform Deployment, API & Legacy System Integration',
        bestFormats: ['SOW', 'PWS'],
        templateHref: '/templates/cots-saas-integration',
        isFlagship: true,
      },
      {
        code: '2.3',
        name: 'Data Engineering, Analytics & AI/ML Model Development',
        categoryId: 'software',
        govContext: 'Enterprise Data Platform, AI/ML Operationalization',
        commercialContext: 'Data Lakehouse Buildout, Predictive Analytics / GenAI Pipeline',
        bestFormats: ['PWS', 'SOO', 'SOW'],
        templateHref: '/templates/ai-ml-engineering',
        isFlagship: true,
      },
      {
        code: '2.4',
        name: 'Cybersecurity Operations, RMF & Compliance Engineering',
        categoryId: 'software',
        govContext: 'Authority to Operate (ATO) / RMF Package, SOC-as-a-Service, Pen Testing',
        commercialContext: 'Managed Detection & Response (MDR), ISO 27001 / SOC 2 Readiness, vCISO',
        bestFormats: ['PWS', 'SOW'],
        templateHref: '/templates/cybersecurity-rmf-ato',
        isFlagship: true,
      },
    ],
  },
  {
    id: 'sustainment',
    number: 3,
    title: 'Sustainment, Operations & Managed Services',
    subtitle: 'Depot MRO, Performance-Based Logistics, IT help desk, NOC/SOC, and 3PL supply chain.',
    archetypes: [
      {
        code: '3.1',
        name: 'Depot Maintenance, Repair & Overhaul (MRO) / Field Sustainment',
        categoryId: 'sustainment',
        govContext: 'Operations & Sustainment (O&S), Performance-Based Logistics (PBL)',
        commercialContext: 'Fleet Maintenance, Field Service Engineering, Warranty & Depot Repair',
        bestFormats: ['PWS'],
        templateHref: '/templates/depot-mro-sustainment',
        isFlagship: true,
      },
      {
        code: '3.2',
        name: 'IT Managed Services, Help Desk & Cloud Operations (NOC / SOC)',
        categoryId: 'sustainment',
        govContext: 'Enterprise IT Operations & Maintenance (O&M)',
        commercialContext: 'Managed Service Provider (MSP) Master Services Agreement (MSA) Exhibit',
        bestFormats: ['PWS'],
        templateHref: '/templates/it-managed-services',
        isFlagship: true,
      },
      {
        code: '3.3',
        name: 'Logistics, Supply Chain, Warehousing & Distribution',
        categoryId: 'sustainment',
        govContext: 'Base Supply, Third-Party Logistics (3PL), PHS&T Management',
        commercialContext: '3PL Fulfillment, Cold-Chain / Hazmat Logistics Scope',
        bestFormats: ['PWS'],
        templateHref: '/templates/logistics-3pl-supply-chain',
        isFlagship: true,
      },
    ],
  },
  {
    id: 'advisory',
    number: 4,
    title: 'Professional, Advisory & Technical Services',
    subtitle: 'SETA / PMO support, independent V&V testing, and technical training programs.',
    archetypes: [
      {
        code: '4.1',
        name: 'Engineering, Advisory & Assistance Services (A&AS / SETA)',
        categoryId: 'advisory',
        govContext: 'SETA (Systems Engineering & Technical Assistance), PMO Support',
        commercialContext: 'Technical Consulting, Staff Augmentation, Fractional Engineering Support',
        bestFormats: ['SOW', 'PWS'],
        templateHref: '/templates/engineering-advisory',
        isFlagship: true,
      },
      {
        code: '4.2',
        name: 'Independent Test, Verification, Validation & Certification',
        categoryId: 'advisory',
        govContext: 'Independent Verification & Validation (IV&V), Environmental/EMI Qualification Lab',
        commercialContext: 'UL / CE / FCC / FAA / FDA Compliance Testing & Certification',
        bestFormats: ['SOW'],
        templateHref: '/templates/independent-vv-testing',
        isFlagship: true,
      },
      {
        code: '4.3',
        name: 'Training Curriculum Development & Delivery',
        categoryId: 'advisory',
        govContext: 'Instructional Systems Design (ISD), Simulator / Operator Training',
        commercialContext: 'Corporate Enablement, Customer Onboarding & Certification Program',
        bestFormats: ['PWS', 'SOW'],
        templateHref: '/templates/training-curriculum-delivery',
        isFlagship: true,
      },
    ],
  },
  {
    id: 'facilities',
    number: 5,
    title: 'Facilities, Infrastructure & Construction',
    subtitle: 'Architect-Engineering design, MILCON, SCIF/cleanroom buildouts, and turnkey EPC.',
    archetypes: [
      {
        code: '5.1',
        name: 'Architect-Engineering (A-E) Design & Environmental Studies',
        categoryId: 'facilities',
        govContext: 'Brooks Act Title I/II Services, NEPA / Environmental Remediation',
        commercialContext: 'Industrial Facility Design, Site Engineering & Permitting',
        bestFormats: ['SOW'],
        templateHref: '/templates/ae-design-environmental',
        isFlagship: true,
      },
      {
        code: '5.2',
        name: 'Design-Build Construction & Facility Modernization',
        categoryId: 'facilities',
        govContext: 'MILCON / Federal Facility Construction, SCIF / Cleanroom Buildout',
        commercialContext: 'Turnkey EPC (Engineering, Procurement, Construction), Lab / Plant Fit-Out',
        bestFormats: ['SOW', 'SOO'],
        templateHref: '/templates/design-build-facility',
        isFlagship: true,
      },
    ],
  },
];

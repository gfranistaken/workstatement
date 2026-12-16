export interface RosettaTerm {
  id: string;
  concept: string;
  category: 'Work Statements' | 'Governance & Roles' | 'WBS & Deliverables' | 'Pricing & Structure' | 'IP & Security';
  govTerm: string;
  commercialTerm: string;
  notes: string;
}

export const ROSETTA_TERMS: RosettaTerm[] = [
  {
    id: 'solicitation',
    concept: 'Solicitation Package',
    category: 'Work Statements',
    govTerm: 'Request for Proposal (RFP) / Solicitation',
    commercialTerm: 'RFP / Request for Quotation (RFQ) / RFS',
    notes: 'The overarching competitive package inviting vendors to propose technical approach, schedule, and price.',
  },
  {
    id: 'soo',
    concept: 'Outcome Solicitation',
    category: 'Work Statements',
    govTerm: 'Statement of Objectives (SOO)',
    commercialTerm: 'Strategic Problem Statement / Solution Brief',
    notes: '2–5 page high-level objectives document; offerors respond with their own proposed SOW/PWS and WBS.',
  },
  {
    id: 'pws',
    concept: 'Outcome Contract Scope',
    category: 'Work Statements',
    govTerm: 'Performance Work Statement (PWS)',
    commercialTerm: 'Outcome SOW + Service Level Agreement (SLA)',
    notes: 'Defines required results and measurable performance standards while leaving execution methods to the vendor.',
  },
  {
    id: 'sow',
    concept: 'Prescriptive Scope',
    category: 'Work Statements',
    govTerm: 'Statement of Work (SOW)',
    commercialTerm: 'Project SOW / Technical Scope Exhibit',
    notes: 'Prescribes specific tasks, stage-gates, engineering reviews, standards, and work packages.',
  },
  {
    id: 'prs',
    concept: 'Metrics & Remedies Table',
    category: 'Governance & Roles',
    govTerm: 'Performance Requirements Summary (PRS)',
    commercialTerm: 'SLA KPI & Service Credit Schedule',
    notes: 'Maps each required outcome to its Acceptable Quality Level (AQL), surveillance method, and financial remedy.',
  },
  {
    id: 'qasp',
    concept: 'Buyer Inspection Plan',
    category: 'Governance & Roles',
    govTerm: 'Quality Assurance Surveillance Plan (QASP)',
    commercialTerm: 'Buyer Governance & Acceptance Audit Plan',
    notes: 'Defines how the buyer verifies vendor performance (automated telemetry, sampling, milestone audits).',
  },
  {
    id: 'buyer-team',
    concept: 'Buyer Project Team',
    category: 'Governance & Roles',
    govTerm: 'Government Program Team (GPT) / PMO',
    commercialTerm: 'Customer Core Team / Sponsor PMO',
    notes: 'The cross-functional engineering, program management, and logistics stakeholders sponsoring the effort.',
  },
  {
    id: 'co',
    concept: 'Contract Authority',
    category: 'Governance & Roles',
    govTerm: 'Contracting Officer (CO / KO)',
    commercialTerm: 'Procurement Lead / Commercial Contracts Manager',
    notes: 'The sole individual legally authorized to bind the buyer, modify scope, or authorize funding changes.',
  },
  {
    id: 'cor',
    concept: 'Technical Oversight',
    category: 'Governance & Roles',
    govTerm: "Contracting Officer's Representative (COR)",
    commercialTerm: 'Technical Project Monitor (TPM) / Product Owner',
    notes: 'Monitors day-to-day technical execution and reviews deliverables without authority to alter contract price or scope.',
  },
  {
    id: 'wbs',
    concept: 'Work Hierarchy',
    category: 'WBS & Deliverables',
    govTerm: 'MIL-STD-881F Work Breakdown Structure (WBS)',
    commercialTerm: 'PMI / ISO 21511 Work Breakdown Structure (WBS / PBS)',
    notes: 'Product-oriented hierarchical decomposition (100% Rule) connecting scope, schedule, cost, and deliverables.',
  },
  {
    id: 'cdrl',
    concept: 'Deliverables Schedule',
    category: 'WBS & Deliverables',
    govTerm: 'Contract Data Requirements List (CDRL / DD Form 1423)',
    commercialTerm: 'Supplier Data Requirements List (SDRL) / Submittal Log',
    notes: 'The authoritative contract table specifying every deliverable, timing, approval authority, and SOW cross-reference.',
  },
  {
    id: 'did',
    concept: 'Data Format Blueprint',
    category: 'WBS & Deliverables',
    govTerm: 'Data Item Description (DID)',
    commercialTerm: 'Deliverable Template / Data Specification',
    notes: 'Defines the exact structure, content, and format of a deliverable (tailored to avoid paper bloat).',
  },
  {
    id: 'clin',
    concept: 'Phased Option Gates',
    category: 'Pricing & Structure',
    govTerm: 'Contract Line Item Number (CLIN) & Option Off-Ramps',
    commercialTerm: 'Stage-Gate Milestones & Termination-for-Convenience Gates',
    notes: 'Severable contractual funding buckets that enable go/no-go decisions between design, prototyping, and production.',
  },
  {
    id: 'gfp',
    concept: 'Buyer-Provided Assets',
    category: 'Pricing & Structure',
    govTerm: 'Government Furnished Property / Equipment / Info (GFP / GFE / GFI)',
    commercialTerm: 'Customer Furnished Property / Equipment / Info (CFP / CFE / CFI)',
    notes: 'Hardware, test rigs, environments, or baseline specifications supplied by the buyer to enable contractor execution.',
  },
  {
    id: 'grid',
    concept: 'IP & Data Ownership Matrix',
    category: 'IP & Security',
    govTerm: 'Government Rights in Data (GRID — Unlimited / GPR / Limited)',
    commercialTerm: 'Background vs. Foreground IP & License Schedule',
    notes: 'Upfront contractual assertion table separating pre-existing vendor IP from newly funded deliverables.',
  },
  {
    id: 'cui',
    concept: 'Sensitive Unclassified Info',
    category: 'IP & Security',
    govTerm: 'Controlled Unclassified Information (CUI) / NIST SP 800-171',
    commercialTerm: 'Confidential / Proprietary Information (NDA + ISO 27001 / SOC 2)',
    notes: 'Information handling, cybersecurity, and marking requirements protecting technical data.',
  },
];

export type ClauseCategory =
  | 'Pathway Overlays'
  | 'Governance & Gates'
  | 'IP, Data & Exit'
  | 'Cyber, AI & Supply Chain'
  | 'Sustainment & Site Risk';

export interface AtomicClause {
  id: string;
  title: string;
  category: ClauseCategory;
  formats: ('SOO' | 'SOW' | 'PWS')[];
  why: string;
  gov: string;
  comm: string;
}

export const CLAUSE_CATEGORIES: ('All' | ClauseCategory)[] = [
  'All',
  'Pathway Overlays',
  'Governance & Gates',
  'IP, Data & Exit',
  'Cyber, AI & Supply Chain',
  'Sustainment & Site Risk',
];

export const ATOMIC_CLAUSES: AtomicClause[] = [
  {
    id: 'review-clock',
    title: 'Bilateral Buyer Deliverable Review Clock (Anti-Delay Shield)',
    category: 'Governance & Gates',
    formats: ['SOW', 'PWS'],
    why: 'Prevents Buyer-Caused Delay & Unabsorbed Overhead claims when an engineering review stalls silently in a COR/TPM inbox.',
    gov: 'For all Deliverables designated Approval ("A") in Exhibit A (CDRL), the Government Program Team shall provide consolidated written approval or specific defect comments within ten (10) business days of receipt (five [5] business days under MTA/OTA/SWP). Where Buyer review delay beyond the review clock demonstrably impacts the IMS critical path (exhausting total float), the Contracting Officer (CO) will execute a bilateral schedule modification (FAR 43.103) extending impacted milestones day-for-day.',
    comm: 'For all Deliverables designated Formal Approval in the Supplier Data Requirements List (SDRL), the Customer Core Team shall provide consolidated written sign-off or actionable defect notes within ten (10) business days of receipt. Any Buyer review overrun beyond ten (10) business days automatically extends dependent downstream milestone dates day-for-day without penalty to Supplier.',
  },
  {
    id: 'mta-decision-gates',
    title: 'MTA PM-Tailored Decision Gates & Legacy Paperwork Waiver (DoDI 5000.80)',
    category: 'Pathway Overlays',
    formats: ['SOO', 'SOW', 'PWS'],
    why: 'Stops MCA bureaucracy (SEMP, IPMDAR, FCA/PCA, 24 CDRLs) from creeping into a 2–5 year Middle Tier of Acquisition rapid prototyping effort.',
    gov: 'Executed under DoDI 5000.80 (Middle Tier of Acquisition), this effort replaces formal MCA milestone reviews (SRR/PDR/CDR/FCA/PCA) with three (3) PM-tailored Decision Gates (Gate 1: Architecture & Open-ICD Lock; Gate 2: Field-Rep Prototype & Safety Release; Gate 3: Operational Utility Demo & Transition TDP). Formal SEMP, DEMP, CMP, IPMDAR, CFSR, and TRPP binders are waived; formal deliverables are capped at seven (7) lean artifacts anchored by a living Data Accession List (DI-MGMT-81453C) and a five (5) business-day Government review clock.',
    comm: 'To preserve rapid prototyping speed, formal waterfall review binders are waived in favor of three (3) executive Stage-Gate Demos (Architecture Lock → Field-Rep Beta → Operational Pilot). Supplier provides continuous read-only access to native CAD/Git repositories in lieu of static monthly reports, and Customer completes all gate reviews within five (5) business days.',
  },
  {
    id: 'ota-4022f-follow-on',
    title: 'OTA § 4022(d) Eligibility, Payable Milestones & § 4022(f) Follow-On Production',
    category: 'Pathway Overlays',
    formats: ['SOO', 'PWS'],
    why: 'Without upfront competitive solicitation language and explicit prototype completion criteria, you legally lose the ability to award sole-source follow-on production under 10 U.S.C. § 4022(f).',
    gov: 'Non-FAR Prototype OTA (10 U.S.C. § 4022): This Agreement is not subject to the FAR or DFARS; only the Agreements Officer (AO) may modify scope, Payable Milestones, or price. Performer affirms § 4022(d) eligibility (NTDC/nonprofit significant participation, small business/NTDC, or ≥1/3 non-Federal cost share). Because this prototype was competitively solicited, written AO/AOR acceptance of the final Payable Milestone constitutes successful prototype completion under 10 U.S.C. § 4022(f), establishing legal eligibility for non-competitive award of a Follow-On Production OTA or FAR contract up to [Qty: X units / $Y ceiling].',
    comm: 'Pilot-to-Enterprise Scale Clause: Payment is tied strictly to objective Fixed-Price Payable Milestones verified within five (5) business days of demo completion. Upon Customer written acceptance of the final Pilot Milestone, Customer holds a pre-negotiated option to execute a sole-source Enterprise Production / Rollout Agreement up to [Qty: X / $Y ceiling] at the unit-price bands locked in Exhibit B without re-bidding.',
  },
  {
    id: 'mosa-icd',
    title: 'MOSA Open-ICD & Anti-IP-Lock-In Boundary (10 U.S.C. § 4401)',
    category: 'IP, Data & Exit',
    formats: ['SOO', 'SOW', 'PWS'],
    why: 'Separates vendor proprietary internals ("secret sauce") from open Form-Fit-Function interfaces so the Buyer can re-compete sustainment or swap modules in Year 3.',
    gov: 'The Contractor shall segregate proprietary Background/Limited Rights designs at the lowest practicable subassembly level and deliver all external mechanical, electrical, thermal, and software Interface Control Documents (ICDs, DI-SESS-81248B) with Unlimited Rights (DFARS 252.227-7013). Pre-award Government Rights in Data (GRID) assertions shall be submitted per DFARS 252.227-7017 prior to award; post-award additions require written CO approval for inadvertent omissions prior to delivery.',
    comm: 'Supplier retains ownership of pre-existing Background IP isolated at the internal module level, provided that all external Form-Fit-Function mechanical, electrical, and API Interface Specifications are delivered as Buyer-owned Foreground IP (or perpetual, royalty-free, transferable license) sufficient to enable third-party integration and competitive follow-on procurement.',
  },
  {
    id: 'xaas-output-sovereignty',
    title: 'XaaS Output Data Sovereignty & Zero-Ransom 60-Day Exit Portability',
    category: 'IP, Data & Exit',
    formats: ['PWS'],
    why: 'Prevents cloud, SATCOM, ISR, or SaaS vendors from holding your historical operational data hostage or training external models on your tasking metadata.',
    gov: 'Output Ownership & Exit Portability: Zero Government-Furnished Property transfers under this contract; Contractor retains ownership of its underlying commercial fleet/platform (FAR 12.211 / DFARS 252.227-7015). The Government owns (with perpetual Unlimited Rights) 100% of generated mission outputs, tasking metadata, and derived analytics, and strictly prohibits resale or external AI training on Buyer data. Upon expiration or termination, Contractor shall support a 60-day Exit Window exporting 100% of Buyer outputs in non-proprietary open formats at zero egress/ransom fee, followed by certified NIST SP 800-88 purge prior to final invoice release.',
    comm: 'Data Ownership & Zero-Ransom Exit: Supplier retains ownership of its commercial platform and fleet. Customer owns 100% of generated telemetry, outputs, and tasking metadata, which Supplier shall never resell or use to train external models. Upon termination, Supplier shall provide a 60-day exit window exporting all Customer data in open formats (CSV/Parquet/JSON) with zero egress penalties, followed by certified cryptographic deletion.',
  },
  {
    id: 'ai-zero-training',
    title: 'AI / LLM Data Sovereignty & Zero-External-Training Mandate',
    category: 'Cyber, AI & Supply Chain',
    formats: ['PWS', 'SOW'],
    why: 'Blocks vendors from leaking proprietary/mission prompts, fine-tuning weights, or RAG corpora into commercial foundation model training pools.',
    gov: 'Zero-External-Training Mandate: All Government Furnished Information (GFI), operational prompts, telemetry logs, embeddings, and fine-tuned model weights produced under this contract remain the exclusive property of the Government. The Contractor shall enforce technical tenant isolation prohibiting any ingestion, caching, or secondary training of external commercial foundation models.',
    comm: 'Data Sovereignty & Zero-Training Clause: All Customer datasets, prompts, RAG indices, and fine-tuned weights remain Customer Confidential Property. Supplier shall guarantee zero-data-retention API endpoints and contractual/technical isolation prohibiting use of Customer inputs or outputs to train or improve any shared or third-party AI model.',
  },
  {
    id: 'ndaa-848-foci',
    title: 'NDAA § 848 / § 889 FOCI-Free Supply Chain & Signed Firmware Gate',
    category: 'Cyber, AI & Supply Chain',
    formats: ['SOW', 'PWS'],
    why: 'Prevents foreign-adversary flight controllers, radios, batteries, optics, or unsigned firmware from grounding unmanned systems or fielded electronics.',
    gov: 'Supply-Chain Integrity & FOCI Ban: The Contractor shall maintain zero (0) NDAA Section 848 / Section 889 / Blue UAS prohibited adversary-origin components across flight controllers, radios, batteries, gimbals, optics, and edge processors, documented in a living FOCI-Free BOM and CycloneDX SBOM/AIBOM (DI-SCRE-82505 / DI-MGMT-82256A). All firmware and OTA updates shall be cryptographically signed; discovery of any prohibited or counterfeit part triggers immediate quarantine and full hardware replacement at Contractor expense.',
    comm: 'Restricted Origin & Signed Firmware Mandate: Supplier certifies zero sanctioned or prohibited country-of-origin critical electronics (compute SoCs, RF transceivers, batteries, optics) in the delivered BOM, backed by a living SBOM and authorized-distributor traceability. All field firmware updates must be cryptographically signed with automated rollback protection; non-compliant parts are replaced at Supplier sole expense.',
  },
  {
    id: 'agile-dod',
    title: 'Contractual Agile Definition of Done (DoD) & Continuous ATO',
    category: 'Governance & Gates',
    formats: ['PWS'],
    why: 'Stops "90% done" sprint theater by tying acceptance and invoicing to automated CI/CD, security, and SBOM gates rather than subjective slide decks.',
    gov: 'A User Story or software increment is contractually accepted ("Done") only when: (1) source code and IaC are merged to the Government-owned Git repository; (2) automated unit/integration test coverage is ≥80% with 100% passing; (3) SAST/DAST and container scans show zero (0) unresolved Critical/High or CISA KEV vulnerabilities; (4) CycloneDX SBOM and living OSCAL security evidence are published; and (5) the increment is deployed to staging/production with COR acceptance.',
    comm: 'A Sprint Increment achieves Contractual Acceptance only when: (1) code and IaC are committed to Customer’s Git repository; (2) automated test suite passes at ≥80% coverage; (3) automated security scanning reports zero (0) Critical/High CVEs; (4) updated API documentation and SBOM are generated in CI/CD; and (5) Customer Product Owner verifies acceptance criteria in staging.',
  },
  {
    id: 'living-repo',
    title: 'Living Repository Deliverables (Replacing Paper CDRL Bloat)',
    category: 'IP, Data & Exit',
    formats: ['PWS', 'SOW'],
    why: 'Eliminates 20–40% vendor bid inflation spent formatting static monthly PDF reports that nobody reads.',
    gov: 'In lieu of static monthly PDF reports, the Contractor shall provide continuous, read-only Government access to live project repositories (Git, Jira/Azure DevOps, CI/CD telemetry, and Data Accession List per DI-MGMT-81453C). Formal CDRL submittals shall be limited to milestone baseline snapshots and statutory financial/safety artifacts explicitly listed in Exhibit A.',
    comm: 'To eliminate administrative overhead, Supplier shall provide Customer Core Team continuous direct access to live delivery tooling (Git, Jira/Linear, CI/CD dashboards, and automated test telemetry) as the authoritative source of status truth, replacing static weekly/monthly PDF status decks.',
  },
  {
    id: 'anti-kitchen-sink',
    title: 'Anti-"Kitchen Sink" Section 2.0 Standards Precedence Clause',
    category: 'Governance & Gates',
    formats: ['SOW', 'PWS'],
    why: 'Prevents vendors from pricing compliance with 5,000 pages of irrelevant MIL-STD/ISO clauses accidentally dumped into Section 2.0.',
    gov: 'Documents listed in Section 2.0 are mandatory ONLY to the exact section, method, or tailoring explicitly invoked in Section 3.0. All other portions of referenced MIL-STDs, handbooks, and industry standards are provided for engineering guidance only and shall not be construed as binding contractual requirements.',
    comm: 'Industry standards listed in Section 2.0 apply solely to the specific sections and compliance controls explicitly referenced in Section 3.0. General reference to a standard does not obligate Supplier to certify against unreferenced clauses.',
  },
  {
    id: 'found-on-arrival',
    title: 'Host Platform Bailment & "Found-on-Arrival" Defect Boundary',
    category: 'Sustainment & Site Risk',
    formats: ['SOW', 'PWS'],
    why: 'Prevents massive change-order disputes when retrofitting operational aircraft, vessels, vehicles, or factories whose actual wiring/structure differs from old drawings.',
    gov: 'Bailment & Found-on-Arrival Boundary: Government-furnished host assets inducted for KITPROOF or fleet modification are governed by Section J Bailment (and DFARS 252.228-7001 Ground & Flight Risk Clause for aircraft). Contractor shall execute a joint Pre-Induction Host Condition Inspection within 48 hours of arrival. Pre-existing host corrosion, undocumented wiring drift, or unserviceable host systems discovered upon induction are excluded from FFP modification scope and shall be reported immediately to the CO for Government repair or bilateral Over-and-Above authorization.',
    comm: 'Pre-Existing Asset Defect Boundary: Supplier shall conduct a joint Pre-Induction Inspection within 48 hours of receiving Customer fleet/site assets for retrofit. Pre-existing structural damage, undocumented wiring modifications, or non-functional host equipment discovered on arrival are excluded from Fixed-Price retrofit scope and require written Customer Change Order approval before remediation.',
  },
  {
    id: 'space-ooc-holdback',
    title: 'Space On-Orbit Checkout (OOC) 20% Holdback & Orbital Debris Disposal',
    category: 'Governance & Gates',
    formats: ['PWS', 'SOW'],
    why: 'Aligns commercial-derived space contractors to actual on-orbit mission performance without paying for heavyweight Class-A paperwork.',
    gov: 'On-Orbit Performance Holdback & Debris Mitigation: Twenty percent (20%) of total contract price is withheld as the final On-Orbit Checkout (OOC) Payable Milestone, released strictly upon verified post-LEOP attainment of 100% Attachment 1 Threshold mission metrics across ≥90% of launched vehicles (pro-rated or forfeited for dead-on-arrival vehicles). Prior to LRR - 90 days, Contractor shall deliver a compliant DoDI 3100.12 Orbital Debris Assessment Report (ODAR) verifying passivation and ≤5-year LEO post-mission disposal.',
    comm: 'Post-Launch Acceptance Holdback & Disposal: Twenty percent (20%) of total agreement value is held back until successful On-Orbit Commissioning verifies 100% threshold link and payload performance (pro-rated for non-operational units). Supplier shall maintain full regulatory compliance (FCC/NOAA) and active end-of-life de-orbit propellant margin (≤5 years in LEO).',
  },
  {
    id: 'cls-pbl-availability',
    title: 'CLS / PBL Fleet Availability (Ao/FMC) & Battle-Damage Exclusion',
    category: 'Sustainment & Site Risk',
    formats: ['PWS'],
    why: 'Flips sustainment incentives from paying per broken part to rewarding higher fleet uptime, while cleanly carving out combat/mishap damage.',
    gov: 'Outcome-Aligned Fleet Availability: Monthly payment is tied to achieving Fleet Operational Availability (Ao ≥90.0%), Fully Mission Capable (FMC ≥85.0%), Requisition Fill Rate ≥95.0%, and Cannibalization ≤2.0% within a ±15% annual operating-hour corridor. Battle damage, Government-caused mishaps, and unprogrammed surge optempo exceeding +15% are excluded from availability decrements and executed via bilateral Over-and-Above (DFARS 252.217-7028) authorization.',
    comm: 'Fleet Uptime & Exclusion Boundary: Monthly service fees are tied to achieving Fleet Uptime ≥90.0%, Spares Fill Rate ≥95.0%, and cannibalization ≤2.0% within ±15% of baseline operating hours. Customer operator accidents, force majeure damage, and surge utilization exceeding +15% are excluded from SLA credits and billed via pre-approved Over-and-Above rates.',
  },
  {
    id: 'ber-oa',
    title: 'Depot MRO Beyond Economical Repair (BER) & Over-and-Above Gate',
    category: 'Sustainment & Site Risk',
    formats: ['PWS', 'SOW'],
    why: 'Prevents runaway T&M repair bills on damaged inductions by enforcing a hard 65% BER threshold and Contracting Officer authorization gate.',
    gov: 'If incoming teardown reveals damage exceeding 65% of current replacement value (Beyond Economical Repair) or non-standard Over-and-Above (O&A) effort, the Contractor shall halt work within five (5) business days of induction and submit a Firm-Fixed-Price O&A / BER Disposition Report (DLV-02). No O&A work shall proceed without written Contracting Officer (CO) authorization.',
    comm: 'If diagnostic teardown identifies repair costs exceeding 65% of replacement unit value (BER) or out-of-scope damage, Supplier shall pause repair within five (5) business days and submit an itemized Over-and-Above quote for Procurement Lead approval. Unapproved out-of-scope repairs are performed at Supplier’s sole expense.',
  },
  {
    id: 'clean-room-re',
    title: 'Clean-Room Reverse Engineering IP & Non-Destructive Sample Gate',
    category: 'IP, Data & Exit',
    formats: ['SOW'],
    why: 'Protects scarce legacy Golden Samples from unauthorized destruction and ensures newly recreated Level-3 TDPs withstand OEM trade-secret challenges.',
    gov: 'Golden-Sample Protection & Clean-Room Provenance: Contractor shall complete non-destructive metrology (3D CMM/CT scan) and functional characterization before requesting written CO/ESA Teardown Authorization; zero destructive sectioning or chemical stripping may occur without written approval. Contractor shall document clean-room engineering provenance in the DAL proving zero unauthorized use of restricted OEM proprietary drawings (10 U.S.C. § 3771) and deliver the prove-out verified MIL-STD-31000C Level-3 TDP (DI-SESS-81000F) with 100% Unlimited Rights.',
    comm: 'Sample Protection & Lawful Reverse Engineering: Supplier shall complete non-destructive 3D scanning and baseline testing prior to requesting written Customer approval for any destructive material assay. Supplier warrants independent clean-room engineering documentation free of third-party trade-secret misappropriation and assigns 100% ownership of the final verified manufacturing drawings to Customer.',
  },
  {
    id: 'non-personal-oci',
    title: 'Non-Personal Services & Organizational Conflict of Interest (OCI) Firewall',
    category: 'Governance & Gates',
    formats: ['SOW'],
    why: 'Protects advisory contracts from illegal personal-services conversion and disqualifies advisory firms from unfairly bidding prime hardware/software work.',
    gov: 'This effort is strictly a Non-Personal Services contract (FAR 37.104). Contractor personnel shall not perform inherently governmental functions, direct Government employees, or obligate funds. The Contractor and its affiliates shall execute an Organizational Conflict of Interest (OCI) firewall (FAR Subpart 9.5) barring participation as a prime or subcontractor on hardware/software competitions supported under this SOW through contract award of those follow-on acquisitions.',
    comm: 'Consultant operates strictly as an independent advisor without authority to bind Customer, direct Customer employees, or approve vendor invoices. Consultant shall maintain an ethical firewall and disclose any commercial partnerships or reseller incentives with vendors evaluated under this engagement.',
  },
  {
    id: 'fms-security-cooperation',
    title: 'Foreign Military Sales (FMS) & Export-Releasable Baseline Overlay',
    category: 'Pathway Overlays',
    formats: ['SOW', 'PWS'],
    why: 'Prevents export-license schedule blowups and accidental release of U.S.-only crypto, EW, or Anti-Tamper baselines on allied/international programs.',
    gov: 'Foreign Military Sales (FMS) Overlay: All tasks, WBS elements, and CDRLs under this effort shall trace directly to DSCA Letter of Offer and Acceptance (LOA) Case [Case-ID]. The Contractor shall segregate U.S.-only classified/COMSEC/EW baselines from Foreign-Releasable configurations in accordance with DoDI 5200.39 (Anti-Tamper) and the Program Security Classification Guide. Export licensing (ITAR 22 CFR 120–130 / TAA / DSP-5 or EAR) shall be submitted ≥120 days prior to foreign-national technical exchange; Government/State Dept license delays beyond standard processing clocks adjust affected milestones day-for-day. Pricing and non-recurring cost recoupment follow DFARS Subpart 225.73.',
    comm: 'International Export & Localization Overlay: Supplier shall segregate restricted domestic-only encryption/export-controlled modules from international-releasable product configurations prior to shipment. Supplier shall file required export licenses (ITAR/EAR/dual-use) at least ninety (90) days prior to cross-border data or hardware transfer; documented government export-licensing delays outside Supplier’s control adjust affected delivery dates day-for-day.',
  },
  {
    id: 'sbir-phase-iii',
    title: 'SBIR / STTR Phase III Sole-Source Transition & 20-Year Data Rights',
    category: 'Pathway Overlays',
    formats: ['SOW', 'PWS'],
    why: 'Preserves statutory 20-year SBIR Data Rights (DFARS 252.227-7018) instead of accidentally overwriting them with standard Unlimited-Rights GRID boilerplate.',
    gov: 'SBIR / STTR Phase III Transition (15 U.S.C. § 638(r)): This contract is awarded as a Phase III follow-on deriving from, extending, or completing technology developed under competitive SBIR/STTR Phase I/II Award [Contract #], satisfying statutory competition requirements without further solicitation. Technical data and computer software generated under this Phase III effort are governed by DFARS 252.227-7018 (20-year SBIR Data Rights Protection Period from award) rather than standard DFARS 252.227-7013/-7014 Unlimited Rights defaults; external host-platform Open Interface Control Documents (ICDs) remain deliverable with Government Purpose / Unlimited Rights solely to the extent required for Program-of-Record integration.',
    comm: 'Commercial Spin-Out / Venture IP Transition Overlay: Pre-existing startup/innovator technology matured during prior seed or pilot phases remains Supplier Background IP under a 20-year commercial exclusivity / non-disclosure protection window. Customer receives a perpetual internal-use license to deployed deliverables plus open external integration APIs without acquiring rights to transfer Supplier’s core algorithms to competing vendors.',
  },
  {
    id: 'subcontractor-flowdown',
    title: 'Prime-to-Subcontractor Flow-Down & Buffered SDRL Overlay',
    category: 'Pathway Overlays',
    formats: ['SOW', 'PWS'],
    why: 'Adapts any Prime Government work statement into a clean Tier-1 Subcontract SOW—fixing privity errors, filtering unnecessary FAR flow-downs, and buffering SDRL dates.',
    gov: 'Subcontract Privity & Flow-Down Overlay: All references to "Contracting Officer (CO)" and "Government" in flowed-down technical specifications mean Prime Contractor’s Subcontract Manager and Technical Lead; Subcontractor shall not take technical or scope direction directly from the U.S. Government customer. Mandatory statutory flow-downs apply strictly per Section H (incorporating FAR 52.244-6 commercial-item exemptions where Subcontractor delivers a Commercial Product/Service). All Subcontractor Data Requirements List (SDRL) due dates are buffered five (5) business days ahead of Prime’s upstream Government CDRL dates (T-15d vs. T-10d). Subcontractor may submit proprietary Background IP assertions directly to the Government CO in sealed form per DFARS 252.227-7017 to protect trade secrets from the Prime.',
    comm: 'Tier-1 Supplier Flow-Down Overlay: Supplier takes contractual direction exclusively from Prime Buyer’s Procurement Lead and shall not accept scope changes directly from the End Customer. All Supplier Deliverable (SDRL) due dates are scheduled five (5) business days ahead of Prime Buyer’s End-Customer milestones to allow integration review. End-Customer witness access and warranty remedies flow down back-to-back solely for Supplier’s delivered subsystem.',
  },
  {
    id: 'idiq-cso-wrapper',
    title: 'Multi-Award IDIQ Base SOW + Task Order PWS & CSO Ordering Wrapper',
    category: 'Pathway Overlays',
    formats: ['SOO', 'SOW', 'PWS'],
    why: 'Eliminates redundant boilerplate across Multi-Award IDIQs and Commercial Solutions Openings (CSOs) by separating Base-level governance from Task-Order PRS metrics.',
    gov: 'IDIQ / CSO Ordering Architecture: This Base IDIQ Statement of Work establishes ceiling scope domains, security/CUI baselines, labor/rate ceilings, and overarching program governance. Specific technical deliverables, WBS elements, Performance Requirements Summary (PRS) AQLs, and Period of Performance are defined strictly at the individual Task Order (TO) PWS level; in the event of conflict, the Task Order PWS governs mission scope while the Base IDIQ governs overarching terms. (For 10 U.S.C. § 3458 / DFARS 212.70 Commercial Solutions Openings [CSOs], competitively selected Solution Briefs award directly as FAR Part 12 commercial-item Task Orders or OTAs).',
    comm: 'MSA / Framework Ordering Architecture: This Master Statement of Work establishes overarching engineering standards, security controls, IP terms, and rate caps. Specific project milestones, acceptance criteria, SLA credits, and pricing are governed by individual signed Project Orders (SOW Exhibits) referencing this Framework; Project Orders take precedence for project-specific deliverables and schedules.',
  },
];

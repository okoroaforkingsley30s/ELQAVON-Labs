export const INSIGHT_ARTICLES = [
  {
    slug: 'image-provenance-vs-ai-detection',
    title: 'Image Provenance and AI Detection Answer Different Questions',
    category: 'Technical explainer',
    description: 'A practical explanation of image provenance, metadata and forensic signals—and why none alone proves that an image is AI-generated.',
    productSlugs: ['elqavon-ai'],
    introduction: 'When an image is disputed, teams often ask one short question: “Is this AI-generated?” Evidence systems usually answer several narrower questions instead. Keeping those questions separate prevents a technical observation from being overstated as a conclusion.',
    sections: [
      { heading: 'What provenance can tell you', paragraphs: ['A provenance manifest can record assertions about an asset and may include cryptographic signatures. A verifier can report whether a manifest is present and whether a signature validates under the checks it performs. That result does not by itself prove that every assertion is true, that a signer is trustworthy, or that the image has not been edited outside the recorded chain.'] },
      { heading: 'What metadata and forensics can tell you', paragraphs: ['Metadata readers can report fields that are present, absent or malformed. Format-specific forensic checks can identify technical patterns that deserve review. Metadata may be removed or changed, and forensic signals can be inconclusive or have benign explanations. Evidence should retain its source and limitations.'] },
      { heading: 'What an AI detector would need', paragraphs: ['A classifier needs representative datasets, documented evaluation, defined supported inputs and carefully measured error rates. Provenance and forensic workflows can provide useful evidence for reviewers, but they are different from a statistical classifier and should not be described as one.'] },
      { heading: 'A careful review workflow', paragraphs: ['Preserve the original file and its context. Record how the file was acquired. Examine provenance, metadata and applicable forensic observations separately. Seek independent corroboration, and use “inconclusive” when the evidence cannot support a stronger conclusion.'] },
    ],
    takeaway: 'Provenance, metadata, forensic observations and AI classification are distinct evidence types. None should be described as proof without an appropriate, tested basis.',
    faqs: [
      { question: 'Does metadata identify who created an image?', answer: 'Metadata can contain creator or tool fields, but those fields may be absent, changed or inaccurate. Treat them as evidence to review alongside file origin and other corroborating information.' },
      { question: 'Can provenance or forensic observations prove that an image was AI-generated?', answer: 'No single provenance, metadata or forensic observation should be presented as proof of origin. Findings may be incomplete or inconclusive and need context.' },
    ],
  },
  {
    slug: 'offline-pos-pilot-checklist',
    title: 'A Practical Checklist for Evaluating Offline POS Workflows',
    category: 'Product guide',
    description: 'Questions to test for local transactions, stock changes, payment status, receipt handling and recovery before a POS system is used in a live store.',
    productSlugs: ['mbi-elqavon-pos', 'elqavon-erp'],
    introduction: '“Offline support” can refer to an app shell loading without a network, transactions being saved locally, or records being synchronized safely after reconnection. Those are different capabilities and should be tested separately before a retailer depends on them.',
    sections: [
      { heading: 'Separate local save from remote delivery', paragraphs: ['Ask the vendor to show whether a sale is only stored on one browser or device, queued for later delivery, or acknowledged by a server. A visible “saved” message must say which of those states occurred. Test restart and reconnection without assuming that a queued event reached another store.'] },
      { heading: 'Test the hard cases', paragraphs: ['Use a controlled environment to simulate a dropped connection during checkout, a repeated submit after a timeout, a device restart, and two registers changing the same stock item. Confirm whether the system deduplicates events and how it surfaces conflicts. Never run a pilot with live funds or customer records until the operating controls are approved.'] },
      { heading: 'Verify device and payment boundaries', paragraphs: ['List exact terminal, scanner, printer and customer-display models. Confirm which integrations are real, which are mocked and who supports them. A receipt preview or simulated cash transaction does not establish payment-terminal, card, refund or hardware compatibility.'] },
      { heading: 'Keep reconciliation visible', paragraphs: ['Agree how sales, inventory movements, refunds, cash differences and pending events are reviewed. Preserve identifiers, timestamps and operator attribution so that a supervisor can reconcile what happened after a service interruption.'] },
    ],
    takeaway: 'Test the full offline and recovery path with synthetic data. Local persistence, server synchronization and payment processing are separate claims.',
    faqs: [
      { question: 'Is an app that opens offline the same as an offline POS?', answer: 'No. Opening the interface, saving a local sale, synchronizing records later and processing payments are separate behaviors that should be tested independently.' },
      { question: 'Should a pilot use real sales and customer data?', answer: 'Use synthetic records and a controlled environment until the system, devices, security controls and operating procedures are approved for live work.' },
    ],
  },
  {
    slug: 'remote-monitoring-vs-control',
    title: 'Remote Monitoring Is Not the Same as Remote Control',
    category: 'Industry insight',
    description: 'How to set safe boundaries between telemetry, alarms, simulated data and commands in industrial monitoring projects.',
    productSlugs: ['elqavon-rms'],
    introduction: 'An industrial dashboard may show data without being allowed to change the equipment that produced it. Buyers should treat monitoring and control as separate capabilities because they involve different operational and safety responsibilities.',
    sections: [
      { heading: 'Establish data provenance first', paragraphs: ['A reading should identify its equipment, site, unit, source, event time, receive time, quality and adapter version. Simulated, replayed or historical observations should remain visibly distinct from fresh live measurements. Otherwise an operator may confuse a test value with a current plant condition.'] },
      { heading: 'Design alarm lifecycle and permissions', paragraphs: ['Define what creates an alarm, how acknowledgement and recovery work, and which role may perform each action. Historical backfill should not silently trigger live automation. Keep an audit record of consequential operator actions.'] },
      { heading: 'Gate commands independently', paragraphs: ['A control path should define approved targets, authorization, command expiry, duplicate handling, audit records and independent feedback. It should also respect equipment interlocks and fail safely when telemetry is stale. Discuss these operating and safety requirements with equipment vendors and project stakeholders before selecting a control approach.'] },
      { heading: 'Apply the boundary to a project scope', paragraphs: ['Before procurement, document the exact equipment, signals, freshness rules, alarm owners, access controls and fallback procedures. If command functionality is needed, define a separate safety and acceptance review instead of assuming that monitoring software may control equipment.'] },
    ],
    takeaway: 'Treat telemetry, alarms, automation and physical commands as separate release gates, and keep simulation data visibly labeled.',
    faqs: [
      { question: 'Does a monitoring dashboard automatically support remote control?', answer: 'No. Monitoring readings and issuing equipment commands are distinct capabilities with different authorization, safety, audit and acceptance requirements.' },
      { question: 'What should a telemetry record include?', answer: 'At minimum, teams should agree on the equipment and signal identity, units, source, observation and receive times, quality, and whether the value is simulated or current.' },
    ],
  },
  {
    slug: 'enterprise-integration-discovery-questions',
    title: 'Eight Questions to Ask Before an Enterprise Integration Project',
    category: 'Technology guide',
    description: 'A discovery framework for system ownership, data contracts, security, operations and acceptance criteria in enterprise integration work.',
    productSlugs: ['custom-solutions', 'elqavon-erp', 'elqavon-crm'],
    introduction: 'An integration proposal is more useful when it starts from the business process and the systems that own its data. These questions help buyers and delivery teams expose assumptions before choosing connectors or estimating work.',
    sections: [
      { heading: 'Clarify the outcome and owners', paragraphs: ['Which user problem must change? Who owns the workflow, and who accepts the delivered result? What measurable evidence will show that the work is complete without promising a business outcome the system cannot control?'] },
      { heading: 'Map data and interfaces', paragraphs: ['Which system is authoritative for each record? What identifiers, formats, event ordering and error responses exist? Are vendor APIs documented and licensed for this use? How are duplicates, retries and partial failures reconciled?'] },
      { heading: 'Resolve security and operations', paragraphs: ['Who issues and rotates credentials? Which identity and role model applies? What data may leave a system, where can it be processed, and how long should logs remain? Who monitors the integration and responds to incidents?'] },
      { heading: 'Agree scope before a quote', paragraphs: ['Record assumptions, exclusions, environment access, migration needs, test data, performance targets, training, support and acceptance tests. Confirm the implementation plan and price in a written proposal after discovery.'] },
    ],
    takeaway: 'A reliable integration starts with data ownership, failure behavior, security responsibilities and testable acceptance criteria—not a connector list.',
    faqs: [
      { question: 'What should be clarified before selecting an integration?', answer: 'Identify the business outcome, systems and data owners, interfaces, error behavior, access requirements, operational responsibilities and acceptance evidence.' },
      { question: 'When can project price and timing be estimated?', answer: 'A useful estimate depends on scope, dependencies, environments, migration needs and acceptance requirements. Confirm these before agreeing commercial terms.' },
    ],
  },
];

export const INSIGHT_BY_SLUG = Object.fromEntries(INSIGHT_ARTICLES.map(article => [article.slug, article]));

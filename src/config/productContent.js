const sharedFaqs = [
  { question: 'How is deployment scoped?', answer: 'Deployment options depend on the product, operating environment, security requirements and existing systems. Contact ELQAVON to discuss your requirements and the available approach.' },
  { question: 'Can the solution be customized?', answer: 'Customization can be discussed after ELQAVON understands your workflows, users, systems and acceptance requirements.' },
  { question: 'Which integrations are available?', answer: 'Supported integrations depend on the product and project scope. Share the systems you need to connect so ELQAVON can confirm fit.' },
  { question: 'How long does implementation take?', answer: 'Timing depends on scope, dependencies, procurement and acceptance requirements. ELQAVON can provide a schedule after reviewing the project.' },
  { question: 'How can I request pricing or support information?', answer: 'Use Request a Quote or Contact Sales. ELQAVON can discuss commercial terms, deployment and support arrangements for your needs.' },
];

const create = (overview, purpose, features, benefits, workflow, industries, technical, faqs = []) => ({
  overview, purpose, features, benefits, workflow, industries, technical, faqs: [...faqs, ...sharedFaqs], resources: [],
  resourcePrompt: 'Ask ELQAVON for the current catalogue, brochure or technical information relevant to your enquiry.',
  availability: 'Contact ELQAVON to discuss current availability and deployment options.',
});

export const PRODUCT_CONTENT_BY_SLUG = {
  'elqavon-vpn': create(
    'ELQAVON VPN is a privacy-focused connectivity solution for people and organizations that need a straightforward way to protect network connections.',
    'The solution is designed to help organizations assess secure remote connectivity, user access and network requirements through one clear conversation.',
    ['Privacy-focused connection planning for individual and business use.', 'Connection and account experiences can be scoped around the devices and access policies required by your organization.', 'Network, privacy and support requirements are reviewed as part of deployment planning.'],
    ['Give users a clearer path to discuss remote connectivity requirements.', 'Align access decisions with organizational device and security policies.', 'Evaluate privacy, usability and support needs before choosing a deployment approach.'],
    ['Describe users, devices, locations and the network access problem.', 'Review privacy, platform, policy and support requirements with ELQAVON.', 'Agree a suitable solution scope and deployment approach before implementation.'],
    ['Enterprise and corporate organizations', 'Government and public sector'],
    ['Supported operating systems, regions, network behavior and deployment options are confirmed for the proposed scope.', 'Security controls and privacy commitments should be reviewed against your organization’s requirements before adoption.'],
    [{ question: 'Can ELQAVON VPN support our workforce and devices?', answer: 'Tell ELQAVON which users, operating systems, devices and access policies are involved so the team can confirm product fit and availability.' }, { question: 'Does the solution guarantee anonymity or prevent every security threat?', answer: 'No connectivity product can promise complete anonymity or eliminate every threat. Ask ELQAVON for the security and privacy controls applicable to the deployment being discussed.' }],
  ),
  'elqavon-ai': create(
    'ELQAVON AI brings evidence-oriented image provenance, metadata review and technical image analysis into a structured workflow for teams evaluating digital media.',
    'The solution helps reviewers examine available evidence about an image and keep provenance records, metadata observations and technical analysis distinct. Its results support careful review rather than an unsupported certainty claim.',
    ['Image input validation and evidence extraction workflows.', 'Review of available metadata and provenance information.', 'Technical image observations for supported formats.', 'Evidence presentation that preserves distinct result types and inconclusive outcomes.'],
    ['Organize image evidence for a more consistent review.', 'Make available provenance and metadata easier to assess alongside technical observations.', 'Support responsible decisions by keeping evidence limits visible.'],
    ['Provide an image through the agreed review workflow.', 'Inspect the available provenance, metadata and applicable technical observations.', 'Review the evidence in context and decide whether additional corroboration is needed.'],
    ['Government and public sector', 'Education', 'Enterprise and corporate organizations'],
    ['The image formats, evidence sources, deployment environment and data-handling model are confirmed for each proposed engagement.', 'Results should be interpreted with context; an evidence observation is not, on its own, a conclusion about authorship or how an image was created.'],
    [{ question: 'Does ELQAVON AI prove that an image is AI-generated?', answer: 'The solution supports review of provenance, metadata and technical image observations. These evidence types do not by themselves prove AI generation or human authorship.' }, { question: 'Can our team review image evidence consistently?', answer: 'ELQAVON can discuss your evidence sources, workflow and review requirements and confirm how the solution may fit.' }],
  ),
  'mbi-elqavon-pos': create(
    'MB&I — ELQAVON POS brings point-of-sale and business-management workflows together around products, sales, stock and customer service.',
    'The solution is designed for retail and wholesale teams that want a clearer relationship between checkout activity, catalogue information and day-to-day stock workflows.',
    ['Product catalogue and item search workflows.', 'Cart and checkout workflow support.', 'Sales and inventory activity views.', 'Receipt and operational reporting workflows.'],
    ['Help staff move through routine sales workflows with clear product information.', 'Give managers a more connected view of sales and inventory activity.', 'Create a basis for reviewing store processes and reporting needs.'],
    ['Maintain the product and operating information required for a sale.', 'Find items and prepare a customer transaction.', 'Review the resulting sales and inventory records in the agreed operating workflow.'],
    ['Retail and wholesale', 'Hospitality'],
    ['Payment methods, tax treatment, currencies, receipt devices, scanners, printers and deployment environments are confirmed as part of project scope.', 'Hardware and payment-provider compatibility must be agreed for the specific models and services required.'],
    [{ question: 'Can MB&I connect to our payment terminal or printer?', answer: 'Share the exact terminal, printer, scanner and payment-provider models. ELQAVON can confirm which integrations are in scope.' }, { question: 'Can we use MB&I across multiple stores?', answer: 'Store structure, synchronization, access and reconciliation requirements should be reviewed with ELQAVON before selecting a deployment approach.' }],
  ),
  'elqavon-rms': create(
    'ELQAVON RMS is a remote monitoring solution area for organizations seeking clearer oversight of equipment, sites and operational signals.',
    'The solution focuses on organizing site and equipment information, telemetry and alarm workflows so operations teams can review what is happening and determine the next action.',
    ['Equipment and site information workflows.', 'Telemetry and operational-signal organization.', 'Alarm lifecycle and review workflows.', 'Clear separation of monitoring requirements from equipment-control requirements.'],
    ['Improve the structure of operational information reviewed by teams.', 'Support a more consistent process for identifying and acknowledging operational events.', 'Help organizations define monitoring needs before connecting equipment.'],
    ['Identify sites, equipment and the operational signals that matter.', 'Agree how observations, quality, timestamps and alarms should be presented.', 'Review events through the organization’s approved operating process.'],
    ['Manufacturing and industrial', 'Enterprise and corporate organizations', 'Government and public sector', 'Healthcare'],
    ['Supported equipment, adapters, signal maps, connectivity, hosting and operational responsibilities are confirmed for each environment.', 'Monitoring and physical control are separate scopes; equipment commands require specific safety, authorization and acceptance requirements.'],
    [{ question: 'Can ELQAVON RMS connect to our equipment?', answer: 'Provide the equipment makes, models, firmware, interfaces and operational context so ELQAVON can assess the integration requirements.' }, { question: 'Can the system issue equipment commands?', answer: 'Monitoring and control are scoped separately. Any control requirement must be assessed against the equipment, safety process, authorization and acceptance criteria.' }],
  ),
  'elqavon-erp': create(
    'ELQAVON ERP is an enterprise resource-planning solution area for coordinating operational, finance, procurement and resource workflows.',
    'A coordinated enterprise workflow can help teams understand how information moves between business functions and where approvals or handoffs need clearer ownership.',
    ['Operations and resource-planning workflows.', 'Finance and procurement process requirements.', 'Cross-functional information and approval needs.', 'Reporting and management-visibility requirements.'],
    ['Clarify ownership across recurring business processes.', 'Reduce avoidable duplicate handling when workflows are appropriately connected.', 'Give teams a structured starting point for process and reporting improvements.'],
    ['Map the processes, records and approval owners involved.', 'Identify current systems, data sources and integration requirements.', 'Agree priorities, migration, acceptance and support needs with ELQAVON.'],
    ['Enterprise and corporate organizations', 'Manufacturing and industrial', 'Retail and wholesale', 'Government and public sector'],
    ['Modules, platforms, integrations, migration, hosting, access controls and reporting are defined for the organization’s requirements.'],
  ),
  'elqavon-crm': create(
    'ELQAVON CRM is a customer-relationship solution area for organizing customer engagement, service workflows and relationship information.',
    'The solution is intended to help organizations structure customer-facing activities and make relevant relationship information easier for authorized teams to work with.',
    ['Customer and organization information workflows.', 'Customer engagement and follow-up process requirements.', 'Service and relationship-management workflows.', 'Management visibility requirements for customer-facing activity.'],
    ['Help teams establish clearer ownership for customer follow-up.', 'Support a more consistent customer-service workflow.', 'Make customer relationship information easier to organize for authorized staff.'],
    ['Identify customer journeys, team roles and the information required.', 'Review data sources, consent, access and integration requirements.', 'Agree a suitable workflow, rollout and measurement approach with ELQAVON.'],
    ['Enterprise and corporate organizations', 'Retail and wholesale', 'Hospitality'],
    ['Data migration, communications, identity, consent, integrations and reporting are defined according to the organization’s context.'],
  ),
  'elqavon-hsm': create(
    'ELQAVON HSM Solutions address hardware-backed key-management and payment-cryptography requirements for organizations that handle sensitive transactions.',
    'A hardware security module strategy must be designed around key custody, cryptographic operations, vendor platforms, regulatory obligations and operational controls.',
    ['Hardware security module solution planning.', 'Key-management and payment-cryptography requirement mapping.', 'Vendor, interface and operational-control assessment.', 'Deployment and lifecycle discussion for the organization’s environment.'],
    ['Bring key custody and cryptographic responsibilities into procurement planning.', 'Clarify which systems and teams rely on cryptographic operations.', 'Identify vendor, assurance and operational questions before deployment.'],
    ['Map key-management use cases and compliance requirements.', 'Confirm existing payment, security and infrastructure dependencies.', 'Review hardware, vendor, integration and operations options with ELQAVON.'],
    ['Banking and financial services', 'Enterprise and corporate organizations'],
    ['Supported HSM vendors, models, interfaces, certifications and deployment environments are confirmed for the proposed scope. No certification or vendor compatibility is implied by this page.'],
  ),
  'elqavon-atm-suite': create(
    'ELQAVON ATM Suite is an ATM operations solution area for financial institutions evaluating software and oversight workflows across self-service channels.',
    'ATM environments depend on the institution’s device estate, transaction services, processor relationships, security controls and operational responsibilities. ELQAVON can discuss how those requirements fit a proposed solution scope.',
    ['ATM operational workflow and monitoring requirements.', 'Multi-vendor estate assessment.', 'Remote operations and service-visibility requirements.', 'Integration and estate-management planning.'],
    ['Clarify operational ownership across ATM services and support teams.', 'Structure requirements for device visibility and service workflows.', 'Create a basis for assessing vendor and processor dependencies.'],
    ['Document ATM models, vendors, transaction flows and operational roles.', 'Map processor, core, security and monitoring dependencies.', 'Agree a supported estate and acceptance scope with ELQAVON.'],
    ['Banking and financial services'],
    ['Supported ATM brands, models, protocols, processor interfaces, security approvals and deployment arrangements are confirmed with the institution.'],
  ),
  'elqavon-card-issuance': create(
    'ELQAVON Card Issuance is a card-issuance solution area for financial institutions assessing customer card workflows and issuance operations.',
    'Issuance projects bring together customer identity, card personalization, stock, security, processor or scheme dependencies and branch or service-channel workflows.',
    ['Card-issuance workflow planning.', 'Customer and staff process requirements.', 'Personalization device and card-stock considerations.', 'Processor, scheme and security integration assessment.'],
    ['Make issuance responsibilities and handoffs easier to scope.', 'Identify device, scheme and processor dependencies early.', 'Support a more complete procurement and acceptance plan.'],
    ['Define customer journeys and issuance channels.', 'Confirm card, printer, processor, scheme and security requirements.', 'Agree integration, operational and acceptance responsibilities with ELQAVON.'],
    ['Banking and financial services'],
    ['Supported card types, personalization devices, scheme approvals, processor integrations and security controls are confirmed for the project.'],
  ),
  'access-security-solutions': create(
    'Access & Security Solutions bring together physical access and site-security solution areas including turnstiles, barriers, surveillance and related technologies.',
    'A site security project should connect the protection objective to people, locations, access policies, privacy obligations, devices and the procedures used to respond to events.',
    ['Access-control and visitor workflow planning.', 'Turnstile and barrier-gate solution assessment.', 'CCTV and site-visibility requirements.', 'License-plate recognition and electronic article surveillance solution areas.'],
    ['Clarify site access rules and ownership.', 'Coordinate physical-security requirements across facilities and operations teams.', 'Assess how security events should be reviewed and handled.'],
    ['Identify sites, user groups, restricted areas and operating procedures.', 'Assess devices, power, network, privacy and integration requirements.', 'Agree a design, deployment and acceptance scope with ELQAVON.'],
    ['Government and public sector', 'Enterprise and corporate organizations', 'Education', 'Healthcare', 'Manufacturing and industrial'],
    ['Device models, biometric use, data retention, local regulations, integration interfaces and site installation requirements are reviewed before a proposal.'],
  ),
  active: create(
    'Active is a social platform solution area for people, businesses and communities seeking a place to connect and share information.',
    'A social platform must be shaped around user needs, community rules, privacy, moderation, accessibility and trust-and-safety operations.',
    ['People, business and community participation requirements.', 'Profile, content and interaction workflow planning.', 'Community safety, moderation and privacy requirements.', 'Platform and accessibility considerations.'],
    ['Create a structured basis for discussing community participation.', 'Make moderation and privacy requirements part of product planning.', 'Align the platform experience with user and business needs.'],
    ['Define audiences, content, interactions and community rules.', 'Review safety, privacy, accessibility and moderation responsibilities.', 'Agree platform scope, operating model and release requirements.'],
    ['Retail and wholesale', 'Education', 'Enterprise and corporate organizations'],
    ['Supported platforms, account controls, moderation tools, data handling and availability are confirmed with ELQAVON.'],
  ),
  'custom-solutions': create(
    'ELQAVON custom solutions bring software engineering, systems integration and technology design into a project shaped around a defined business need.',
    'A discovery-led engagement begins by understanding the current process, users, systems, data, hardware and acceptance requirements. ELQAVON can then discuss a suitable proposal.',
    ['Requirements discovery and workflow mapping.', 'Software and integration scope definition.', 'Hardware and operational dependency assessment.', 'Acceptance, rollout and support planning.'],
    ['Clarify the business need before selecting a technical approach.', 'Make system ownership and dependencies visible early.', 'Establish scope and acceptance criteria for a more informed project discussion.'],
    ['Share the current process, systems, users and intended outcomes.', 'Review functional, technical, security and operational requirements.', 'Agree scope, dependencies, acceptance criteria and commercial terms in writing.'],
    ['Banking and financial services', 'Retail and wholesale', 'Healthcare', 'Education', 'Government and public sector', 'Hospitality', 'Manufacturing and industrial', 'Transport and logistics', 'Enterprise and corporate organizations'],
    ['Architecture, hosting, integrations, information handling and support are assessed and agreed for each engagement.'],
    [{ question: 'What should I include in a custom-solution enquiry?', answer: 'Describe the workflow, users, current systems, operating environment, constraints and outcome you want to discuss. Do not include passwords or payment credentials.' }, { question: 'Does an enquiry commit ELQAVON to deliver the project?', answer: 'No. ELQAVON reviews each request and confirms whether it can propose an engagement.' }],
  ),
};

const RELATED_PRODUCTS = {
  'elqavon-vpn': ['elqavon-ai', 'custom-solutions'], 'elqavon-ai': ['access-security-solutions', 'custom-solutions'],
  'mbi-elqavon-pos': ['elqavon-erp', 'elqavon-crm'], 'elqavon-rms': ['access-security-solutions', 'custom-solutions'],
  'elqavon-erp': ['elqavon-crm', 'mbi-elqavon-pos'], 'elqavon-crm': ['elqavon-erp', 'mbi-elqavon-pos'],
  'elqavon-hsm': ['elqavon-atm-suite', 'elqavon-card-issuance'], 'elqavon-atm-suite': ['elqavon-card-issuance', 'elqavon-hsm'],
  'elqavon-card-issuance': ['elqavon-atm-suite', 'elqavon-hsm'], 'access-security-solutions': ['elqavon-rms', 'custom-solutions'],
  active: ['elqavon-crm', 'custom-solutions'], 'custom-solutions': ['elqavon-erp', 'elqavon-ai', 'elqavon-rms'],
};

export function getProductContent(product) {
  const details = PRODUCT_CONTENT_BY_SLUG[product.slug] || PRODUCT_CONTENT_BY_SLUG['custom-solutions'];
  return { ...details, related: RELATED_PRODUCTS[product.slug] || [] };
}

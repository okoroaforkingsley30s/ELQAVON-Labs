import AdminCrudList from '@/components/admin/AdminCrudList';
import { Badge } from '@/components/ui/badge';

const statusColors = {
  new: 'border-emerald-500/30 text-emerald-400',
  contacted: 'border-primary/30 text-primary',
  in_progress: 'border-amber-500/30 text-amber-400',
  under_review: 'border-amber-500/30 text-amber-400',
  consultation: 'border-primary/30 text-primary',
  proposal: 'border-accent/30 text-accent',
  negotiation: 'border-accent/30 text-accent',
  accepted: 'border-emerald-500/30 text-emerald-400',
  closed: 'border-muted-foreground/30 text-muted-foreground',
};

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'company', label: 'Company' },
  { key: 'product_of_interest', label: 'Product' },
  { key: 'enquiry_type', label: 'Enquiry' },
  { key: 'country', label: 'Country' },
  { key: 'industry', label: 'Industry' },
  { key: 'organisation_type', label: 'Organisation' },
  { key: 'project_type', label: 'Type' },
  { key: 'status', label: 'Status', render: (val) => (
    <Badge variant="outline" className={statusColors[val] || ''}>{val || 'new'}</Badge>
  )},
];

const formFields = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'company', label: 'Company' },
  { key: 'phone', label: 'Phone' },
  { key: 'country', label: 'Country' },
  { key: 'industry', label: 'Industry' },
  { key: 'organisation_type', label: 'Organisation Type' },
  { key: 'enquiry_type', label: 'Enquiry Type', type: 'select', options: [
    { value: 'general', label: 'General' }, { value: 'demo', label: 'Demo' },
    { value: 'quote', label: 'Quote' }, { value: 'catalogue', label: 'Catalogue' },
    { value: 'product_information', label: 'Product Information' }, { value: 'custom_project', label: 'Custom Project' },
    { value: 'project_request', label: 'Project Request' }, { value: 'partnership', label: 'Partnership' },
    { value: 'support', label: 'Support' }, { value: 'privacy_request', label: 'Privacy Request' },
    { value: 'security_report', label: 'Security Report' },
  ]},
  { key: 'product_of_interest', label: 'Product of Interest' },
  { key: 'project_type', label: 'Project Type', type: 'select', options: [
    { value: 'Custom software', label: 'Custom software' },
    { value: 'Banking and financial technology', label: 'Banking and financial technology' },
    { value: 'ERP', label: 'ERP' }, { value: 'CRM', label: 'CRM' }, { value: 'POS', label: 'POS' },
    { value: 'Cybersecurity', label: 'Cybersecurity' }, { value: 'AI and automation', label: 'AI and automation' },
    { value: 'Networking', label: 'Networking' }, { value: 'Cloud and infrastructure', label: 'Cloud and infrastructure' },
    { value: 'RMS and IoT', label: 'RMS and IoT' }, { value: 'Hardware integration', label: 'Hardware integration' },
    { value: 'Access and security', label: 'Access and security' }, { value: 'Digital transformation', label: 'Digital transformation' },
    { value: 'Other', label: 'Other' }, { value: 'Not sure — request consultation', label: 'Not sure — request consultation' },
    { value: 'enterprise_software', label: 'Enterprise Software' },
    { value: 'erp_workflow', label: 'ERP & Workflow Automation' },
    { value: 'fintech', label: 'Fintech Infrastructure' },
    { value: 'ai_automation', label: 'AI & Intelligent Automation' },
    { value: 'cloud_integration', label: 'Cloud Integration' },
    { value: 'digital_transformation', label: 'Digital Transformation' },
    { value: 'custom_software', label: 'Custom Software Development' },
    { value: 'consultation', label: 'Technical Consultation' },
  ]},
  { key: 'budget', label: 'Budget and Currency' },
  { key: 'timeline', label: 'Preferred Timeline' },
  { key: 'description', label: 'Description', type: 'textarea' },
  { key: 'status', label: 'Status', type: 'select', options: [
    { value: 'new', label: 'New' }, { value: 'contacted', label: 'Contacted' },
    { value: 'under_review', label: 'Under Review' }, { value: 'consultation', label: 'Consultation' },
    { value: 'proposal', label: 'Proposal' }, { value: 'negotiation', label: 'Negotiation' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'in_progress', label: 'In Progress' }, { value: 'closed', label: 'Closed' },
  ]},
];

export default function AdminContacts() {
  return <AdminCrudList entityName="ContactRequest" title="Contact Requests" columns={columns} formFields={formFields} queryKey="admin-contacts" />;
}

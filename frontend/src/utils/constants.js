export const LOAN_PURPOSES = [
  { value: 'home_purchase', label: 'Home Purchase' },
  { value: 'home_construction', label: 'Home Construction' },
  { value: 'home_renovation', label: 'Home Renovation' },
  { value: 'business_expansion', label: 'Business Expansion' },
  { value: 'working_capital', label: 'Working Capital' },
  { value: 'equipment_purchase', label: 'Equipment Purchase' },
  { value: 'personal_use', label: 'Personal Use' },
  { value: 'debt_consolidation', label: 'Debt Consolidation' },
  { value: 'education', label: 'Education' },
  { value: 'medical', label: 'Medical Expenses' },
  { value: 'vehicle', label: 'Vehicle Purchase' },
  { value: 'other', label: 'Other' },
]

export const LOAN_STATUSES = [
  { value: 'pending', label: 'Pending', color: 'amber' },
  { value: 'approved', label: 'Approved', color: 'green' },
  { value: 'rejected', label: 'Rejected', color: 'red' },
  { value: 'sanctioned', label: 'Sanctioned', color: 'purple' },
  { value: 'disbursed', label: 'Disbursed', color: 'blue' },
  { value: 'closed', label: 'Closed', color: 'gray' },
]

export const WORKFLOW_STAGES = [
  { key: 'intake', label: 'Intake' },
  { key: 'bre', label: 'BRE' },
  { key: 'offer', label: 'Offer' },
  { key: 'sanction', label: 'Sanction' },
  { key: 'disbursement', label: 'Disbursement' },
]

export const PARTNER_TYPES = [
  { value: 'bank', label: 'Bank' },
  { value: 'nbfc', label: 'NBFC' },
  { value: 'hfc', label: 'Housing Finance Company' },
  { value: 'mfi', label: 'Microfinance Institution' },
  { value: 'fintech', label: 'Fintech' },
]

export const MASTER_CATEGORIES = [
  'Product',
  'BRE',
  'Fees',
  'Documents',
  'Workflow',
  'Notifications',
  'General',
]

export const DOCUMENT_TYPES = [
  { value: 'pan', label: 'PAN Card' },
  { value: 'aadhaar', label: 'Aadhaar Card' },
  { value: 'passport', label: 'Passport' },
  { value: 'bank_statement', label: 'Bank Statement (6 months)' },
  { value: 'itr', label: 'Income Tax Return' },
  { value: 'salary_slip', label: 'Salary Slip (3 months)' },
  { value: 'business_proof', label: 'Business Registration Proof' },
  { value: 'property_doc', label: 'Property Documents' },
  { value: 'other', label: 'Other' },
]

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100]

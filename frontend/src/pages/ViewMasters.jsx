import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ActionBar from '../components/layout/ActionBar'
import MasterGrid from '../components/masters/MasterGrid'
import Modal from '../components/common/Modal'
import MasterForm from '../components/masters/MasterForm'
import Button from '../components/common/Button'
import { Plus } from 'lucide-react'

const MOCK_MASTERS = [
  { id: 1, category: 'Product', config_name: 'Maximum Loan Amount', config_key: 'max_loan_amount', config_value: '5000000', phase: 'Intake', is_active: true },
  { id: 2, category: 'Product', config_name: 'Minimum Loan Amount', config_key: 'min_loan_amount', config_value: '50000', phase: 'Intake', is_active: true },
  { id: 3, category: 'BRE', config_name: 'Minimum CIBIL Score', config_key: 'min_cibil_score', config_value: '700', phase: 'BRE', is_active: true },
  { id: 4, category: 'BRE', config_name: 'Maximum Debt to Income Ratio', config_key: 'max_dti_ratio', config_value: '0.45', phase: 'BRE', is_active: true },
  { id: 5, category: 'Fees', config_name: 'Processing Fee Rate', config_key: 'processing_fee_rate', config_value: '0.02', phase: 'Sanction', is_active: true },
  { id: 6, category: 'Fees', config_name: 'Prepayment Penalty Rate', config_key: 'prepayment_penalty_rate', config_value: '0.02', phase: 'Disbursement', is_active: false },
  { id: 7, category: 'Documents', config_name: 'KYC Document Types', config_key: 'kyc_doc_types', config_value: 'PAN,Aadhaar,Passport', phase: 'Intake', is_active: true },
  { id: 8, category: 'Workflow', config_name: 'BRE Auto Approval Threshold', config_key: 'bre_auto_approve_score', config_value: '750', phase: 'BRE', is_active: true },
  { id: 9, category: 'Notifications', config_name: 'Approval Email Template', config_key: 'approval_email_template', config_value: 'template_v2', phase: 'All', is_active: true },
  { id: 10, category: 'General', config_name: 'Max Tenure (months)', config_key: 'max_tenure_months', config_value: '240', phase: 'All', is_active: true },
]

export default function ViewMasters() {
  const navigate = useNavigate()
  const [data, setData] = useState(MOCK_MASTERS)
  const [editModal, setEditModal] = useState(null)
  const [deleteModal, setDeleteModal] = useState(null)

  const handleEdit = (row) => setEditModal(row)
  const handleDelete = (row) => setDeleteModal(row)

  const handleEditSubmit = (form) => {
    setData((d) => d.map((r) => (r.id === editModal.id ? { ...r, ...form } : r)))
    setEditModal(null)
  }

  const handleDeleteConfirm = () => {
    setData((d) => d.filter((r) => r.id !== deleteModal.id))
    setDeleteModal(null)
  }

  return (
    <div>
      <ActionBar
        title="Master Configurations"
        subtitle={`${data.length} configurations across all categories`}
      >
        <Button icon={<Plus size={14} />} onClick={() => navigate('/masters/new')}>
          Add New Master
        </Button>
      </ActionBar>

      <MasterGrid data={data} onEdit={handleEdit} onDelete={handleDelete} />

      {/* Edit Modal */}
      <Modal open={!!editModal} onClose={() => setEditModal(null)} title="Edit Master Config" size="lg">
        {editModal && (
          <MasterForm initial={editModal} onSubmit={handleEditSubmit} />
        )}
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal open={!!deleteModal} onClose={() => setDeleteModal(null)} title="Delete Master Config" size="sm">
        {deleteModal && (
          <div>
            <p className="text-sm text-tx2 mb-4">
              Are you sure you want to delete <strong className="text-tx">{deleteModal.config_name}</strong>?
              This action cannot be undone.
            </p>
            <div className="flex gap-2">
              <Button variant="danger" onClick={handleDeleteConfirm}>Delete</Button>
              <Button variant="secondary" onClick={() => setDeleteModal(null)}>Cancel</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

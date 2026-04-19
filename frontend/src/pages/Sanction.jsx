import React, { useState } from 'react'
import ActionBar from '../components/layout/ActionBar'
import WorkflowBar from '../components/applications/WorkflowBar'
import { statusBadge } from '../components/common/Badge'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import Input from '../components/common/Input'
import { formatCurrency, formatDate } from '../utils/helpers'
import { CheckCircle } from 'lucide-react'

const MOCK_SANCTION_APPS = [
  { id: 1, application_number: 'LS-20240420-A1B2', customer_name: 'Priya Sharma', customer_pan: 'ABCPS1234F', partner_name: 'Axis Bank', loan_amount: 800000, offer_amount: 750000, status: 'approved', current_stage: 'sanction', created_at: '2024-04-20' },
  { id: 2, application_number: 'LS-20240417-M3N4', customer_name: 'Ananya Patel', customer_pan: 'QRAP5678T', partner_name: 'HDFC Bank', loan_amount: 600000, offer_amount: 600000, status: 'approved', current_stage: 'sanction', created_at: '2024-04-17' },
  { id: 3, application_number: 'LS-20240416-Q7R8', customer_name: 'Pooja Agarwal', customer_pan: 'UVPA3456V', partner_name: 'Kotak Mahindra', loan_amount: 400000, offer_amount: 380000, status: 'approved', current_stage: 'sanction', created_at: '2024-04-16' },
]

export default function Sanction() {
  const [apps, setApps] = useState(MOCK_SANCTION_APPS)
  const [sanctionModal, setSanctionModal] = useState(null)
  const [sanctionAmount, setSanctionAmount] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSanction = (app) => {
    setSanctionModal(app)
    setSanctionAmount(app.offer_amount?.toString() || '')
  }

  const confirmSanction = () => {
    setLoading(true)
    setTimeout(() => {
      setApps((a) => a.filter((app) => app.id !== sanctionModal.id))
      setLoading(false)
      setSanctionModal(null)
    }, 800)
  }

  return (
    <div>
      <ActionBar
        title="Sanction Queue"
        subtitle={`${apps.length} applications awaiting sanction`}
      />

      {apps.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-tx3">
          <CheckCircle size={40} className="mb-3 text-green" />
          <p className="text-sm font-medium">All applications sanctioned!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {apps.map((app) => (
            <div key={app.id} className="bg-surface border border-border rounded-rl p-5">
              {/* Workflow Bar */}
              <div className="mb-5">
                <WorkflowBar currentStage={app.current_stage} />
              </div>

              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-blue font-semibold">
                      {app.application_number}
                    </span>
                    {statusBadge(app.status)}
                  </div>
                  <h3 className="text-base font-semibold text-tx mt-1">{app.customer_name}</h3>
                  <p className="text-xs text-tx2 mt-0.5">PAN: {app.customer_pan} &bull; Partner: {app.partner_name}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-tx2">Loan Amount</p>
                  <p className="text-lg font-bold text-tx">{formatCurrency(app.loan_amount)}</p>
                  {app.offer_amount && (
                    <p className="text-xs text-tx3 mt-0.5">
                      Offered: {formatCurrency(app.offer_amount)}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 pt-4 border-t border-border">
                <Button onClick={() => handleSanction(app)}>
                  Sanction Application
                </Button>
                <Button variant="danger" size="sm">
                  Reject
                </Button>
                <span className="text-xs text-tx3 ml-auto">Applied: {formatDate(app.created_at)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sanction Modal */}
      <Modal
        open={!!sanctionModal}
        onClose={() => setSanctionModal(null)}
        title="Confirm Sanction"
        size="sm"
      >
        {sanctionModal && (
          <div className="space-y-4">
            <div className="p-3 rounded-r bg-s2 text-sm">
              <p className="text-tx font-medium">{sanctionModal.customer_name}</p>
              <p className="text-tx2 text-xs mt-0.5">{sanctionModal.application_number}</p>
            </div>
            <Input
              label="Sanctioned Amount (₹)"
              required
              type="number"
              value={sanctionAmount}
              onChange={(e) => setSanctionAmount(e.target.value)}
              hint={`Offered amount: ${formatCurrency(sanctionModal.offer_amount)}`}
            />
            <div className="flex gap-2 pt-1">
              <Button onClick={confirmSanction} loading={loading}>
                Confirm Sanction
              </Button>
              <Button variant="secondary" onClick={() => setSanctionModal(null)}>Cancel</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

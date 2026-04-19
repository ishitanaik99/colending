import React, { useState } from 'react'
import ActionBar from '../components/layout/ActionBar'
import WorkflowBar from '../components/applications/WorkflowBar'
import { statusBadge } from '../components/common/Badge'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import Input from '../components/common/Input'
import { formatCurrency, formatDate } from '../utils/helpers'
import { Banknote } from 'lucide-react'

const MOCK_DISBURSE_APPS = [
  { id: 5, application_number: 'LS-20240418-I9J0', customer_name: 'Deepika Rao', customer_pan: 'MNDR6789R', partner_name: 'Yes Bank', loan_amount: 750000, sanctioned_amount: 720000, status: 'sanctioned', current_stage: 'disbursement', created_at: '2024-04-18' },
  { id: 13, application_number: 'LS-20240415-P2Q3', customer_name: 'Rohit Verma', customer_pan: 'CDRV4567Y', partner_name: 'Axis Bank', loan_amount: 1800000, sanctioned_amount: 1750000, status: 'sanctioned', current_stage: 'disbursement', created_at: '2024-04-15' },
]

export default function Disbursement() {
  const [apps, setApps] = useState(MOCK_DISBURSE_APPS)
  const [disburseModal, setDisburseModal] = useState(null)
  const [disbursedAmount, setDisbursedAmount] = useState('')
  const [disbursementDate, setDisbursementDate] = useState(new Date().toISOString().slice(0, 10))
  const [loading, setLoading] = useState(false)

  const handleDisburse = (app) => {
    setDisburseModal(app)
    setDisbursedAmount(app.sanctioned_amount?.toString() || '')
  }

  const confirmDisburse = () => {
    setLoading(true)
    setTimeout(() => {
      setApps((a) => a.filter((app) => app.id !== disburseModal.id))
      setLoading(false)
      setDisburseModal(null)
    }, 800)
  }

  return (
    <div>
      <ActionBar
        title="Disbursement Queue"
        subtitle={`${apps.length} applications awaiting disbursement`}
      />

      {apps.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-tx3">
          <Banknote size={40} className="mb-3 text-green" />
          <p className="text-sm font-medium">All disbursements processed!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {apps.map((app) => (
            <div key={app.id} className="bg-surface border border-border rounded-rl p-5">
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
                  <p className="text-xs text-tx2">Sanctioned Amount</p>
                  <p className="text-lg font-bold text-tx">{formatCurrency(app.sanctioned_amount)}</p>
                  <p className="text-xs text-tx3 mt-0.5">
                    Applied: {formatCurrency(app.loan_amount)}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 pt-4 border-t border-border">
                <Button icon={<Banknote size={14} />} onClick={() => handleDisburse(app)}>
                  Process Disbursement
                </Button>
                <span className="text-xs text-tx3 ml-auto">Applied: {formatDate(app.created_at)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Disbursement Modal */}
      <Modal
        open={!!disburseModal}
        onClose={() => setDisburseModal(null)}
        title="Process Disbursement"
        size="sm"
      >
        {disburseModal && (
          <div className="space-y-4">
            <div className="p-3 rounded-r bg-s2 text-sm">
              <p className="text-tx font-medium">{disburseModal.customer_name}</p>
              <p className="text-tx2 text-xs mt-0.5">{disburseModal.application_number}</p>
            </div>
            <Input
              label="Disbursed Amount (₹)"
              required
              type="number"
              value={disbursedAmount}
              onChange={(e) => setDisbursedAmount(e.target.value)}
              hint={`Sanctioned: ${formatCurrency(disburseModal.sanctioned_amount)}`}
            />
            <Input
              label="Disbursement Date"
              type="date"
              value={disbursementDate}
              onChange={(e) => setDisbursementDate(e.target.value)}
            />
            <div className="flex gap-2 pt-1">
              <Button onClick={confirmDisburse} loading={loading} color="green">
                Confirm Disbursement
              </Button>
              <Button variant="secondary" onClick={() => setDisburseModal(null)}>Cancel</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

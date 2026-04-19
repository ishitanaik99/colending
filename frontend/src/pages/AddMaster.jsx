import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ActionBar from '../components/layout/ActionBar'
import MasterForm from '../components/masters/MasterForm'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { ArrowLeft, CheckCircle } from 'lucide-react'

export default function AddMaster() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = (form) => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setTimeout(() => navigate('/masters'), 1500)
    }, 800)
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-14 h-14 rounded-full bg-gbg flex items-center justify-center mb-4">
          <CheckCircle size={28} className="text-green" />
        </div>
        <h2 className="text-lg font-semibold text-tx">Config Created!</h2>
        <p className="text-sm text-tx2 mt-1">Redirecting to masters list...</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <ActionBar
        title="Add Master Configuration"
        subtitle="Create a new system configuration parameter"
      >
        <Button
          variant="ghost"
          icon={<ArrowLeft size={14} />}
          onClick={() => navigate('/masters')}
        >
          Back
        </Button>
      </ActionBar>

      <Card>
        <MasterForm onSubmit={handleSubmit} loading={loading} />
      </Card>
    </div>
  )
}

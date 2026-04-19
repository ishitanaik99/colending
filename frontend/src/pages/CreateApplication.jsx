import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ActionBar from '../components/layout/ActionBar'
import ApplicationForm from '../components/applications/ApplicationForm'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { ArrowLeft, CheckCircle } from 'lucide-react'

export default function CreateApplication() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [appNumber, setAppNumber] = useState('')

  const handleSubmit = (form) => {
    setLoading(true)
    setTimeout(() => {
      const num = `LS-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${Math.random().toString(36).substring(2,8).toUpperCase()}`
      setAppNumber(num)
      setLoading(false)
      setSuccess(true)
    }, 1000)
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-14 h-14 rounded-full bg-gbg flex items-center justify-center mb-4">
          <CheckCircle size={28} className="text-green" />
        </div>
        <h2 className="text-lg font-semibold text-tx">Application Submitted!</h2>
        <p className="text-sm text-tx2 mt-1">Application Number: <span className="font-mono font-bold text-blue">{appNumber}</span></p>
        <div className="flex gap-3 mt-6">
          <Button onClick={() => navigate('/applications')}>View All Applications</Button>
          <Button variant="secondary" onClick={() => { setSuccess(false); setAppNumber('') }}>
            Submit Another
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl">
      <ActionBar
        title="Create Application"
        subtitle="Submit a new co-lending loan application"
      >
        <Button
          variant="ghost"
          icon={<ArrowLeft size={14} />}
          onClick={() => navigate('/applications')}
        >
          Back
        </Button>
      </ActionBar>

      <Card>
        <ApplicationForm onSubmit={handleSubmit} loading={loading} />
      </Card>
    </div>
  )
}

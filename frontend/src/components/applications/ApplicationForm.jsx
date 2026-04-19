import React, { useState } from 'react'
import Input, { Select, Textarea } from '../common/Input'
import Button from '../common/Button'
import { LOAN_PURPOSES } from '../../utils/constants'
import { validatePAN, validatePhone, validateEmail } from '../../utils/validators'

const PARTNERS = [
  { id: 1, name: 'Axis Bank' },
  { id: 2, name: 'HDFC Bank' },
  { id: 3, name: 'ICICI Bank' },
  { id: 4, name: 'Kotak Mahindra' },
  { id: 5, name: 'Yes Bank' },
]

const INITIAL = {
  customer_name: '',
  customer_pan: '',
  customer_email: '',
  customer_phone: '',
  partner_id: '',
  loan_amount: '',
  loan_purpose: '',
  loan_tenure: '',
  remarks: '',
}

export default function ApplicationForm({ initial, onSubmit, loading }) {
  const [form, setForm] = useState(initial || INITIAL)
  const [errors, setErrors] = useState({})

  const set = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.customer_name.trim()) errs.customer_name = 'Customer name is required'
    if (!form.customer_pan.trim()) errs.customer_pan = 'PAN is required'
    else if (!validatePAN(form.customer_pan)) errs.customer_pan = 'Invalid PAN format (e.g. ABCDE1234F)'
    if (form.customer_email && !validateEmail(form.customer_email)) errs.customer_email = 'Invalid email'
    if (form.customer_phone && !validatePhone(form.customer_phone)) errs.customer_phone = 'Invalid phone number'
    if (!form.loan_amount) errs.loan_amount = 'Loan amount is required'
    else if (isNaN(form.loan_amount) || Number(form.loan_amount) < 1000) errs.loan_amount = 'Minimum loan amount is ₹1,000'
    if (!form.loan_purpose) errs.loan_purpose = 'Loan purpose is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit && onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h3 className="text-xs font-semibold text-tx2 uppercase tracking-wide mb-3">
          Customer Information
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Customer Name"
            required
            placeholder="Full name as per PAN"
            value={form.customer_name}
            onChange={(e) => set('customer_name', e.target.value)}
            error={errors.customer_name}
          />
          <Input
            label="PAN Number"
            required
            placeholder="ABCDE1234F"
            value={form.customer_pan}
            onChange={(e) => set('customer_pan', e.target.value.toUpperCase())}
            error={errors.customer_pan}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="customer@email.com"
            value={form.customer_email}
            onChange={(e) => set('customer_email', e.target.value)}
            error={errors.customer_email}
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="10-digit mobile number"
            value={form.customer_phone}
            onChange={(e) => set('customer_phone', e.target.value)}
            error={errors.customer_phone}
          />
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-tx2 uppercase tracking-wide mb-3">
          Loan Details
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Lending Partner"
            value={form.partner_id}
            onChange={(e) => set('partner_id', e.target.value)}
          >
            <option value="">Select partner</option>
            {PARTNERS.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </Select>
          <Select
            label="Loan Purpose"
            required
            value={form.loan_purpose}
            onChange={(e) => set('loan_purpose', e.target.value)}
            error={errors.loan_purpose}
          >
            <option value="">Select purpose</option>
            {LOAN_PURPOSES.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </Select>
          <Input
            label="Loan Amount (₹)"
            required
            type="number"
            placeholder="500000"
            min={1000}
            value={form.loan_amount}
            onChange={(e) => set('loan_amount', e.target.value)}
            error={errors.loan_amount}
          />
          <Input
            label="Loan Tenure (months)"
            type="number"
            placeholder="36"
            min={1}
            max={360}
            value={form.loan_tenure}
            onChange={(e) => set('loan_tenure', e.target.value)}
          />
        </div>
      </div>

      <Textarea
        label="Remarks"
        placeholder="Any additional notes..."
        value={form.remarks}
        onChange={(e) => set('remarks', e.target.value)}
      />

      <div className="flex gap-3 pt-1">
        <Button type="submit" loading={loading}>
          {initial ? 'Update Application' : 'Submit Application'}
        </Button>
        <Button type="button" variant="secondary" onClick={() => setForm(INITIAL)}>
          Reset
        </Button>
      </div>
    </form>
  )
}

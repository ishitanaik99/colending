import React, { useState } from 'react'
import Input, { Select, Textarea } from '../common/Input'
import Button from '../common/Button'

const CATEGORIES = [
  'Product', 'BRE', 'Fees', 'Documents', 'Workflow', 'Notifications', 'General',
]
const PHASES = ['Intake', 'BRE', 'Offer', 'Sanction', 'Disbursement', 'All']

const INITIAL = {
  category: '',
  config_name: '',
  config_key: '',
  config_value: '',
  phase: '',
  description: '',
  is_active: true,
}

export default function MasterForm({ initial, onSubmit, loading }) {
  const [form, setForm] = useState(initial || INITIAL)
  const [errors, setErrors] = useState({})

  const set = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.category) errs.category = 'Category is required'
    if (!form.config_name) errs.config_name = 'Name is required'
    if (!form.config_key) errs.config_key = 'Key is required'
    if (!form.config_value) errs.config_value = 'Value is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit && onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Select
          label="Category"
          required
          value={form.category}
          onChange={(e) => set('category', e.target.value)}
          error={errors.category}
        >
          <option value="">Select category</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
        <Select
          label="Phase"
          value={form.phase}
          onChange={(e) => set('phase', e.target.value)}
        >
          <option value="">Select phase</option>
          {PHASES.map((p) => <option key={p} value={p}>{p}</option>)}
        </Select>
      </div>

      <Input
        label="Config Name"
        required
        placeholder="e.g. Maximum Loan Amount"
        value={form.config_name}
        onChange={(e) => set('config_name', e.target.value)}
        error={errors.config_name}
      />

      <Input
        label="Config Key"
        required
        placeholder="e.g. max_loan_amount"
        value={form.config_key}
        onChange={(e) => set('config_key', e.target.value)}
        error={errors.config_key}
        hint="Unique identifier, use snake_case"
      />

      <Input
        label="Config Value"
        required
        placeholder="e.g. 5000000"
        value={form.config_value}
        onChange={(e) => set('config_value', e.target.value)}
        error={errors.config_value}
      />

      <Textarea
        label="Description"
        placeholder="Optional description..."
        value={form.description}
        onChange={(e) => set('description', e.target.value)}
      />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => set('is_active', !form.is_active)}
          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
            form.is_active ? 'bg-green' : 'bg-border'
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
              form.is_active ? 'translate-x-4' : 'translate-x-1'
            }`}
          />
        </button>
        <span className="text-sm text-tx2">
          {form.is_active ? 'Active' : 'Inactive'}
        </span>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" loading={loading}>
          {initial ? 'Update Config' : 'Create Config'}
        </Button>
        <Button type="button" variant="secondary" onClick={() => setForm(INITIAL)}>
          Reset
        </Button>
      </div>
    </form>
  )
}

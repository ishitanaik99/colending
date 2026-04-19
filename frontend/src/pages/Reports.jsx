import React, { useState } from 'react'
import ActionBar from '../components/layout/ActionBar'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { Download, FileText, BarChart3, Clock } from 'lucide-react'

const REPORT_TYPES = [
  {
    id: 'application_summary',
    label: 'Application Summary Report',
    description: 'Overview of all applications with status, stage, amounts and partner details.',
    icon: FileText,
    color: 'blue',
  },
  {
    id: 'partner_volume',
    label: 'Partner Volume Report',
    description: 'Loan volumes, approval rates and disbursement stats broken down by lending partner.',
    icon: BarChart3,
    color: 'teal',
  },
  {
    id: 'tat_report',
    label: 'TAT (Turn-Around-Time) Report',
    description: 'Average processing time per stage and overall TAT for completed applications.',
    icon: Clock,
    color: 'amber',
  },
]

const FORMATS = ['CSV', 'Excel', 'PDF']

export default function Reports() {
  const [selected, setSelected] = useState(null)
  const [format, setFormat] = useState('Excel')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [generating, setGenerating] = useState(false)
  const [done, setDone] = useState(false)

  const colorMap = {
    blue: { bg: 'bg-bbg', border: 'border-blue', text: 'text-btx', icon: 'text-blue' },
    teal: { bg: 'bg-tbg', border: 'border-teal', text: 'text-ttx', icon: 'text-teal' },
    amber: { bg: 'bg-abg', border: 'border-amber', text: 'text-atx', icon: 'text-amber' },
  }

  const handleDownload = () => {
    if (!selected) return
    setGenerating(true)
    setTimeout(() => {
      setGenerating(false)
      setDone(true)
      setTimeout(() => setDone(false), 3000)
    }, 1500)
  }

  return (
    <div>
      <ActionBar
        title="Reports"
        subtitle="Generate and download platform reports"
      />

      <div className="grid grid-cols-3 gap-4 mb-6">
        {REPORT_TYPES.map((r) => {
          const c = colorMap[r.color]
          const isSelected = selected === r.id
          return (
            <button
              key={r.id}
              onClick={() => setSelected(r.id)}
              className={`text-left p-5 rounded-rl border-2 transition-all ${
                isSelected
                  ? `${c.bg} ${c.border}`
                  : 'bg-surface border-border hover:border-tx3'
              }`}
            >
              <div className={`w-9 h-9 rounded-r flex items-center justify-center mb-3 ${isSelected ? c.bg : 'bg-s3'}`}>
                <r.icon size={18} className={isSelected ? c.icon : 'text-tx2'} />
              </div>
              <h3 className={`text-sm font-semibold mb-1 ${isSelected ? c.text : 'text-tx'}`}>
                {r.label}
              </h3>
              <p className="text-xs text-tx2">{r.description}</p>
            </button>
          )
        })}
      </div>

      {selected && (
        <Card>
          <h3 className="text-sm font-semibold text-tx mb-4">Report Options</h3>
          <div className="grid grid-cols-3 gap-4 mb-5">
            <div>
              <label className="block text-xs font-medium text-tx2 mb-1">From Date</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-border rounded-r bg-surface text-tx focus:outline-none focus:border-blue"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-tx2 mb-1">To Date</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-border rounded-r bg-surface text-tx focus:outline-none focus:border-blue"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-tx2 mb-1">Format</label>
              <div className="flex gap-1.5">
                {FORMATS.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFormat(f)}
                    className={`px-3 py-2 rounded-r text-xs font-medium border transition-colors ${
                      format === f
                        ? 'bg-blue text-white border-transparent'
                        : 'bg-surface text-tx2 border-border hover:border-blue'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              icon={<Download size={14} />}
              onClick={handleDownload}
              loading={generating}
            >
              {generating ? 'Generating...' : 'Download Report'}
            </Button>
            {done && (
              <span className="text-sm text-gtx font-medium">
                Report downloaded successfully!
              </span>
            )}
          </div>
        </Card>
      )}

      {!selected && (
        <div className="text-center py-12 text-tx3 text-sm">
          Select a report type above to configure and download
        </div>
      )}
    </div>
  )
}

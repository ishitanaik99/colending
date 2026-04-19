import React from 'react'

const STAGES = [
  { key: 'intake', label: 'Intake', color: 'bg-bbg', textColor: 'text-btx' },
  { key: 'bre', label: 'BRE', color: 'bg-pbg', textColor: 'text-ptx' },
  { key: 'offer', label: 'Offer', color: 'bg-abg', textColor: 'text-atx' },
  { key: 'sanction', label: 'Sanction', color: 'bg-tbg', textColor: 'text-ttx' },
  { key: 'disbursement', label: 'Disbursement', color: 'bg-gbg', textColor: 'text-gtx' },
]

export default function PipelineChart({ data = [] }) {
  const dataMap = data.reduce((acc, d) => { acc[d.stage] = d; return acc }, {})
  const maxCount = Math.max(...STAGES.map((s) => parseInt(dataMap[s.key]?.count || 0)), 1)

  return (
    <div className="space-y-3">
      {STAGES.map((stage) => {
        const item = dataMap[stage.key]
        const count = parseInt(item?.count || 0)
        const pct = Math.round((count / maxCount) * 100)

        return (
          <div key={stage.key} className="flex items-center gap-3">
            <div className="w-24 text-xs text-tx2 font-medium text-right shrink-0">
              {stage.label}
            </div>
            <div className="flex-1 h-6 bg-s3 rounded overflow-hidden">
              <div
                className={`h-full ${stage.color} rounded transition-all duration-500`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className={`w-8 text-xs font-semibold ${stage.textColor} shrink-0`}>
              {count}
            </div>
          </div>
        )
      })}
    </div>
  )
}

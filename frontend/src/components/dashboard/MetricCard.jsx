import React from 'react'
import clsx from 'clsx'

export default function MetricCard({ label, value, subtext, icon: Icon, trend, color = 'blue' }) {
  const colors = {
    blue: { bg: 'bg-bbg', text: 'text-btx', icon: 'text-blue' },
    green: { bg: 'bg-gbg', text: 'text-gtx', icon: 'text-green' },
    amber: { bg: 'bg-abg', text: 'text-atx', icon: 'text-amber' },
    red: { bg: 'bg-rbg', text: 'text-rtx', icon: 'text-red' },
    purple: { bg: 'bg-pbg', text: 'text-ptx', icon: 'text-purple' },
    teal: { bg: 'bg-tbg', text: 'text-ttx', icon: 'text-teal' },
  }
  const c = colors[color] || colors.blue

  return (
    <div className="bg-surface border border-border rounded-rl p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium text-tx2">{label}</p>
          <p className="text-2xl font-bold text-tx mt-1">{value}</p>
          {subtext && <p className="text-xs text-tx3 mt-1">{subtext}</p>}
          {trend !== undefined && (
            <p className={clsx('text-xs mt-1 font-medium', trend >= 0 ? 'text-gtx' : 'text-rtx')}>
              {trend >= 0 ? '+' : ''}{trend}% vs last month
            </p>
          )}
        </div>
        {Icon && (
          <div className={clsx('w-9 h-9 rounded-r flex items-center justify-center', c.bg)}>
            <Icon size={18} className={c.icon} />
          </div>
        )}
      </div>
    </div>
  )
}

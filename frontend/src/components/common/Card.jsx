import React from 'react'
import clsx from 'clsx'

export default function Card({ children, className, padding = true }) {
  return (
    <div
      className={clsx(
        'bg-surface border border-border rounded-rl',
        padding && 'p-5',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="text-sm font-semibold text-tx">{title}</h3>
        {subtitle && <p className="text-xs text-tx2 mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

import React from 'react'
import clsx from 'clsx'

const VARIANTS = {
  blue: 'bg-bbg text-btx',
  green: 'bg-gbg text-gtx',
  amber: 'bg-abg text-atx',
  red: 'bg-rbg text-rtx',
  purple: 'bg-pbg text-ptx',
  teal: 'bg-tbg text-ttx',
  gray: 'bg-s3 text-tx2',
}

export default function Badge({ children, variant = 'gray', className }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        VARIANTS[variant] || VARIANTS.gray,
        className
      )}
    >
      {children}
    </span>
  )
}

export function statusBadge(status) {
  const map = {
    pending: { label: 'Pending', variant: 'amber' },
    approved: { label: 'Approved', variant: 'green' },
    rejected: { label: 'Rejected', variant: 'red' },
    disbursed: { label: 'Disbursed', variant: 'blue' },
    sanctioned: { label: 'Sanctioned', variant: 'purple' },
    active: { label: 'Active', variant: 'green' },
    inactive: { label: 'Inactive', variant: 'gray' },
    in_progress: { label: 'In Progress', variant: 'teal' },
    completed: { label: 'Completed', variant: 'green' },
  }
  const cfg = map[status] || { label: status, variant: 'gray' }
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>
}

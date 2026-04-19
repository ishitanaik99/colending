import React from 'react'
import { formatDate } from '../../utils/helpers'

export default function ActivityTable({ activities = [] }) {
  if (!activities.length) {
    return (
      <div className="text-center py-8 text-tx3 text-sm">No recent activity</div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="px-0 py-2 text-left text-xs font-semibold text-tx2">Action</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-tx2">Entity</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-tx2">By</th>
            <th className="px-0 py-2 text-right text-xs font-semibold text-tx2">Time</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((a, i) => (
            <tr key={a.id || i} className="border-b border-border last:border-0">
              <td className="px-0 py-2.5 text-tx">
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-s3 text-tx2 font-mono">
                  {a.action}
                </span>
              </td>
              <td className="px-4 py-2.5 text-tx2">
                {a.entity_type} #{a.entity_id}
              </td>
              <td className="px-4 py-2.5 text-tx2">{a.performed_by || 'System'}</td>
              <td className="px-0 py-2.5 text-tx3 text-xs text-right">
                {formatDate(a.created_at)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

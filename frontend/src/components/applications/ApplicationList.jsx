import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import Badge, { statusBadge } from '../common/Badge'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function ApplicationList({ data = [], loading }) {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const STATUSES = ['All', 'pending', 'approved', 'rejected', 'sanctioned', 'disbursed']
  const PAGE_SIZE = 10

  const filtered = data.filter((a) => {
    const matchSearch = !search ||
      a.application_number?.toLowerCase().includes(search.toLowerCase()) ||
      a.customer_name?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'All' || a.status === statusFilter
    return matchSearch && matchStatus
  })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const stageLabel = (stage) => {
    const map = {
      intake: 'Intake', bre: 'BRE', offer: 'Offer',
      sanction: 'Sanction', disbursement: 'Disbursement', completed: 'Completed',
    }
    return map[stage] || stage
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <input
          type="text"
          placeholder="Search by app # or customer..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          className="px-3 py-1.5 text-sm border border-border rounded-r bg-surface text-tx placeholder-tx3 focus:outline-none focus:border-blue w-64"
        />
        <div className="flex gap-1.5">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1) }}
              className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors capitalize ${
                statusFilter === s
                  ? 'bg-blue text-white border-transparent'
                  : 'bg-surface text-tx2 border-border hover:border-blue hover:text-blue'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="ml-auto text-xs text-tx3">{filtered.length} records</div>
      </div>

      <div className="bg-surface border border-border rounded-rl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-s2">
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">App #</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Customer</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Partner</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-tx2">Loan Amount</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Status</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Stage</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Date</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-tx2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={8} className="px-4 py-12 text-center text-tx3">Loading...</td></tr>
            ) : paged.length === 0 ? (
              <tr><td colSpan={8} className="px-4 py-12 text-center text-tx3">No applications found</td></tr>
            ) : (
              paged.map((app, i) => (
                <tr key={app.id || i} className="border-b border-border last:border-0 hover:bg-s2 transition-colors">
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-blue font-medium">
                      {app.application_number}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-tx">{app.customer_name}</div>
                    <div className="text-xs text-tx3">{app.customer_pan}</div>
                  </td>
                  <td className="px-4 py-3 text-tx2">{app.partner_name || '-'}</td>
                  <td className="px-4 py-3 text-right font-medium text-tx">
                    {formatCurrency(app.loan_amount)}
                  </td>
                  <td className="px-4 py-3">{statusBadge(app.status)}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-tx2 bg-s3 px-2 py-0.5 rounded">
                      {stageLabel(app.current_stage)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-tx3">{formatDate(app.created_at)}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end">
                      <button className="p-1.5 rounded hover:bg-bbg text-tx2 hover:text-blue transition-colors">
                        <Eye size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <span className="text-xs text-tx3">
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 rounded border border-border hover:bg-s3 disabled:opacity-40 text-tx2"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-1.5 rounded border border-border hover:bg-s3 disabled:opacity-40 text-tx2"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

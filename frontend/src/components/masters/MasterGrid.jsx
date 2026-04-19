import React, { useState } from 'react'
import Badge from '../common/Badge'
import Button from '../common/Button'
import { Pencil, Trash2 } from 'lucide-react'

export default function MasterGrid({ data = [], onEdit, onDelete }) {
  const [filterCategory, setFilterCategory] = useState('All')

  const categories = ['All', ...new Set(data.map((d) => d.category))]
  const filtered = filterCategory === 'All' ? data : data.filter((d) => d.category === filterCategory)

  return (
    <div>
      {/* Category filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1 rounded text-xs font-medium border transition-colors ${
              filterCategory === cat
                ? 'bg-blue text-white border-transparent'
                : 'bg-surface text-tx2 border-border hover:border-blue hover:text-blue'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="bg-surface border border-border rounded-rl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-s2">
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Category</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Name</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Key</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Value</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Phase</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Status</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-tx2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-tx3 text-sm">
                  No master configurations found
                </td>
              </tr>
            ) : (
              filtered.map((row, i) => (
                <tr key={row.id || i} className="border-b border-border last:border-0 hover:bg-s2 transition-colors">
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-xs bg-pbg text-ptx font-medium">
                      {row.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-tx">{row.config_name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-tx2">{row.config_key}</td>
                  <td className="px-4 py-3 text-tx2 max-w-[200px] truncate">{row.config_value}</td>
                  <td className="px-4 py-3 text-tx2">{row.phase || '-'}</td>
                  <td className="px-4 py-3">
                    <Badge variant={row.is_active ? 'green' : 'gray'}>
                      {row.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(row)}
                          className="p-1.5 rounded hover:bg-bbg text-tx2 hover:text-blue transition-colors"
                        >
                          <Pencil size={13} />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(row)}
                          className="p-1.5 rounded hover:bg-rbg text-tx2 hover:text-red transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

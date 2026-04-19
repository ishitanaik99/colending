import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Settings,
  FileText,
  BarChart3,
  ChevronRight,
  Banknote,
  CheckSquare,
  PieChart,
  ClipboardList,
} from 'lucide-react'
import clsx from 'clsx'

const NAV = [
  {
    label: 'Dashboard',
    to: '/',
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: 'Masters',
    icon: Settings,
    children: [
      { label: 'View Masters', to: '/masters' },
      { label: 'Add Master', to: '/masters/new' },
    ],
  },
  {
    label: 'Applications',
    icon: FileText,
    children: [
      { label: 'All Applications', to: '/applications' },
      { label: 'Create Application', to: '/applications/new' },
      { label: 'Approved', to: '/applications/approved' },
    ],
  },
  {
    label: 'Sanction',
    to: '/sanction',
    icon: CheckSquare,
  },
  {
    label: 'Disbursement',
    to: '/disbursement',
    icon: Banknote,
  },
  {
    label: 'Analytics',
    to: '/analytics',
    icon: BarChart3,
  },
  {
    label: 'Reports',
    to: '/reports',
    icon: ClipboardList,
  },
]

function NavItem({ item }) {
  const location = useLocation()
  const [open, setOpen] = useState(() => {
    if (!item.children) return false
    return item.children.some((c) => location.pathname === c.to)
  })

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setOpen((o) => !o)}
          className={clsx(
            'w-full flex items-center gap-3 px-3 py-2 rounded-r text-sm font-medium transition-colors',
            'text-tx2 hover:text-tx hover:bg-s3'
          )}
        >
          <item.icon size={16} className="shrink-0" />
          <span className="flex-1 text-left">{item.label}</span>
          <ChevronRight
            size={14}
            className={clsx('transition-transform', open && 'rotate-90')}
          />
        </button>
        {open && (
          <div className="ml-7 mt-0.5 border-l border-border pl-3 space-y-0.5">
            {item.children.map((child) => (
              <NavLink
                key={child.to}
                to={child.to}
                end
                className={({ isActive }) =>
                  clsx(
                    'block px-2 py-1.5 rounded text-sm transition-colors',
                    isActive
                      ? 'text-blue font-semibold bg-bbg'
                      : 'text-tx2 hover:text-tx hover:bg-s3'
                  )
                }
              >
                {child.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <NavLink
      to={item.to}
      end={item.exact}
      className={({ isActive }) =>
        clsx(
          'flex items-center gap-3 px-3 py-2 rounded-r text-sm font-medium transition-colors',
          isActive
            ? 'text-blue bg-bbg font-semibold'
            : 'text-tx2 hover:text-tx hover:bg-s3'
        )
      }
    >
      <item.icon size={16} className="shrink-0" />
      {item.label}
    </NavLink>
  )
}

export default function Sidebar({ open }) {
  return (
    <aside
      className={clsx(
        'flex flex-col bg-surface border-r border-border transition-all duration-200 shrink-0',
        open ? 'w-56' : 'w-0 overflow-hidden'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-4 border-b border-border">
        <div className="w-7 h-7 rounded bg-blue flex items-center justify-center">
          <span className="text-white text-xs font-bold">LS</span>
        </div>
        <span className="font-bold text-tx text-sm tracking-tight">LendSphere</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-none py-3 space-y-0.5 px-1">
        {NAV.map((item) => (
          <NavItem key={item.label} item={item} />
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border text-xs text-tx3">
        LendSphere v1.0.0
      </div>
    </aside>
  )
}

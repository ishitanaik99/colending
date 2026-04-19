import React from 'react'
import { Menu, Bell, User, Search } from 'lucide-react'

export default function Topbar({ onMenuToggle }) {
  return (
    <header className="h-12 bg-surface border-b border-border flex items-center px-4 gap-4 shrink-0">
      <button
        onClick={onMenuToggle}
        className="p-1 rounded hover:bg-s3 text-tx2 hover:text-tx transition-colors"
      >
        <Menu size={18} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-xs">
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-tx3" />
          <input
            type="text"
            placeholder="Search applications..."
            className="w-full pl-8 pr-3 py-1.5 text-sm bg-s2 border border-border rounded focus:outline-none focus:border-blue text-tx placeholder-tx3"
          />
        </div>
      </div>

      <div className="flex-1" />

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <button className="relative p-1.5 rounded hover:bg-s3 text-tx2 hover:text-tx transition-colors">
          <Bell size={16} />
          <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-red" />
        </button>
        <div className="flex items-center gap-2 ml-1 px-2 py-1 rounded hover:bg-s3 cursor-pointer">
          <div className="w-6 h-6 rounded-full bg-blue flex items-center justify-center">
            <User size={12} className="text-white" />
          </div>
          <span className="text-sm font-medium text-tx">Admin</span>
        </div>
      </div>
    </header>
  )
}

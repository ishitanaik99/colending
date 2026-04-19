import React from 'react'
import { Link } from 'react-router-dom'
import MetricCard from '../components/dashboard/MetricCard'
import PipelineChart from '../components/dashboard/PipelineChart'
import ActivityTable from '../components/dashboard/ActivityTable'
import { statusBadge } from '../components/common/Badge'
import {
  FileText, CheckCircle, XCircle, Banknote,
  Users, TrendingUp, ArrowRight
} from 'lucide-react'
import { formatCurrency, formatDate } from '../utils/helpers'

const MOCK_PIPELINE = [
  { stage: 'intake', count: '24', amount: '14400000' },
  { stage: 'bre', count: '18', amount: '10800000' },
  { stage: 'offer', count: '31', amount: '19840000' },
  { stage: 'sanction', count: '15', amount: '9750000' },
  { stage: 'disbursement', count: '9', amount: '5940000' },
]

const MOCK_RECENT_APPS = [
  { id: 1, application_number: 'LS-20240420-A1B2', customer_name: 'Priya Sharma', partner_name: 'Axis Bank', loan_amount: 800000, status: 'approved', current_stage: 'sanction', created_at: '2024-04-20' },
  { id: 2, application_number: 'LS-20240419-C3D4', customer_name: 'Rahul Mehta', partner_name: 'HDFC Bank', loan_amount: 1200000, status: 'pending', current_stage: 'bre', created_at: '2024-04-19' },
  { id: 3, application_number: 'LS-20240419-E5F6', customer_name: 'Sneha Kapoor', partner_name: 'ICICI Bank', loan_amount: 500000, status: 'rejected', current_stage: 'bre', created_at: '2024-04-19' },
  { id: 4, application_number: 'LS-20240418-G7H8', customer_name: 'Amit Singh', partner_name: 'Kotak Mahindra', loan_amount: 2000000, status: 'disbursed', current_stage: 'disbursement', created_at: '2024-04-18' },
  { id: 5, application_number: 'LS-20240418-I9J0', customer_name: 'Deepika Rao', partner_name: 'Yes Bank', loan_amount: 750000, status: 'sanctioned', current_stage: 'sanction', created_at: '2024-04-18' },
]

const MOCK_PARTNER_VOLUME = [
  { partner_name: 'Axis Bank', count: 45, volume: 32000000 },
  { partner_name: 'HDFC Bank', count: 38, volume: 28500000 },
  { partner_name: 'ICICI Bank', count: 29, volume: 19200000 },
  { partner_name: 'Kotak Mahindra', count: 22, volume: 15800000 },
  { partner_name: 'Yes Bank', count: 18, volume: 12400000 },
]

const MOCK_ACTIVITY = [
  { id: 1, entity_type: 'application', entity_id: 1001, action: 'CREATE', performed_by: 'Admin', created_at: '2024-04-20T10:30:00Z' },
  { id: 2, entity_type: 'application', entity_id: 1001, action: 'STAGE_CHANGE', performed_by: 'Admin', created_at: '2024-04-20T11:00:00Z' },
  { id: 3, entity_type: 'partner', entity_id: 3, action: 'UPDATE', performed_by: 'System', created_at: '2024-04-19T15:20:00Z' },
  { id: 4, entity_type: 'application', entity_id: 998, action: 'UPDATE', performed_by: 'Admin', created_at: '2024-04-19T09:10:00Z' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-tx">Dashboard</h1>
        <p className="text-sm text-tx2 mt-0.5">Welcome back — here's what's happening in LendSphere today.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Applications"
          value="337"
          subtext="All time"
          icon={FileText}
          color="blue"
          trend={12}
        />
        <MetricCard
          label="Approved"
          value="235"
          subtext="69.7% approval rate"
          icon={CheckCircle}
          color="green"
          trend={8}
        />
        <MetricCard
          label="Rejected"
          value="52"
          subtext="15.4% rejection rate"
          icon={XCircle}
          color="red"
          trend={-3}
        />
        <MetricCard
          label="Total Disbursed"
          value={formatCurrency(89400000)}
          subtext="This month"
          icon={Banknote}
          color="purple"
          trend={15}
        />
      </div>

      {/* Second row: Pipeline + Partner Volume */}
      <div className="grid grid-cols-2 gap-6">
        {/* Pipeline */}
        <div className="bg-surface border border-border rounded-rl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-tx">Application Pipeline</h3>
              <p className="text-xs text-tx3">Current stage distribution</p>
            </div>
          </div>
          <PipelineChart data={MOCK_PIPELINE} />
        </div>

        {/* Partner Volume */}
        <div className="bg-surface border border-border rounded-rl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-tx">Partner Volume</h3>
              <p className="text-xs text-tx3">Top 5 by loan value (30 days)</p>
            </div>
            <Users size={16} className="text-tx3" />
          </div>
          <div className="space-y-3">
            {MOCK_PARTNER_VOLUME.map((p, i) => {
              const maxVol = MOCK_PARTNER_VOLUME[0].volume
              const pct = Math.round((p.volume / maxVol) * 100)
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-28 text-xs text-tx2 truncate shrink-0">{p.partner_name}</div>
                  <div className="flex-1 h-5 bg-s3 rounded overflow-hidden">
                    <div
                      className="h-full bg-tbg rounded"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-xs text-ttx font-medium w-20 text-right shrink-0">
                    {formatCurrency(p.volume)}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="bg-surface border border-border rounded-rl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <h3 className="text-sm font-semibold text-tx">Recent Applications</h3>
            <p className="text-xs text-tx3">Latest 5 applications</p>
          </div>
          <Link
            to="/applications"
            className="flex items-center gap-1 text-xs text-blue hover:underline font-medium"
          >
            View all <ArrowRight size={12} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-s2">
                <th className="px-5 py-3 text-left text-xs font-semibold text-tx2">App #</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Customer</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Partner</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-tx2">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-tx2">Status</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-tx2">Date</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_RECENT_APPS.map((app) => (
                <tr key={app.id} className="border-b border-border last:border-0 hover:bg-s2 transition-colors">
                  <td className="px-5 py-3 font-mono text-xs text-blue font-medium">
                    {app.application_number}
                  </td>
                  <td className="px-4 py-3 font-medium text-tx">{app.customer_name}</td>
                  <td className="px-4 py-3 text-tx2">{app.partner_name}</td>
                  <td className="px-4 py-3 text-right font-medium text-tx">
                    {formatCurrency(app.loan_amount)}
                  </td>
                  <td className="px-4 py-3">{statusBadge(app.status)}</td>
                  <td className="px-5 py-3 text-right text-xs text-tx3">
                    {formatDate(app.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity */}
      <div className="bg-surface border border-border rounded-rl p-5">
        <h3 className="text-sm font-semibold text-tx mb-4">Recent Activity</h3>
        <ActivityTable activities={MOCK_ACTIVITY} />
      </div>
    </div>
  )
}

import React from 'react'
import MetricCard from '../dashboard/MetricCard'
import { TrendingUp, CheckCircle, XCircle, Banknote } from 'lucide-react'
import { formatCurrency } from '../../utils/helpers'

const MONTHLY_DATA = [
  { month: 'Nov', applications: 42, approved: 28, amount: 21000000 },
  { month: 'Dec', applications: 55, approved: 38, amount: 28500000 },
  { month: 'Jan', applications: 48, approved: 31, amount: 19800000 },
  { month: 'Feb', applications: 63, approved: 45, amount: 33600000 },
  { month: 'Mar', applications: 71, approved: 52, amount: 41200000 },
  { month: 'Apr', applications: 58, approved: 41, amount: 29900000 },
]

const PARTNER_DATA = [
  { name: 'Axis Bank', count: 45, volume: 32000000 },
  { name: 'HDFC Bank', count: 38, volume: 28500000 },
  { name: 'ICICI Bank', count: 29, volume: 19200000 },
  { name: 'Kotak Mahindra', count: 22, volume: 15800000 },
  { name: 'Yes Bank', count: 18, volume: 12400000 },
]

function BarChart({ data, valueKey, labelKey, color = 'bg-bbg', textColor = 'text-btx' }) {
  const max = Math.max(...data.map((d) => d[valueKey]), 1)
  return (
    <div className="space-y-2.5">
      {data.map((d, i) => {
        const pct = Math.round((d[valueKey] / max) * 100)
        return (
          <div key={i} className="flex items-center gap-3">
            <div className="w-28 text-xs text-tx2 text-right truncate shrink-0">{d[labelKey]}</div>
            <div className="flex-1 h-5 bg-s3 rounded overflow-hidden">
              <div
                className={`h-full ${color} rounded transition-all duration-500`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className={`w-8 text-xs font-semibold ${textColor} shrink-0 text-right`}>
              {d[valueKey]}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function AnalyticsDashboard({ data }) {
  const metrics = data || {
    total_applications: 337,
    approved: 235,
    rejected: 52,
    total_loan_value: 174500000,
    approval_rate: 81.9,
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Applications"
          value={metrics.total_applications || 337}
          subtext="All time"
          icon={TrendingUp}
          color="blue"
          trend={12}
        />
        <MetricCard
          label="Approved"
          value={metrics.approved || 235}
          subtext={`${metrics.approval_rate || 81.9}% approval rate`}
          icon={CheckCircle}
          color="green"
          trend={8}
        />
        <MetricCard
          label="Rejected"
          value={metrics.rejected || 52}
          subtext="Declined applications"
          icon={XCircle}
          color="red"
          trend={-3}
        />
        <MetricCard
          label="Total Loan Value"
          value={formatCurrency(metrics.total_loan_value || 174500000)}
          subtext="Portfolio size"
          icon={Banknote}
          color="purple"
          trend={15}
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Monthly Applications */}
        <div className="bg-surface border border-border rounded-rl p-5">
          <h3 className="text-sm font-semibold text-tx mb-4">Monthly Applications</h3>
          <BarChart
            data={MONTHLY_DATA}
            valueKey="applications"
            labelKey="month"
            color="bg-bbg"
            textColor="text-btx"
          />
        </div>

        {/* Monthly Approvals */}
        <div className="bg-surface border border-border rounded-rl p-5">
          <h3 className="text-sm font-semibold text-tx mb-4">Monthly Approvals</h3>
          <BarChart
            data={MONTHLY_DATA}
            valueKey="approved"
            labelKey="month"
            color="bg-gbg"
            textColor="text-gtx"
          />
        </div>

        {/* Partner Volume */}
        <div className="bg-surface border border-border rounded-rl p-5 col-span-2">
          <h3 className="text-sm font-semibold text-tx mb-4">Partner Application Count</h3>
          <BarChart
            data={PARTNER_DATA}
            valueKey="count"
            labelKey="name"
            color="bg-pbg"
            textColor="text-ptx"
          />
        </div>
      </div>

      {/* Stage Distribution */}
      <div className="bg-surface border border-border rounded-rl p-5">
        <h3 className="text-sm font-semibold text-tx mb-4">Stage Distribution</h3>
        <div className="grid grid-cols-5 gap-3">
          {[
            { stage: 'Intake', count: 24, color: 'bg-bbg text-btx' },
            { stage: 'BRE', count: 18, color: 'bg-pbg text-ptx' },
            { stage: 'Offer', count: 31, color: 'bg-abg text-atx' },
            { stage: 'Sanction', count: 15, color: 'bg-tbg text-ttx' },
            { stage: 'Disbursement', count: 9, color: 'bg-gbg text-gtx' },
          ].map((s) => (
            <div key={s.stage} className={`rounded-r p-4 text-center ${s.color}`}>
              <div className="text-2xl font-bold">{s.count}</div>
              <div className="text-xs font-medium mt-1">{s.stage}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

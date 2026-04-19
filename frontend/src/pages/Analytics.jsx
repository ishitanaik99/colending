import React from 'react'
import ActionBar from '../components/layout/ActionBar'
import AnalyticsDashboard from '../components/analytics/AnalyticsDashboard'

export default function Analytics() {
  return (
    <div>
      <ActionBar
        title="Analytics"
        subtitle="Platform-wide performance metrics and insights"
      />
      <AnalyticsDashboard />
    </div>
  )
}

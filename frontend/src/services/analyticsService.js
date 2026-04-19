import api from './api'

export const getOverview = () =>
  api.get('/analytics').then((r) => r.data)

export const getTrends = (period = '30d') =>
  api.get('/analytics/trends', { params: { period } }).then((r) => r.data)

export const getPartnerAnalytics = () =>
  api.get('/analytics/partners').then((r) => r.data)

export const getStageAnalytics = () =>
  api.get('/analytics/stages').then((r) => r.data)

export const getTATReport = () =>
  api.get('/analytics/tat').then((r) => r.data)

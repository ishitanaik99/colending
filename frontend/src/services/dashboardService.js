import api from './api'

export const getDashboardStats = () => api.get('/dashboard').then((r) => r.data)
export const getMetrics = () => api.get('/dashboard/metrics').then((r) => r.data)

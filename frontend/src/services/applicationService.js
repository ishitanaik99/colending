import api from './api'

export const getApplications = (params) =>
  api.get('/applications', { params }).then((r) => r.data)

export const getApplicationById = (id) =>
  api.get(`/applications/${id}`).then((r) => r.data)

export const createApplication = (data) =>
  api.post('/applications', data).then((r) => r.data)

export const updateApplication = (id, data) =>
  api.put(`/applications/${id}`, data).then((r) => r.data)

export const deleteApplication = (id) =>
  api.delete(`/applications/${id}`).then((r) => r.data)

export const updateStage = (id, stage) =>
  api.patch(`/applications/${id}/stage`, { stage }).then((r) => r.data)

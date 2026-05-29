import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
})

export const applicationService = {
  getAll: (params = {}) => api.get('/applications/', { params }).then(r => r.data),
  getById: (id) => api.get(`/applications/${id}`).then(r => r.data),
  create: (data) => api.post('/applications/', data).then(r => r.data),
  update: (id, data) => api.put(`/applications/${id}`, data).then(r => r.data),
  delete: (id) => api.delete(`/applications/${id}`).then(r => r.data),
  getStats: () => api.get('/applications/stats').then(r => r.data),
}

export default api

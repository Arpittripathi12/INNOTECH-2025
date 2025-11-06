import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth endpoints
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data)
}

// Worker endpoints
export const workerAPI = {
  create: (data) => api.post('/workers', data),
  getById: (id) => api.get(`/workers/${id}`),
  update: (id, data) => api.put(`/workers/${id}`, data),
  search: (params) => api.get('/workers', { params })
}

// Booking endpoints
export const bookingAPI = {
  create: (data) => api.post('/bookings', data),
  getById: (id) => api.get(`/bookings/${id}`),
  updateStatus: (id, status) => api.put(`/bookings/${id}/status`, { status }),
  getUserBookings: () => api.get('/bookings/user/all')
}

// Review endpoints
export const reviewAPI = {
  create: (data) => api.post('/reviews', data),
  getWorkerReviews: (workerId) => api.get(`/reviews/worker/${workerId}`)
}

// Admin endpoints
export const adminAPI = {
  getPending: () => api.get('/admin/pending'),
  verifyWorker: (data) => api.post('/admin/verify', data),
  getAnalytics: () => api.get('/admin/analytics'),
  getAllUsers: (params) => api.get('/admin/users', { params }),
  getAllWorkers: (params) => api.get('/admin/workers', { params }),
  getAllBookings: (params) => api.get('/admin/bookings', { params }),
  getRecentActivities: () => api.get('/admin/activities'),
  getUserDetails: (id) => api.get(`/admin/users/${id}`),
  updateUserStatus: (id, data) => api.put(`/admin/users/${id}/status`, data),
  removeUser: (id) => api.delete(`/admin/users/${id}`),
  getSystemStats: () => api.get('/admin/stats'),
  exportData: (type) => api.get(`/admin/export/${type}`, { responseType: 'blob' })
}

export default api
import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });
export const itemApi = {
  list: (params) => api.get('/items', { params }),
  stats: () => api.get('/items/stats'),
  create: (data) => api.post('/items', data),
  update: (id, data) => api.put(`/items/${id}`, data),
  claim: (id) => api.patch(`/items/${id}/status`, { status: 'Claimed' }),
  remove: (id) => api.delete(`/items/${id}`)
};
export default api;

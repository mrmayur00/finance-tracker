import { http, unwrap } from './http';

export const categoryApi = {
  list: (params) => unwrap(http.get('/categories', { params })),
  get: (id) => unwrap(http.get(`/categories/${id}`)),
  create: (payload) => unwrap(http.post('/categories', payload)),
  update: (id, payload) => unwrap(http.put(`/categories/${id}`, payload)),
  remove: (id) => unwrap(http.delete(`/categories/${id}`))
};

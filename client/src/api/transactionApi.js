import { http, unwrap } from './http';

export const transactionApi = {
  list: (params) => unwrap(http.get('/transactions', { params })),
  get: (id) => unwrap(http.get(`/transactions/${id}`)),
  create: (payload) => unwrap(http.post('/transactions', payload)),
  update: (id, payload) => unwrap(http.put(`/transactions/${id}`, payload)),
  remove: (id) => unwrap(http.delete(`/transactions/${id}`))
};

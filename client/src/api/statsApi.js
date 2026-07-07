import { http, unwrap } from './http';

export const statsApi = {
  summary: (params) => unwrap(http.get('/stats/summary', { params })),
  byCategory: (params) => unwrap(http.get('/stats/by-category', { params })),
  trend: (params) => unwrap(http.get('/stats/trend', { params }))
};

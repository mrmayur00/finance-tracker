import { http, unwrap } from './http';

export const authApi = {
  register: (payload) => unwrap(http.post('/auth/register', payload)),
  login: (payload) => unwrap(http.post('/auth/login', payload))
};

import api from '../api';

export const authService = {
  login: async (payload: { email: string; password: string }) => {
    const { data } = await api.post('/auth/login', payload);
    return data;
  },
  me: async () => {
    const { data } = await api.get('/auth/me');
    return data;
  },
  logout: async () => {
    // optional server logout
    try {
      await api.post('/auth/logout');
    } catch (e) {
      // ignore
    }
    localStorage.removeItem('auth_token');
  },
};

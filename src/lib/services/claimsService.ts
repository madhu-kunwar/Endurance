import api from '../api';

export const claimsService = {
  list: async (params?: Record<string, any>) => {
    const { data } = await api.get('/claims', { params });
    return data;
  },
  get: async (id: string) => {
    const { data } = await api.get(`/claims/${id}`);
    return data;
  },
  submitForPayment: async (id: string, payload: any) => {
    const form = new FormData();
    if (payload.files) {
      payload.files.forEach((f: File) => form.append('files', f));
    }
    form.append('data', JSON.stringify(payload.data || {}));
    const { data } = await api.post(`/claims/${id}/submit-payment`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
};

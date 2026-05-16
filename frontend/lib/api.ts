import axios from 'axios';

export const api = axios.create({
  baseURL: '/api/v1',
  withCredentials: true,
});

api.interceptors.response.use(undefined, (error) => {
  if (error.response) {
    const { status } = error.response;
    if (status === 401) {
      window.location.href = '/auth/login';
    }
  }
  return Promise.reject(error);
});
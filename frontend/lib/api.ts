import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const post = (url: string, data: any) => {
  return api.post(url, data);
};

export default api;
import axios from 'axios';
import { API_URL } from '../config';

const api = axios.create({
  baseURL: `${API_URL}/api`, // 🔁 à adapter selon ton port Laravel
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: false, // passe à true si tu utilises des cookies
});

export default api;

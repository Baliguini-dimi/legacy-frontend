// Chemin : frontend/src/api/axios.js
// Instance Axios configurée pour toute l'application

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
});

// Intercepteur de requête :
// Ajoute automatiquement le token JWT dans chaque requête envoyée
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('legacy_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur de réponse :
// Si le token est expiré (401), on déconnecte et redirige vers /connexion
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('legacy_token');
      localStorage.removeItem('legacy_user');
      window.location.href = '/connexion';
    }
    return Promise.reject(error);
  }
);

export default api;

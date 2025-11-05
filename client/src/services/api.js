// src/services/api.js
import axios from 'axios';

// Vite exposes env vars as import.meta.env and only variables prefixed with VITE_ are exposed.
// Prefer using a relative "/api" during development so Vite's dev-server proxy forwards requests to the backend.
// Set VITE_API_URL in production or if you want to call an absolute backend URL.
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api'
});

API.interceptors.request.use((config)=>{
  const token = localStorage.getItem('token');
  if(token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;

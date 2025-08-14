'use client';
import axios from 'axios';

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:9010',
});

export const login = async (username: string, password: string) => {
  const form = new URLSearchParams();
  form.append('username', username);
  form.append('password', password);
  
  console.log('🔑 Enviando credenciales:', { username, password: '***' });
  console.log('🌐 URL del API:', API.defaults.baseURL);
  
  try {
    const res = await API.post('/token', form, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    console.log('✅ Login exitoso, token recibido');
    localStorage.setItem('token', res.data.access_token);
    localStorage.setItem('userRole', res.data.role);
    localStorage.setItem('username', username);
  } catch (error: any) {
    console.error('❌ Error en login:', error.response?.data || error.message);
    throw error;
  }
};

export const getUserRole = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('userRole');
  }
  return null;
};

export const getUsername = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('username');
  }
  return null;
};

export const isAdmin = () => {
  return getUserRole() === 'admin';
};

export const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('username');
  }
};

export const getStations = async () => {
  const token = localStorage.getItem('token');
  const res = await API.get('/stations/', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const createStation = async (data: {
  name: string;
  location: string;
  max_kw: number;
  is_active: boolean;
}) => {
  const token = localStorage.getItem('token');
  const res = await API.post('/stations/', data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const updateStation = async (id: number, is_active: boolean) => {
  const token = localStorage.getItem('token');
  const res = await API.put(`/stations/${id}`, { is_active }, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const loadInitialData = async () => {
  const token = localStorage.getItem('token');
  const res = await API.post('/load-initial-data', {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getStats = async () => {
  const token = localStorage.getItem('token');
  const res = await API.get('/stats', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const forceLoadData = async () => {
  const token = localStorage.getItem('token');
  const res = await API.post('/force-load-data', {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getFilteredStations = async (filters: {
  status?: string;
  min_kw?: number;
  max_kw?: number;
}) => {
  const token = localStorage.getItem('token');
  const params = new URLSearchParams();
  
  if (filters.status) params.append('status', filters.status);
  if (filters.min_kw) params.append('min_kw', filters.min_kw.toString());
  if (filters.max_kw) params.append('max_kw', filters.max_kw.toString());
  
  const res = await API.get(`/stations/filtered?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

import axios from 'axios';

// Use relative /api in development so Vite can proxy requests and avoid CORS/host issues
const base = import.meta.env.DEV ? '/api' : (import.meta.env.VITE_BASE_URL_APP ? `${import.meta.env.VITE_BASE_URL_APP}/api` : '/api');
const axiosClient = axios.create({
    baseURL: base
})

axiosClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('ACCESS_TOKEN');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

axiosClient.interceptors.response.use((response) => {
    return response;
}, (error) => {
    console.error('API error:', error);
    const {response} = error || {};
    if (response?.status === 401) {
        localStorage.removeItem('ACCESS_TOKEN');
    }
    if (response?.status === 422) {
      Error.validationErrors = response.data.errors;
      Error.message = response.data.message || 'Проверьте правильность заполнения формы';
    }
    if (response?.status >= 500) {
      Error.message = 'Ошибка сервера. Попробуйте позже.';
    }
    if (!response) {
      Error.message = 'Сервер недоступен.';
    }
    return Promise.reject(error);
})

export default axiosClient;

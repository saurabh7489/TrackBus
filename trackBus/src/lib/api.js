import axios from 'axios';
import { disconnectSocket } from './live';

const api = axios.create({
    // baseURL: import.meta.env.VITE_API_URL || 'https://trackbus-backend-zxp1.onrender.com/api'
    baseURL: import.meta.env.VITE_API_URL || 'https://trackbus-backend-zxp1.onrender.com/api'
});

api.interceptors.request.use(config => {
    const token = localStorage.getItem('trackbus-token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    r => r,
    error => {
        if (
            error.response?.status === 401 &&
            localStorage.getItem('trackbus-token')
        ) {
            disconnectSocket();
            localStorage.removeItem('trackbus-token');

            if (!location.pathname.startsWith('/login')) {
                location.assign('/login');
            }
        }

        return Promise.reject(error);
    }
);

export default api;

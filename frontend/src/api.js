import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// REQUEST INTERCEPTOR
api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem('hrms_token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);

// RESPONSE INTERCEPTOR
api.interceptors.response.use(
    (response) => response,

    (error) => {

        // HANDLE 401 / 403
        if (
            error.response &&
            (error.response.status === 401 ||
                error.response.status === 403)
        ) {

            // CLEAR INVALID SESSION
            localStorage.removeItem('hrms_token');
            localStorage.removeItem('hrms_role');

            // REDIRECT TO LOGIN
            window.location.href = '/login';
        }

        return Promise.reject(error);
    }
);

export default api;
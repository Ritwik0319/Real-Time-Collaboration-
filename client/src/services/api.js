import axios from "axios";

const api = axios.create({
    //baseURL: 'https://real-time-collaboration-zp8k.onrender.com',
    // baseURL: 'http://localhost:5000',
});

// Add a request interceptor to attach token
api.interceptors.request.use(
    (config) => {
        const user = localStorage.getItem('user');
        if (user) {
            const parsedUser = JSON.parse(user);
            if (parsedUser.token) {
                config.headers.Authorization = `Bearer ${parsedUser.token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;

import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "https://dreamhouseplan.onrender.com/api",
    timeout: 30000,
    headers: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Keep a valid session if the API is temporarily unavailable.
        if (!error.response) {
            console.error("API connection failed:", error.message);
            return Promise.reject(error);
        }

        if (error.response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            if (window.location.pathname !== "/login") {
                window.location.assign("/login");
            }
        }

        // A 403 is an authorization error, not an expired session.
        return Promise.reject(error);
    }
);

export default api;

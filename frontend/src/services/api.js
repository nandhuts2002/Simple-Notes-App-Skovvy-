import axios from 'axios';

/**
 * Axios Instance Configuration
 * Configured with base URL and JWT token interceptor
 */
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
    headers: {
        'Content-Type': 'application/json'
    }
});

/**
 * Request Interceptor
 * Automatically attaches JWT token from localStorage to Authorization header
 */
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Response Interceptor
 * Handles token expiration and unauthorized errors
 */
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid - clear localStorage and redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// ==================== AUTH APIs ====================

/**
 * Signup API
 * POST /api/auth/signup
 */
export const signup = async (firstName, lastName, email, password) => {
    const response = await api.post('/api/auth/signup', { firstName, lastName, email, password });
    return response.data;
};

/**
 * Login API
 * POST /api/auth/login
 */
export const login = async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    return response.data;
};

// ==================== NOTES APIs ====================

/**
 * Create Note API
 * POST /api/notes
 */
export const createNote = async (title, content) => {
    const response = await api.post('/api/notes', { title, content });
    return response.data;
};

/**
 * Get All Notes API
 * GET /api/notes
 */
export const getAllNotes = async () => {
    const response = await api.get('/api/notes');
    return response.data;
};

/**
 * Get Note by ID API
 * GET /api/notes/:id
 */
export const getNoteById = async (id) => {
    const response = await api.get(`/api/notes/${id}`);
    return response.data;
};

/**
 * Update Note API
 * PUT /api/notes/:id
 */
export const updateNote = async (id, title, content) => {
    const response = await api.put(`/api/notes/${id}`, { title, content });
    return response.data;
};

/**
 * Delete Note API
 * DELETE /api/notes/:id
 */
export const deleteNote = async (id) => {
    const response = await api.delete(`/api/notes/${id}`);
    return response.data;
};

export default api;

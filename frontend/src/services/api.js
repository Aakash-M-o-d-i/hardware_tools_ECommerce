import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('tekin_token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// Handle 401 responses
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('tekin_token')
            localStorage.removeItem('tekin_user')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

// ── Auth ─────────────────────────────────────────────
export const authAPI = {
    register: (data) => api.post('/register', data),
    login: (data) => api.post('/login', data),
    sendOtp: (data) => api.post('/send-otp', data),
    verifyOtp: (data) => api.post('/verify-otp', data),
    getProfile: () => api.get('/profile'),
    updateProfile: (data) => api.put('/profile', data),
}

// ── Products ─────────────────────────────────────────
export const productAPI = {
    getAll: (params) => api.get('/products', { params }),
    getById: (id) => api.get(`/products/${id}`),
    getCategories: () => api.get('/categories'),
}

// ── Cart ─────────────────────────────────────────────
export const cartAPI = {
    get: () => api.get('/cart'),
    add: (productId, quantity) => api.post('/cart', { product_id: productId, quantity }),
    update: (itemId, quantity) => api.put(`/cart/${itemId}`, { quantity }),
    remove: (itemId) => api.delete(`/cart/${itemId}`),
    clear: () => api.delete('/cart/clear'),
}

// ── Orders ───────────────────────────────────────────
export const orderAPI = {
    checkout: (data) => api.post('/checkout', data),
    getAll: (params) => api.get('/orders', { params }),
    getById: (id) => api.get(`/orders/${id}`),
}

// ── Wishlist ─────────────────────────────────────────
export const wishlistAPI = {
    get: () => api.get('/wishlist'),
    add: (productId) => api.post('/wishlist', { product_id: productId }),
    remove: (itemId) => api.delete(`/wishlist/${itemId}`),
    removeByProduct: (productId) => api.delete(`/wishlist/product/${productId}`),
}

export default api

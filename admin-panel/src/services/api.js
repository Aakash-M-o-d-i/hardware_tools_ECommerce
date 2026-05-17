import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api/admin'

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('tekin_admin_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401 || err.response?.status === 403) {
            localStorage.removeItem('tekin_admin_token')
            window.location.href = '/login'
        }
        return Promise.reject(err)
    }
)

export const adminAuthAPI = {
    login: (data) => api.post('/login', data),
}

export const adminDashboardAPI = {
    get: () => api.get('/dashboard'),
}

export const adminProductsAPI = {
    getAll: (params) => api.get('/products', { params }),
    create: (data) => api.post('/products', data),
    update: (id, data) => api.put(`/products/${id}`, data),
    delete: (id) => api.delete(`/products/${id}`),
    uploadImage: (file) => {
        const formData = new FormData()
        formData.append('image', file)
        return api.post('/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        })
    }
}

export const adminOrdersAPI = {
    getAll: (params) => api.get('/orders', { params }),
    updateStatus: (id, data) => api.put(`/orders/${id}/status`, data),
}

export const adminUsersAPI = {
    getAll: (params) => api.get('/users', { params }),
    approve: (id) => api.put(`/users/${id}/approve`),
    register: (data) => api.post('/register-user', data),
}

export const adminInventoryAPI = {
    getAll: (params) => api.get('/inventory', { params }),
    restock: (id, quantity) => api.put(`/inventory/${id}/restock`, { quantity }),
}

export const adminReportsAPI = {
    get: (params) => api.get('/reports', { params }),
}

// Also need categories from the public API
export const adminCategoriesAPI = {
    getAll: () => axios.get('/api/categories'),
    create: (data) => api.post('/categories', data),
}

export default api

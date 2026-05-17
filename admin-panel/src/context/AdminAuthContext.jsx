import { createContext, useContext, useState, useEffect } from 'react'
import { adminAuthAPI } from '../services/api'
import axios from 'axios'

const AdminAuthContext = createContext(null)

export function AdminAuthProvider({ children }) {
    const [admin, setAdmin] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('tekin_admin_token'))
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (token) {
            // Verify token by fetching profile
            axios.get('/api/profile', { headers: { Authorization: `Bearer ${token}` } })
                .then(res => setAdmin(res.data.user))
                .catch(() => logout())
                .finally(() => setLoading(false))
        } else {
            setLoading(false)
        }
    }, [token])

    const login = async (email, password) => {
        const res = await adminAuthAPI.login({ email, password })
        localStorage.setItem('tekin_admin_token', res.data.token)
        setToken(res.data.token)
        setAdmin(res.data.user)
        return res.data
    }

    const logout = () => {
        localStorage.removeItem('tekin_admin_token')
        setToken(null)
        setAdmin(null)
    }

    return (
        <AdminAuthContext.Provider value={{ admin, token, loading, login, logout, isAuthenticated: !!token }}>
            {children}
        </AdminAuthContext.Provider>
    )
}

export const useAdminAuth = () => {
    const ctx = useContext(AdminAuthContext)
    if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider')
    return ctx
}

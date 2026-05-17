import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('tekin_token'))
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (token) {
            authAPI.getProfile()
                .then(res => setUser(res.data.user))
                .catch(() => logout())
                .finally(() => setLoading(false))
        } else {
            setLoading(false)
        }
    }, [token])

    const login = async (email, password) => {
        const res = await authAPI.login({ email, password })
        // If requires_verification, don't set token — caller handles redirect
        if (res.data.requires_verification) {
            return res.data
        }
        localStorage.setItem('tekin_token', res.data.token)
        localStorage.setItem('tekin_user', JSON.stringify(res.data.user))
        setToken(res.data.token)
        setUser(res.data.user)
        return res.data
    }

    const register = async (data) => {
        const res = await authAPI.register(data)
        // Registration now requires OTP — don't set token
        return res.data
    }

    const refreshProfile = async () => {
        if (!token) return
        try {
            const res = await authAPI.getProfile()
            setUser(res.data.user)
            localStorage.setItem('tekin_user', JSON.stringify(res.data.user))
            return res.data.user
        } catch (err) {
            logout()
            throw err
        }
    }

    const logout = () => {
        localStorage.removeItem('tekin_token')
        localStorage.removeItem('tekin_user')
        setToken(null)
        setUser(null)
    }

    const value = { user, token, loading, login, register, logout, refreshProfile, isAuthenticated: !!token }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}

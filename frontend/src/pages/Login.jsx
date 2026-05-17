import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const result = await login(form.email, form.password)
            if (result.requires_verification) {
                navigate(`/verify-otp?email=${encodeURIComponent(form.email)}`)
            } else {
                navigate('/')
            }
        } catch (err) {
            // 403 = needs OTP verification
            if (err.response?.status === 403 && err.response?.data?.requires_verification) {
                navigate(`/verify-otp?email=${encodeURIComponent(err.response.data.email)}`)
            } else {
                setError(err.response?.data?.error || 'Login failed')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen">
            {/* Left Hero */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-bg-dark">
                <div className="absolute inset-0 z-0">
                    <img src="/images/login-hero.png" alt="" className="w-full h-full object-cover opacity-70" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/50 to-transparent z-10" />
                <div className="relative z-20 flex flex-col justify-between p-16 w-full">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary text-2xl">precision_manufacturing</span>
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-white">Tekin Enterprises</span>
                    </div>
                    <div className="max-w-xl">
                        <h1 className="text-5xl font-black leading-tight tracking-tight text-white mb-6 uppercase">
                            Precision <br /><span className="text-primary">Wholesale</span>
                        </h1>
                        <p className="text-lg text-slate-300 leading-relaxed max-w-md">
                            Powering the modern enterprise with high-performance industrial tools and unparalleled supply chain reliability.
                        </p>
                    </div>
                    <div className="flex gap-8 text-slate-400 text-sm font-medium">
                        <a href="#" className="hover:text-primary transition-colors">Documentation</a>
                        <a href="#" className="hover:text-primary transition-colors">Support Portal</a>
                        <a href="#" className="hover:text-primary transition-colors">Compliance</a>
                    </div>
                </div>
            </div>

            {/* Right Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 md:px-20 lg:px-32 bg-white dark:bg-bg-dark">
                <div className="w-full max-w-[480px]">
                    <div className="mb-10 text-center lg:text-left">
                        <div className="lg:hidden flex justify-center items-center gap-3 mb-8">
                            <span className="material-symbols-outlined text-primary text-3xl">precision_manufacturing</span>
                            <span className="text-xl font-bold">Tekin Enterprises</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight">Wholesale Sign In</h2>
                        <p className="mt-2 text-slate-600 dark:text-slate-400">Access your B2B account and order history.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm font-medium">{error}</div>
                        )}
                        <div>
                            <label className="block text-sm font-semibold mb-2">Email Address</label>
                            <input
                                type="email" required value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                className="input-field h-14" placeholder="e.g. buyer@company.com"
                            />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-semibold">Password</label>
                                <a href="#" className="text-xs font-bold text-primary hover:underline">Forgot Password?</a>
                            </div>
                            <input
                                type="password" required value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                className="input-field h-14" placeholder="••••••••"
                            />
                        </div>
                        <button
                            type="submit" disabled={loading}
                            className="w-full h-14 btn-primary flex items-center justify-center gap-2 text-lg"
                        >
                            {loading ? 'Signing In...' : 'Sign In'}
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800 text-center lg:text-left">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Interested in partnering with us?
                            <Link to="/register" className="text-primary font-bold hover:underline ml-1">Register for Wholesale Account</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

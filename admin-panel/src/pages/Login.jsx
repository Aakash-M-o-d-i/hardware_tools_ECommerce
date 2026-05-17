import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext'

export default function Login() {
    const { login } = useAdminAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            await login(form.email, form.password)
            navigate('/')
        } catch (err) {
            setError(err.response?.data?.error || 'Authentication failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-surface flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img src="/images/admin-login-bg.png" alt="" className="w-full h-full object-cover opacity-15" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-surface/80 via-surface/90 to-surface z-[1]" />

            <div className="w-full max-w-md relative z-10">
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary/20">
                        <span className="material-symbols-outlined text-primary text-4xl">shield_lock</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight font-display">TEKIN ENTERPRISES</h1>
                    <p className="text-admin-slate-300 text-xs mt-2 font-mono uppercase tracking-[0.2em]">Industrial B2B Wholesale Gateway</p>
                </div>

                {/* Form */}
                <div className="admin-card border border-admin-slate-500/50">
                    <div className="flex items-center gap-2 mb-6">
                        <span className="material-symbols-outlined text-green-500 text-xs">fiber_manual_record</span>
                        <span className="text-[10px] text-admin-slate-300 font-mono uppercase tracking-widest">Admin Control Room</span>
                        <span className="ml-auto text-[10px] text-admin-slate-300 font-mono">L3 Security Clearance Required</span>
                    </div>

                    {error && <div className="bg-red-900/30 text-red-400 px-4 py-3 rounded-lg text-sm mb-6 border border-red-800">{error}</div>}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold text-admin-slate-200 uppercase tracking-wider mb-2">Admin ID / Email</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-admin-slate-300 text-lg">badge</span>
                                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    className="admin-input h-12 font-mono pl-10" placeholder="ADMIN_UID_0000" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-admin-slate-200 uppercase tracking-wider mb-2">Security Password</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-admin-slate-300 text-lg">lock</span>
                                <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    className="admin-input h-12 font-mono pl-10" placeholder="••••••••••" />
                            </div>
                        </div>
                        <button type="submit" disabled={loading} className="w-full admin-btn h-12 flex items-center justify-center gap-2 uppercase tracking-wider text-sm">
                            <span className="material-symbols-outlined text-lg">login</span>
                            {loading ? 'Authenticating...' : 'Enter Control Room'}
                        </button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-admin-slate-500 flex justify-center gap-6">
                        <a href="#" className="text-[10px] text-admin-slate-300 font-mono flex items-center gap-1.5 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-xs">emergency</span> Emergency Reset
                        </a>
                        <a href="#" className="text-[10px] text-admin-slate-300 font-mono flex items-center gap-1.5 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-xs">cloud_done</span> System Online v6.2.0
                        </a>
                    </div>
                </div>

                {/* Security Notice */}
                <p className="text-[9px] text-admin-slate-300/50 text-center font-mono mt-8 leading-relaxed uppercase">
                    Property of Tekin Enterprises. Unauthorized access attempts are logged and reported to network security. Use of this system implies consent to monitoring.
                </p>
            </div>
        </div>
    )
}

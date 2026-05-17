import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
    const { register } = useAuth()
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        name: '', email: '', password: '', confirm_password: '',
        company_name: '', gstin: '', phone: '', address: '', city: '', state: '', pincode: ''
    })

    const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (form.password !== form.confirm_password) return setError('Passwords do not match')
        setError('')
        setLoading(true)
        try {
            const result = await register(form)
            navigate(`/verify-otp?email=${encodeURIComponent(result.email || form.email)}`)
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen">
            {/* Left Hero */}
            <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden bg-bg-dark">
                <div className="absolute inset-0 z-0">
                    <img src="/images/register-hero.png" alt="" className="w-full h-full object-cover opacity-60" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/60 to-transparent z-10" />
                <div className="relative z-20 flex flex-col justify-between p-16 w-full">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary text-2xl">precision_manufacturing</span>
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-white">Tekin Enterprises</span>
                    </div>
                    <div className="max-w-xl">
                        <h1 className="text-5xl font-black leading-tight tracking-tight text-white mb-6">
                            Powering Global<br /><span className="text-primary italic">Industry.</span>
                        </h1>
                        <p className="text-lg text-slate-300 leading-relaxed max-w-md mb-8">
                            Access exclusive wholesale pricing on premium industrial tools and heavy machinery. Join thousands of verified distributors worldwide.
                        </p>
                        <div className="flex gap-12">
                            <div>
                                <p className="text-3xl font-bold text-white">15k+</p>
                                <p className="text-sm text-slate-400">Products</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-white">2.4k</p>
                                <p className="text-sm text-slate-400">Distributors</p>
                            </div>
                        </div>
                    </div>
                    <p className="text-sm text-slate-500 font-medium">
                        © 2026 Tekin Enterprises Industrial Solutions.
                    </p>
                </div>
            </div>

            {/* Right Form */}
            <div className="w-full lg:w-[55%] flex flex-col justify-center items-center px-6 md:px-16 lg:px-20 bg-white dark:bg-bg-dark">
                <div className="w-full max-w-xl">
                    <div className="mb-10">
                        <div className="lg:hidden flex justify-center items-center gap-3 mb-8">
                            <span className="material-symbols-outlined text-primary text-3xl">precision_manufacturing</span>
                            <span className="text-xl font-bold">Tekin Enterprises</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight">Create Account</h2>
                        <p className="mt-2 text-slate-500">Register your business for B2B portal access.</p>
                    </div>

                    <div className="card p-8">
                        {/* Step Indicator */}
                        <div className="flex items-center gap-4 mb-8">
                            {[1, 2].map((s) => (
                                <div key={s} className="flex items-center gap-2 flex-1">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= s ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'}`}>{s}</div>
                                    <span className="text-sm font-semibold">{s === 1 ? 'Account Details' : 'Business Info'}</span>
                                    {s < 2 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`} />}
                                </div>
                            ))}
                        </div>

                        {error && <div className="bg-red-50 dark:bg-red-900/20 text-red-600 px-4 py-3 rounded-lg text-sm mb-6">{error}</div>}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {step === 1 && (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">Full Name *</label>
                                            <input type="text" required value={form.name} onChange={update('name')} className="input-field" placeholder="John Doe" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">Email Address *</label>
                                            <input type="email" required value={form.email} onChange={update('email')} className="input-field" placeholder="buyer@company.com" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">Password *</label>
                                            <input type="password" required value={form.password} onChange={update('password')} className="input-field" placeholder="Min 8 characters" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">Confirm Password *</label>
                                            <input type="password" required value={form.confirm_password} onChange={update('confirm_password')} className="input-field" placeholder="Re-enter password" />
                                        </div>
                                    </div>
                                    <button type="button" onClick={() => setStep(2)} className="w-full btn-primary py-3.5 flex items-center justify-center gap-2">
                                        Continue <span className="material-symbols-outlined">arrow_forward</span>
                                    </button>
                                </>
                            )}
                            {step === 2 && (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">Company Name</label>
                                            <input type="text" value={form.company_name} onChange={update('company_name')} className="input-field" placeholder="Your Business Pvt Ltd" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">GSTIN</label>
                                            <input type="text" value={form.gstin} onChange={update('gstin')} className="input-field" placeholder="27AAACT0000A1Z5" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">Phone Number</label>
                                        <input type="tel" value={form.phone} onChange={update('phone')} className="input-field" placeholder="+91 98765 43210" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">Business Address</label>
                                        <textarea value={form.address} onChange={update('address')} className="input-field" rows="2" placeholder="Plot 42, Industrial Area" />
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">City</label>
                                            <input type="text" value={form.city} onChange={update('city')} className="input-field" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">State</label>
                                            <input type="text" value={form.state} onChange={update('state')} className="input-field" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">Pincode</label>
                                            <input type="text" value={form.pincode} onChange={update('pincode')} className="input-field" />
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <button type="button" onClick={() => setStep(1)} className="flex-1 btn-outline py-3.5">Back</button>
                                        <button type="submit" disabled={loading} className="flex-1 btn-primary py-3.5 flex items-center justify-center gap-2">
                                            {loading ? 'Creating...' : 'Create Account'}
                                            <span className="material-symbols-outlined">how_to_reg</span>
                                        </button>
                                    </div>
                                </>
                            )}
                        </form>

                        <p className="mt-8 text-center text-sm text-slate-500">
                            Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

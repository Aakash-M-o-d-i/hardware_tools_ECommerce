import { useState, useEffect } from 'react'
import { adminUsersAPI } from '../services/api'

export default function Users() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [showRegister, setShowRegister] = useState(false)
    const [regForm, setRegForm] = useState({ name: '', email: '', password: '', phone: '', company_name: '', gstin: '' })
    const [regError, setRegError] = useState('')
    const [regLoading, setRegLoading] = useState(false)
    const [regSuccess, setRegSuccess] = useState('')

    const fetchUsers = () => {
        setLoading(true)
        adminUsersAPI.getAll({ search }).then(res => setUsers(res.data.users)).catch(() => { }).finally(() => setLoading(false))
    }
    useEffect(() => { fetchUsers() }, [search])

    const approveUser = async (id) => { await adminUsersAPI.approve(id); fetchUsers() }

    const updateReg = (field) => (e) => setRegForm({ ...regForm, [field]: e.target.value })

    const handleRegister = async (e) => {
        e.preventDefault()
        setRegError('')
        setRegSuccess('')
        setRegLoading(true)
        try {
            await adminUsersAPI.register(regForm)
            setRegSuccess('User registered successfully!')
            setRegForm({ name: '', email: '', password: '', phone: '', company_name: '', gstin: '' })
            fetchUsers()
            setTimeout(() => { setShowRegister(false); setRegSuccess('') }, 1500)
        } catch (err) {
            setRegError(err.response?.data?.error || 'Registration failed')
        } finally {
            setRegLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
                <h1 className="text-2xl font-bold">Wholesale Client Directory</h1>
                <button
                    onClick={() => setShowRegister(!showRegister)}
                    className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2"
                >
                    <span className="material-symbols-outlined text-lg">person_add</span>
                    {showRegister ? 'Close Form' : 'Register User'}
                </button>
            </div>

            {/* Register User Form */}
            {showRegister && (
                <div className="admin-card p-6">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">how_to_reg</span>
                        Register New Wholesale User
                    </h2>
                    {regError && <div className="bg-red-900/20 text-red-400 px-4 py-2.5 rounded-lg text-sm mb-4">{regError}</div>}
                    {regSuccess && <div className="bg-green-900/20 text-green-400 px-4 py-2.5 rounded-lg text-sm mb-4">{regSuccess}</div>}
                    <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-admin-slate-300 mb-1.5">Full Name *</label>
                            <input type="text" required value={regForm.name} onChange={updateReg('name')} className="admin-input" placeholder="Full name" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-admin-slate-300 mb-1.5">Email *</label>
                            <input type="email" required value={regForm.email} onChange={updateReg('email')} className="admin-input" placeholder="user@company.com" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-admin-slate-300 mb-1.5">Password *</label>
                            <input type="password" required value={regForm.password} onChange={updateReg('password')} className="admin-input" placeholder="Min 6 characters" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-admin-slate-300 mb-1.5">Phone</label>
                            <input type="tel" value={regForm.phone} onChange={updateReg('phone')} className="admin-input" placeholder="+91 98765 43210" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-admin-slate-300 mb-1.5">Company Name</label>
                            <input type="text" value={regForm.company_name} onChange={updateReg('company_name')} className="admin-input" placeholder="Business Pvt Ltd" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-admin-slate-300 mb-1.5">GSTIN</label>
                            <input type="text" value={regForm.gstin} onChange={updateReg('gstin')} className="admin-input" placeholder="27AAACT0000A1Z5" />
                        </div>
                        <div className="md:col-span-2 lg:col-span-3 flex justify-end gap-3 pt-2">
                            <button type="button" onClick={() => setShowRegister(false)} className="px-5 py-2.5 text-sm font-bold text-admin-slate-300 hover:text-white transition-colors">Cancel</button>
                            <button type="submit" disabled={regLoading} className="px-6 py-2.5 bg-green-600 hover:bg-green-500 text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50">
                                {regLoading ? (
                                    <><span className="material-symbols-outlined animate-spin text-sm">progress_activity</span> Creating...</>
                                ) : (
                                    <><span className="material-symbols-outlined text-sm">person_add</span> Register User</>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Search */}
            <div className="relative max-w-md">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-admin-slate-300">search</span>
                <input value={search} onChange={(e) => setSearch(e.target.value)} className="admin-input pl-10" placeholder="Search clients..." />
            </div>

            {/* Users Table */}
            <div className="admin-card p-0 overflow-hidden">
                <table className="w-full admin-table">
                    <thead><tr><th>Client</th><th>Company</th><th>GSTIN</th><th>Verified</th><th>Status</th><th>Joined</th><th>Action</th></tr></thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="7" className="text-center py-12"><span className="material-symbols-outlined animate-spin text-primary">progress_activity</span></td></tr>
                        ) : users.length === 0 ? (
                            <tr><td colSpan="7" className="text-center py-12 text-admin-slate-300">No users found</td></tr>
                        ) : users.map(u => (
                            <tr key={u.id} className="hover:bg-surface-hover transition-colors">
                                <td><p className="font-semibold">{u.name}</p><p className="text-xs text-admin-slate-300">{u.email}</p></td>
                                <td className="text-sm">{u.company_name || '—'}</td>
                                <td className="font-mono text-xs">{u.gstin || '—'}</td>
                                <td>
                                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${u.email_verified ? 'bg-blue-900/30 text-blue-400' : 'bg-slate-900/30 text-slate-400'}`}>
                                        {u.email_verified ? 'Verified' : 'Unverified'}
                                    </span>
                                </td>
                                <td>
                                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${u.is_approved ? 'bg-green-900/30 text-green-400' : 'bg-amber-900/30 text-amber-400'}`}>
                                        {u.is_approved ? 'Approved' : 'Pending'}
                                    </span>
                                </td>
                                <td className="text-xs text-admin-slate-300">{new Date(u.created_at).toLocaleDateString('en-IN')}</td>
                                <td>
                                    {!u.is_approved && (
                                        <button onClick={() => approveUser(u.id)} className="px-3 py-1.5 bg-green-600 hover:bg-green-500 text-white text-xs font-bold rounded transition-colors">Approve</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

import { NavLink, useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext'

const NAV_ITEMS = [
    { path: '/', label: 'Dashboard', icon: 'dashboard' },
    { path: '/products', label: 'Products', icon: 'inventory_2' },
    { path: '/orders', label: 'Orders', icon: 'local_shipping' },
    { path: '/users', label: 'Clients', icon: 'group' },
    { path: '/inventory', label: 'Inventory', icon: 'warehouse' },
    { path: '/reports', label: 'Reports', icon: 'analytics' },
]

export default function Sidebar() {
    const { admin, logout } = useAdminAuth()
    const navigate = useNavigate()

    const handleLogout = () => { logout(); navigate('/login') }

    return (
        <aside className="w-64 h-screen bg-surface-card border-r border-admin-slate-500 flex flex-col sticky top-0">
            {/* Logo */}
            <div className="p-6 border-b border-admin-slate-500">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
                        <span className="material-symbols-outlined text-xl">precision_manufacturing</span>
                    </div>
                    <div>
                        <h1 className="text-sm font-bold text-admin-slate-100">TEKIN</h1>
                        <p className="text-[10px] text-admin-slate-300 uppercase tracking-widest">Command Center</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1.5">
                {NAV_ITEMS.map(({ path, label, icon }) => (
                    <NavLink
                        key={path} to={path} end={path === '/'}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
                                ? 'bg-primary/10 text-primary font-bold border-l-2 border-primary'
                                : 'text-admin-slate-200 hover:bg-admin-slate-600 hover:text-admin-slate-100'
                            }`
                        }
                    >
                        <span className="material-symbols-outlined text-lg">{icon}</span>
                        {label}
                    </NavLink>
                ))}
            </nav>

            {/* User */}
            <div className="p-4 border-t border-admin-slate-500">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-sm">person</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold truncate">{admin?.name || 'Admin'}</p>
                        <p className="text-[10px] text-admin-slate-300">System Administrator</p>
                    </div>
                    <button onClick={handleLogout} className="p-1.5 hover:bg-admin-slate-600 rounded-lg text-admin-slate-300 hover:text-red-400 transition-colors">
                        <span className="material-symbols-outlined text-lg">logout</span>
                    </button>
                </div>
            </div>
        </aside>
    )
}

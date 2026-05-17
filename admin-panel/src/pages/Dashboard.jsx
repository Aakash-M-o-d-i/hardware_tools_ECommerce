import { useState, useEffect } from 'react'
import { adminDashboardAPI } from '../services/api'

const STATUS_COLORS = {
    pending: 'text-amber-400',
    confirmed: 'text-blue-400',
    shipped: 'text-indigo-400',
    delivered: 'text-green-400',
}

export default function Dashboard() {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        adminDashboardAPI.get().then(res => setData(res.data)).catch(() => { }).finally(() => setLoading(false))
    }, [])

    if (loading) return <div className="flex items-center justify-center h-96"><span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span></div>
    if (!data) return null

    const kpis = [
        { label: 'Monthly Sales', value: `₹${data.kpis?.monthly_sales?.toLocaleString('en-IN') || '0'}`, icon: 'payments', color: 'text-green-400' },
        { label: 'Pending Orders', value: data.kpis?.pending_orders || 0, icon: 'pending_actions', color: 'text-amber-400' },
        { label: 'Low Stock Items', value: data.kpis?.low_stock_items || 0, icon: 'inventory', color: 'text-red-400' },
        { label: 'Total Users', value: data.kpis?.total_users || 0, icon: 'group', color: 'text-blue-400' },
    ]

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold">Command Center Dashboard</h1>
                <p className="text-admin-slate-300 text-sm mt-1">Real-time operational overview for Tekin Enterprises.</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpis.map(({ label, value, icon, color }) => (
                    <div key={label} className="admin-card flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg bg-admin-slate-600 flex items-center justify-center ${color}`}>
                            <span className="material-symbols-outlined text-2xl">{icon}</span>
                        </div>
                        <div>
                            <p className="text-[10px] text-admin-slate-300 uppercase tracking-widest font-bold">{label}</p>
                            <p className="text-2xl font-bold mt-1">{value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <div className="admin-card">
                    <h3 className="font-bold mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">shopping_bag</span> Recent Orders
                    </h3>
                    <div className="space-y-3">
                        {(data.recent_orders || []).map(order => (
                            <div key={order.id} className="flex items-center justify-between py-3 border-b border-admin-slate-500 last:border-0">
                                <div>
                                    <p className="text-sm font-semibold">Order #{order.id}</p>
                                    <p className="text-xs text-admin-slate-300">{order.company_name || order.user_name}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold">₹{order.total_amount?.toLocaleString('en-IN')}</p>
                                    <p className={`text-[10px] font-bold uppercase ${STATUS_COLORS[order.status] || 'text-admin-slate-300'}`}>{order.status}</p>
                                </div>
                            </div>
                        ))}
                        {(!data.recent_orders || data.recent_orders.length === 0) && (
                            <p className="text-sm text-admin-slate-300 py-8 text-center">No recent orders</p>
                        )}
                    </div>
                </div>

                {/* Low Stock */}
                <div className="admin-card">
                    <h3 className="font-bold mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-red-400">warning</span> Critical Stock Levels
                    </h3>
                    <div className="space-y-3">
                        {(data.low_stock_products || []).map(p => (
                            <div key={p.id} className="flex items-center justify-between py-3 border-b border-admin-slate-500 last:border-0">
                                <div>
                                    <p className="text-sm font-semibold">{p.name}</p>
                                    <p className="text-xs text-admin-slate-300 font-mono">{p.model_number}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={`text-sm font-bold ${p.stock === 0 ? 'text-red-400' : 'text-amber-400'}`}>{p.stock} units</span>
                                </div>
                            </div>
                        ))}
                        {(!data.low_stock_products || data.low_stock_products.length === 0) && (
                            <p className="text-sm text-admin-slate-300 py-8 text-center">All items well stocked</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

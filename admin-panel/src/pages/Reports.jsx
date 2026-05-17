import { useState, useEffect } from 'react'
import { adminReportsAPI } from '../services/api'

export default function Reports() {
    const [data, setData] = useState(null)
    const [period, setPeriod] = useState('30')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)
        adminReportsAPI.get({ period }).then(res => setData(res.data)).catch(() => { }).finally(() => setLoading(false))
    }, [period])

    if (loading) return <div className="flex items-center justify-center h-96"><span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span></div>
    if (!data) return null

    const totalRevenue = (data.daily_revenue || []).reduce((sum, d) => sum + d.revenue, 0)
    const totalOrders = (data.daily_revenue || []).reduce((sum, d) => sum + d.orders, 0)

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Revenue & Analytics Reports</h1>
                <select value={period} onChange={(e) => setPeriod(e.target.value)} className="bg-admin-slate-600 border-none rounded-lg px-4 py-2 text-sm font-bold">
                    <option value="7">Last 7 days</option>
                    <option value="30">Last 30 days</option>
                    <option value="90">Last 90 days</option>
                </select>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="admin-card"><p className="text-[10px] text-admin-slate-300 uppercase tracking-widest font-bold">Total Revenue</p><p className="text-3xl font-bold text-green-400 mt-2">₹{totalRevenue.toLocaleString('en-IN')}</p></div>
                <div className="admin-card"><p className="text-[10px] text-admin-slate-300 uppercase tracking-widest font-bold">Total Orders</p><p className="text-3xl font-bold text-blue-400 mt-2">{totalOrders}</p></div>
                <div className="admin-card"><p className="text-[10px] text-admin-slate-300 uppercase tracking-widest font-bold">Avg. Order Value</p><p className="text-3xl font-bold text-primary mt-2">₹{totalOrders ? Math.round(totalRevenue / totalOrders).toLocaleString('en-IN') : '0'}</p></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Products */}
                <div className="admin-card">
                    <h3 className="font-bold mb-4">Top Products by Revenue</h3>
                    <div className="space-y-3">
                        {(data.top_products || []).map((p, i) => (
                            <div key={i} className="flex items-center justify-between py-2 border-b border-admin-slate-500 last:border-0">
                                <div className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded-full bg-admin-slate-600 flex items-center justify-center text-[10px] font-bold">{i + 1}</span>
                                    <p className="text-sm font-medium">{p.name}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold">₹{p.revenue?.toLocaleString('en-IN')}</p>
                                    <p className="text-[10px] text-admin-slate-300">{p.total_sold} sold</p>
                                </div>
                            </div>
                        ))}
                        {(!data.top_products || data.top_products.length === 0) && <p className="text-sm text-admin-slate-300 py-4 text-center">No data yet</p>}
                    </div>
                </div>

                {/* Category Breakdown */}
                <div className="admin-card">
                    <h3 className="font-bold mb-4">Revenue by Category</h3>
                    <div className="space-y-3">
                        {(data.category_revenue || []).map((c, i) => (
                            <div key={i} className="flex items-center justify-between py-2 border-b border-admin-slate-500 last:border-0">
                                <p className="text-sm font-medium">{c.name}</p>
                                <p className="text-sm font-bold">₹{c.revenue?.toLocaleString('en-IN')}</p>
                            </div>
                        ))}
                        {(!data.category_revenue || data.category_revenue.length === 0) && <p className="text-sm text-admin-slate-300 py-4 text-center">No data yet</p>}
                    </div>
                </div>
            </div>

            {/* Daily Revenue Table */}
            <div className="admin-card">
                <h3 className="font-bold mb-4">Daily Revenue Breakdown</h3>
                <div className="admin-card p-0 overflow-hidden">
                    <table className="w-full admin-table">
                        <thead><tr><th>Date</th><th>Orders</th><th>Revenue</th></tr></thead>
                        <tbody>
                            {(data.daily_revenue || []).map((d, i) => (
                                <tr key={i} className="hover:bg-surface-hover transition-colors">
                                    <td className="text-sm">{d.date}</td>
                                    <td className="font-bold">{d.orders}</td>
                                    <td className="font-bold text-green-400">₹{d.revenue?.toLocaleString('en-IN')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

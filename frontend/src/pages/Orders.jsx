import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { orderAPI } from '../services/api'

const STATUS_COLORS = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    confirmed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    processing: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    shipped: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
}

export default function Orders() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        orderAPI.getAll().then(res => setOrders(res.data.orders)).catch(() => { }).finally(() => setLoading(false))
    }, [])

    if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span></div>

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold mb-2">Order History</h2>
            <p className="text-slate-500 mb-8">Track your wholesale purchase orders and invoices.</p>

            {orders.length === 0 ? (
                <div className="text-center py-20 text-slate-500">
                    <span className="material-symbols-outlined text-5xl mb-4 block">receipt_long</span>
                    <p className="text-lg font-bold">No orders yet</p>
                    <Link to="/products" className="text-primary font-bold hover:underline mt-2 inline-block">Start shopping</Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map(order => (
                        <div key={order.id} className="card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary">shopping_bag</span>
                                </div>
                                <div>
                                    <p className="font-bold">Order #{order.id}</p>
                                    <p className="text-xs text-slate-500">{new Date(order.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} • {order.item_count} items</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-4 md:gap-6">
                                <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded ${STATUS_COLORS[order.status]}`}>{order.status}</span>
                                <p className="text-lg font-bold">₹{order.total_amount?.toLocaleString('en-IN')}</p>
                                <div className="flex flex-wrap items-center gap-2">
                                    <Link
                                        to={`/order/invoice/${order.id}`}
                                        className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-primary/10 hover:text-primary text-xs font-bold rounded-lg transition-all flex items-center gap-2"
                                    >
                                        <span className="material-symbols-outlined text-sm">receipt_long</span>
                                        Invoice
                                    </Link>
                                    <Link
                                        to={`/tracking/${order.id}`}
                                        className="px-4 py-2 bg-primary/10 text-primary hover:bg-primary hover:text-white text-xs font-bold rounded-lg transition-all flex items-center gap-2 shadow-sm"
                                    >
                                        <span className="material-symbols-outlined text-sm">local_shipping</span>
                                        Track Freight
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

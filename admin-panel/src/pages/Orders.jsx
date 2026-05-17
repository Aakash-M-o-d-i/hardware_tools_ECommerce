import { useState, useEffect } from 'react'
import { adminOrdersAPI } from '../services/api'

const STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
const STATUS_COLORS = {
    pending: 'bg-amber-900/30 text-amber-400',
    confirmed: 'bg-blue-900/30 text-blue-400',
    processing: 'bg-purple-900/30 text-purple-400',
    shipped: 'bg-indigo-900/30 text-indigo-400',
    delivered: 'bg-green-900/30 text-green-400',
    cancelled: 'bg-red-900/30 text-red-400',
}

export default function Orders() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [statusFilter, setStatusFilter] = useState('')
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [logisticsData, setLogisticsData] = useState({
        awb_number: '',
        shipping_carrier: 'Tekin Express',
        total_weight: '',
        pallet_count: '',
        dimensions: '',
        expected_delivery: ''
    })

    const fetchOrders = () => {
        setLoading(true)
        adminOrdersAPI.getAll({ status: statusFilter || undefined })
            .then(res => setOrders(res.data.orders))
            .catch(() => { }).finally(() => setLoading(false))
    }

    useEffect(() => { fetchOrders() }, [statusFilter])

    const updateStatus = async (orderId, newStatus) => {
        await adminOrdersAPI.updateStatus(orderId, { status: newStatus })
        fetchOrders()
    }

    const openLogisticsModal = (order) => {
        setSelectedOrder(order)
        setLogisticsData({
            awb_number: order.awb_number || '',
            shipping_carrier: order.shipping_carrier || 'Tekin Express',
            total_weight: order.total_weight || '',
            pallet_count: order.pallet_count || '',
            dimensions: order.dimensions || '',
            expected_delivery: order.expected_delivery ? order.expected_delivery.split('T')[0] : ''
        })
        setShowModal(true)
    }

    const saveLogistics = async (e) => {
        e.preventDefault()
        try {
            await adminOrdersAPI.updateStatus(selectedOrder.id, {
                ...logisticsData,
                total_weight: parseFloat(logisticsData.total_weight),
                pallet_count: parseInt(logisticsData.pallet_count)
            })
            setShowModal(false)
            fetchOrders()
        } catch (err) {
            alert('Failed to update logistics')
        }
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Order Management</h1>
            <div className="flex gap-2 flex-wrap">
                <button onClick={() => setStatusFilter('')} className={`px-4 py-2 rounded-lg text-xs font-bold uppercase ${!statusFilter ? 'bg-primary text-white' : 'bg-admin-slate-600 text-admin-slate-200'}`}>All</button>
                {STATUSES.map(s => (
                    <button key={s} onClick={() => setStatusFilter(s)} className={`px-4 py-2 rounded-lg text-xs font-bold uppercase ${statusFilter === s ? 'bg-primary text-white' : 'bg-admin-slate-600 text-admin-slate-200'}`}>{s}</button>
                ))}
            </div>
            <div className="admin-card p-0 overflow-hidden">
                <table className="w-full admin-table">
                    <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Logistics</th><th>Status Update</th></tr></thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="7" className="text-center py-12"><span className="material-symbols-outlined animate-spin text-primary">progress_activity</span></td></tr>
                        ) : orders.length === 0 ? (
                            <tr><td colSpan="7" className="text-center py-12 text-admin-slate-300">No orders found</td></tr>
                        ) : orders.map(o => (
                            <tr key={o.id} className="hover:bg-surface-hover transition-colors">
                                <td><p className="font-bold">#{o.id}</p><p className="text-[10px] text-admin-slate-300">{new Date(o.created_at).toLocaleDateString('en-IN')}</p></td>
                                <td><p className="font-semibold text-sm">{o.user_name}</p><p className="text-xs text-admin-slate-300">{o.company_name}</p></td>
                                <td className="font-mono text-sm">{o.item_count}</td>
                                <td className="font-bold">₹{o.total_amount?.toLocaleString('en-IN')}</td>
                                <td><span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${STATUS_COLORS[o.status]}`}>{o.status}</span></td>
                                <td>
                                    <button onClick={() => openLogisticsModal(o)} className="text-xs font-bold uppercase text-primary hover:underline flex items-center gap-1">
                                        <span className="material-symbols-outlined text-sm">local_shipping</span>
                                        {o.awb_number ? 'Edit' : 'Assign'} Tracking
                                    </button>
                                </td>
                                <td>
                                    <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)}
                                        className="bg-admin-slate-600 border-none rounded text-xs px-2 py-1.5 text-admin-slate-100">
                                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Logistics Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-admin-slate-700 rounded-xl w-full max-w-md shadow-2xl border border-admin-slate-600">
                        <div className="p-6 border-b border-admin-slate-600 flex justify-between items-center bg-admin-slate-700/50 rounded-t-xl">
                            <h2 className="text-xl font-bold uppercase tracking-tight italic">Update Logistics - #{selectedOrder?.id}</h2>
                            <button onClick={() => setShowModal(false)} className="text-admin-slate-400 hover:text-white transition-colors">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={saveLogistics} className="p-6 space-y-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase tracking-widest text-admin-slate-400">AWB Number</label>
                                <input required type="text" value={logisticsData.awb_number} onChange={e => setLogisticsData({ ...logisticsData, awb_number: e.target.value })}
                                    className="admin-input" placeholder="e.g., AWB-9928374651" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-admin-slate-400">Weight (lbs)</label>
                                    <input required type="number" step="0.01" value={logisticsData.total_weight} onChange={e => setLogisticsData({ ...logisticsData, total_weight: e.target.value })}
                                        className="admin-input" placeholder="1240" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-admin-slate-400">Pallets</label>
                                    <input required type="number" value={logisticsData.pallet_count} onChange={e => setLogisticsData({ ...logisticsData, pallet_count: e.target.value })}
                                        className="admin-input" placeholder="2" />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase tracking-widest text-admin-slate-400">Dimensions</label>
                                <input required type="text" value={logisticsData.dimensions} onChange={e => setLogisticsData({ ...logisticsData, dimensions: e.target.value })}
                                    className="admin-input" placeholder="48&quot; x 40&quot; x 64&quot;" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase tracking-widest text-admin-slate-400">Expected Delivery</label>
                                <input required type="date" value={logisticsData.expected_delivery} onChange={e => setLogisticsData({ ...logisticsData, expected_delivery: e.target.value })}
                                    className="admin-input" />
                            </div>
                            <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-black uppercase tracking-widest hover:bg-orange-600 transition-all shadow-xl active:scale-[0.98] mt-4">
                                Save Logistics Command
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

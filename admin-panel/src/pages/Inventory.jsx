import { useState, useEffect } from 'react'
import { adminInventoryAPI } from '../services/api'

export default function Inventory() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [showLowOnly, setShowLowOnly] = useState(false)
    const [restockQty, setRestockQty] = useState({})
    const [submitting, setSubmitting] = useState({})
    const [message, setMessage] = useState(null)

    const fetchInventory = () => {
        setLoading(true)
        adminInventoryAPI.getAll({ low_stock: showLowOnly ? 'true' : undefined })
            .then(res => setProducts(res.data.products))
            .catch(() => { }).finally(() => setLoading(false))
    }
    useEffect(() => { fetchInventory() }, [showLowOnly])

    const handleRestock = async (id) => {
        const qty = restockQty[id]
        if (!qty || qty <= 0) return

        setSubmitting({ ...submitting, [id]: true })
        try {
            await adminInventoryAPI.restock(id, parseInt(qty))
            setRestockQty({ ...restockQty, [id]: '' })
            setMessage({ type: 'success', text: 'Stock updated successfully' })
            fetchInventory()
            setTimeout(() => setMessage(null), 3000)
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to update stock' })
            setTimeout(() => setMessage(null), 3000)
        } finally {
            setSubmitting({ ...submitting, [id]: false })
        }
    }

    return (
        <div className="space-y-6">
            {message && (
                <div className={`fixed top-6 right-6 z-50 px-6 py-3 rounded-xl shadow-2xl border flex items-center gap-3 animate-slide-in ${message.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-red-500/10 border-red-500/20 text-red-500'
                    }`}>
                    <span className="material-symbols-outlined">{message.type === 'success' ? 'check_circle' : 'error'}</span>
                    <span className="font-bold text-sm tracking-wide">{message.text}</span>
                </div>
            )}

            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">Inventory & SKU Management</h1>
                <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 text-sm cursor-pointer text-admin-slate-300 hover:text-white transition-colors">
                        <input type="checkbox" checked={showLowOnly} onChange={(e) => setShowLowOnly(e.target.checked)}
                            className="w-4 h-4 rounded border-admin-slate-600 bg-admin-slate-700 text-primary focus:ring-primary focus:ring-offset-admin-slate-900" />
                        Show low stock only
                    </label>
                </div>
            </div>

            <div className="admin-card p-0 overflow-hidden border border-admin-slate-500/30">
                <table className="w-full admin-table">
                    <thead>
                        <tr className="bg-admin-slate-800/50">
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400">Product</th>
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400 text-center">SKU</th>
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400 text-center">Current Stock</th>
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400 text-center">Status</th>
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400 text-center">Restock</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-admin-slate-500/20">
                        {loading ? (
                            <tr><td colSpan="5" className="text-center py-24"><span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span></td></tr>
                        ) : products.length === 0 ? (
                            <tr><td colSpan="5" className="text-center py-20 text-admin-slate-400">No products matching the criteria</td></tr>
                        ) : products.map(p => (
                            <tr key={p.id} className="hover:bg-admin-slate-800/30 transition-colors group">
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-admin-slate-700 overflow-hidden flex-shrink-0 border border-admin-slate-500/30">
                                            {p.image_url ? (
                                                <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-admin-slate-400">
                                                    <span className="material-symbols-outlined">image</span>
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white group-hover:text-primary transition-colors">{p.name}</p>
                                            <p className="text-xs text-admin-slate-400 mt-0.5">{p.brand}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <span className="font-mono text-xs text-admin-slate-300 bg-admin-slate-800/80 px-2 py-1 rounded border border-admin-slate-500/20">
                                        {p.model_number || 'N/A'}
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <span className={`text-2xl font-black ${p.stock < 10 ? 'text-red-500' : p.stock < 50 ? 'text-amber-500' : 'text-green-500'}`}>
                                        {p.stock}
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border ${p.stock_status === 'in_stock'
                                        ? 'bg-green-500/10 text-green-500 border-green-500/20'
                                        : p.stock_status === 'low_stock'
                                            ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                            : 'bg-red-500/10 text-red-500 border-red-500/20'
                                        }`}>
                                        {p.stock_status?.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="py-4 px-6">
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="relative group/input">
                                            <input
                                                type="number"
                                                min="1"
                                                value={restockQty[p.id] || ''}
                                                onChange={(e) => setRestockQty({ ...restockQty, [p.id]: e.target.value })}
                                                className="w-20 bg-admin-slate-700/50 border border-admin-slate-600 rounded-lg text-xs font-bold px-3 py-2 text-center focus:ring-1 focus:ring-primary focus:border-primary transition-all pr-8"
                                                placeholder="Qty"
                                            />
                                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-admin-slate-500 group-focus-within/input:text-primary">Qty</span>
                                        </div>
                                        <button
                                            onClick={() => handleRestock(p.id)}
                                            disabled={submitting[p.id] || !restockQty[p.id]}
                                            className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-black uppercase rounded-lg transition-all active:scale-95 shadow-lg shadow-primary/20 flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed min-w-[100px] justify-center"
                                        >
                                            {submitting[p.id] ? (
                                                <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                                            ) : (
                                                <>
                                                    <span className="material-symbols-outlined text-sm">add_box</span>
                                                    Restock
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

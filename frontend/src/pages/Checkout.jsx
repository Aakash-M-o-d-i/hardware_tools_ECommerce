import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { orderAPI } from '../services/api'

const GST_RATE = 0.18

export default function Checkout() {
    const { items, total, clearCart } = useCart()
    const { user, refreshProfile } = useAuth()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [form, setForm] = useState({
        shipping_address: user?.address || '',
        po_number: '',
        notes: '',
    })

    const gst = Math.round(total * GST_RATE * 100) / 100
    const grandTotal = Math.round((total + gst) * 100) / 100

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            await orderAPI.checkout(form)
            await refreshProfile()
            await clearCart()
            navigate('/orders')
        } catch (err) {
            setError(err.response?.data?.error || 'Checkout failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold mb-2">Finalize Purchase Order</h2>
            <p className="text-slate-500 mb-8">Complete your business details to place the order.</p>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        {error && <div className="bg-red-50 dark:bg-red-900/20 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</div>}

                        {/* Business Details */}
                        <div className="card p-6">
                            <h3 className="font-bold mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">business</span> Business Information
                            </h3>
                            <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                                <div><p className="text-xs text-slate-500 font-bold uppercase mb-1">Company</p><p className="font-medium">{user?.company_name || '—'}</p></div>
                                <div><p className="text-xs text-slate-500 font-bold uppercase mb-1">GSTIN</p><p className="font-medium">{user?.gstin || '—'}</p></div>
                                <div><p className="text-xs text-slate-500 font-bold uppercase mb-1">Email</p><p className="font-medium">{user?.email}</p></div>
                                <div><p className="text-xs text-slate-500 font-bold uppercase mb-1">Phone</p><p className="font-medium">{user?.phone || '—'}</p></div>
                            </div>
                        </div>

                        {/* Shipping */}
                        <div className="card p-6">
                            <h3 className="font-bold mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">local_shipping</span> Shipping Details
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Delivery Address *</label>
                                    <textarea required value={form.shipping_address} onChange={(e) => setForm({ ...form, shipping_address: e.target.value })}
                                        className="input-field" rows="3" placeholder="Full delivery address with pincode" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">PO Number</label>
                                        <input value={form.po_number} onChange={(e) => setForm({ ...form, po_number: e.target.value })}
                                            className="input-field" placeholder="PO-2025-001" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">Order Notes</label>
                                        <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                                            className="input-field" placeholder="Special instructions..." />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="card p-6 h-fit sticky top-24">
                        <h3 className="font-bold mb-4">Payment Summary</h3>
                        <div className="space-y-4 text-sm mb-6">
                            {items.map(item => (
                                <div key={item.id} className="flex justify-between">
                                    <span className="text-slate-500 truncate max-w-[60%]">{item.product?.name} ×{item.quantity}</span>
                                    <span className="font-medium">₹{item.subtotal?.toLocaleString('en-IN')}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3 text-sm">
                            <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span>₹{total.toLocaleString('en-IN')}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">GST (18%)</span><span>₹{gst.toLocaleString('en-IN')}</span></div>
                            <div className="flex justify-between text-lg font-bold pt-2 border-t border-slate-200 dark:border-slate-800">
                                <span>Total</span><span className="text-primary">₹{grandTotal.toLocaleString('en-IN')}</span>
                            </div>
                        </div>
                        <button type="submit" disabled={loading} className="w-full mt-6 btn-primary py-4 flex items-center justify-center gap-2">
                            {loading ? 'Processing...' : 'Place Purchase Order'}
                            <span className="material-symbols-outlined">check_circle</span>
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}

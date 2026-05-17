import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

const GST_RATE = 0.18

export default function Cart() {
    const { items, total, loading, updateQuantity, removeItem, clearCart } = useCart()
    const navigate = useNavigate()
    const [checkoutData, setCheckoutData] = useState({ shipping_address: '', po_number: '' })

    const gst = Math.round(total * GST_RATE * 100) / 100
    const grandTotal = Math.round((total + gst) * 100) / 100

    if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span></div>

    if (items.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <span className="material-symbols-outlined text-6xl text-slate-300 mb-4 block">shopping_cart</span>
                <h2 className="text-2xl font-bold mb-2">Your Quote Cart is Empty</h2>
                <p className="text-slate-500 mb-8">Add industrial products to start building your bulk order.</p>
                <Link to="/products" className="btn-primary px-8 py-3 inline-flex items-center gap-2">
                    Browse Catalog <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold mb-2">Quote Builder & Bulk Checkout</h2>
            <p className="text-slate-500 mb-8">Review your commercial procurement items and applied volume discounts.</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Items Table */}
                <div className="lg:col-span-2">
                    <div className="card overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                            <h3 className="font-bold">Order Summary ({items.length} Items)</h3>
                            <button onClick={clearCart} className="text-red-500 text-sm font-medium hover:underline">Clear All</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-xs font-bold text-slate-500 uppercase bg-slate-50 dark:bg-slate-900/50">
                                        <th className="px-6 py-4">Item Details</th>
                                        <th className="px-6 py-4">Unit Price</th>
                                        <th className="px-6 py-4">Quantity</th>
                                        <th className="px-6 py-4 text-right">Subtotal</th>
                                        <th className="px-4 py-4"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                    {items.map(item => (
                                        <tr key={item.id}>
                                            <td className="px-6 py-6">
                                                <div className="flex gap-4">
                                                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded flex items-center justify-center shrink-0">
                                                        <span className="material-symbols-outlined text-slate-400">precision_manufacturing</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-bold">{item.product?.name}</p>
                                                        <p className="text-xs text-slate-500 mt-1">Model: {item.product?.model_number}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-6">
                                                <p className="font-medium">₹{(item.product?.wholesale_price || item.product?.price || 0).toLocaleString('en-IN')}</p>
                                            </td>
                                            <td className="px-6 py-6">
                                                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg w-fit">
                                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1">
                                                        <span className="material-symbols-outlined text-sm">remove</span>
                                                    </button>
                                                    <span className="w-10 text-center text-sm font-bold">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1">
                                                        <span className="material-symbols-outlined text-sm">add</span>
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="px-6 py-6 text-right">
                                                <p className="font-bold text-lg">₹{item.subtotal?.toLocaleString('en-IN')}</p>
                                            </td>
                                            <td className="px-4 py-6">
                                                <button onClick={() => removeItem(item.id)} className="text-slate-400 hover:text-red-500">
                                                    <span className="material-symbols-outlined">delete</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Quote Totals */}
                <div>
                    <div className="sticky top-24 card p-6">
                        <h3 className="text-lg font-bold mb-6">Quote Totals</h3>
                        <div className="flex flex-col gap-4 text-sm">
                            <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span className="font-medium">₹{total.toLocaleString('en-IN')}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">GST (18%)</span><span className="font-medium">₹{gst.toLocaleString('en-IN')}</span></div>
                            <div className="h-px bg-slate-200 dark:bg-slate-800 my-2" />
                            <div className="flex justify-between items-end">
                                <span className="text-lg font-bold">Total Amount</span>
                                <div className="text-right">
                                    <div className="text-2xl font-bold text-primary">₹{grandTotal.toLocaleString('en-IN')}</div>
                                    <div className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Including All Taxes</div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 flex flex-col gap-3">
                            <Link to="/checkout" className="w-full btn-primary py-4 flex items-center justify-center gap-2 text-center">
                                Place Purchase Order <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </Link>
                        </div>
                        <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-start gap-3">
                            <span className="material-symbols-outlined text-slate-400 text-lg">info</span>
                            <p className="text-[11px] leading-relaxed text-slate-500">
                                This quote is valid for 7 days. Final pricing may vary slightly based on shipping region and real-time inventory levels.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

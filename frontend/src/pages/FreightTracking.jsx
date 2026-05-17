import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { orderAPI } from '../services/api'

export default function FreightTracking() {
    const { orderId } = useParams()
    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        setLoading(true)
        orderAPI.getById(orderId)
            .then(res => {
                setOrder(res.data.order)
                setLoading(false)
            })
            .catch(err => {
                setError('Order not found or access denied')
                setLoading(false)
            })
    }, [orderId])

    const getStepStatus = (stepIdx) => {
        const statusMap = {
            'pending': 0,
            'confirmed': 1,
            'processing': 2,
            'shipped': 3,
            'delivered': 4
        }
        const currentIdx = statusMap[order?.status] || 0
        if (currentIdx > stepIdx) return 'completed'
        if (currentIdx === stepIdx) return 'active'
        return 'upcoming'
    }

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-bg-dark">
            <span className="material-symbols-outlined animate-spin text-primary text-5xl">progress_activity</span>
        </div>
    )

    if (error || !order) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-bg-dark flex-col gap-4">
            <span className="material-symbols-outlined text-red-500 text-6xl">error</span>
            <p className="text-xl font-bold uppercase tracking-tight italic">{error || 'Order Tracking System Offline'}</p>
        </div>
    )

    return (
        <div className="bg-slate-50 dark:bg-bg-dark font-display text-slate-900 dark:text-slate-100 min-h-screen transition-colors">
            <main className="max-w-6xl mx-auto w-full px-6 py-12">
                {/* Tracking Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <nav aria-label="Breadcrumb" className="flex text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                            <span>Home</span>
                            <span className="mx-2 text-slate-300">/</span>
                            <span>Orders</span>
                            <span className="mx-2 text-slate-300">/</span>
                            <span className="text-primary">TK-{order.id}</span>
                        </nav>
                        <h1 className="text-4xl lg:text-5xl font-black tracking-tighter uppercase italic dark:text-white">
                            Order <span className="text-primary italic">#TK-{order.id}</span>
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Placed on {new Date(order.created_at).toLocaleDateString()} • Shipped via <span className="font-black text-slate-900 dark:text-white uppercase tracking-tight italic">{order.shipping_carrier || 'Tekin Express'}</span></p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => window.location.href = `/order/invoice/${order.id}`}
                            className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-xl active:scale-95"
                        >
                            <span className="material-symbols-outlined text-lg font-bold">receipt_long</span>
                            <span>Invoice</span>
                        </button>
                        <button className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-xl active:scale-95">
                            <span className="material-symbols-outlined text-lg font-bold">help</span>
                            <span>Support</span>
                        </button>
                    </div>
                </div>

                {/* Logistics Stepper Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-primary/10 p-10 mb-12">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
                        <div className="flex items-center gap-4">
                            <div className="bg-primary/20 p-3 rounded-xl border border-primary/30 shadow-lg shadow-primary/5">
                                <span className="material-symbols-outlined text-primary text-3xl font-bold">local_shipping</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Current Logistics Status</p>
                                <p className="text-2xl font-black text-primary uppercase tracking-tight italic leading-none">
                                    {order.status} - {
                                        order.status === 'delivered'
                                            ? `Completed ${order.tracking_history?.find(h => h.status.toLowerCase() === 'delivered')?.time ? new Date(order.tracking_history.find(h => h.status.toLowerCase() === 'delivered').time).toLocaleDateString() : new Date().toLocaleDateString()}`
                                            : `Expected ${order.expected_delivery ? new Date(order.expected_delivery).toLocaleDateString() : 'TBD'}`
                                    }
                                </p>
                            </div>
                        </div>
                        <div className="text-left sm:text-right bg-slate-50 dark:bg-bg-dark/50 px-6 py-4 rounded-xl border border-slate-100 dark:border-slate-800">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">System AWB Tracking</p>
                            <p className="text-xl font-mono font-black text-slate-900 dark:text-white leading-none">{order.awb_number || 'PENDING ASSIGNMENT'}</p>
                        </div>
                    </div>

                    {/* Stepper UI */}
                    <div className="relative pt-4 pb-8">
                        <div className="absolute top-9 left-[12.5%] w-3/4 h-1.5 bg-slate-100 dark:bg-slate-800 z-0 rounded-full"></div>
                        <div className="absolute top-9 left-[12.5%] h-1.5 bg-primary z-0 rounded-full shadow-[0_0_15px_rgba(249,103,6,0.3)] transition-all duration-1000"
                            style={{ width: `${(Math.min((Object.keys({ 'pending': 0, 'confirmed': 1, 'processing': 2, 'shipped': 3, 'delivered': 4 }).indexOf(order.status) || 0), 4) / 4) * 75}%` }}></div>

                        <div className="relative flex justify-between items-start z-10 px-[12.5%]">
                            {[
                                { title: 'Order Confirmed', icon: 'check', step: 'confirmed' },
                                { title: 'Processing', icon: 'inventory_2', step: 'processing' },
                                { title: 'In Transit', icon: 'local_shipping', step: 'shipped' },
                                { title: 'Delivered', icon: 'warehouse', step: 'delivered' }
                            ].map((s, idx) => {
                                const status = getStepStatus(idx + 1)
                                return (
                                    <div key={idx} className="flex flex-col items-center text-center w-10">
                                        <div className={`size-10 rounded-full flex items-center justify-center mb-4 ring-8 ring-white dark:ring-slate-900 shadow-xl transition-all duration-500 ${status === 'completed' || status === 'active' ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600'
                                            } ${status === 'active' ? 'shadow-[0_0_20px_rgba(249,103,6,0.4)] animate-pulse' : ''}`}>
                                            <span className="material-symbols-outlined text-xl font-bold">{status === 'completed' ? 'check' : s.icon}</span>
                                        </div>
                                        <div className="absolute mt-14 w-32">
                                            <p className={`text-[10px] font-black uppercase tracking-widest ${status === 'upcoming' ? 'text-slate-300 dark:text-slate-600' : 'text-slate-900 dark:text-white'} ${status === 'active' ? 'text-primary' : ''}`}>{s.title}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Shipment Manifest Split View */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
                    {/* Left: Shipping Details & History */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* Delivery Terminal */}
                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-primary/5 p-8 relative overflow-hidden">
                            <h3 className="text-xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight italic dark:text-white relative z-10">
                                <span className="material-symbols-outlined text-primary font-bold">location_on</span> Delivery Terminal
                            </h3>
                            <div className="text-slate-600 dark:text-slate-400 space-y-2 relative z-10">
                                <p className="font-black text-slate-900 dark:text-white uppercase text-lg italic tracking-tight">{order.user_name}</p>
                                <p className="font-bold text-slate-500 text-xs mb-2 uppercase">{order.company_name}</p>
                                <p className="font-medium text-sm whitespace-pre-wrap">{order.shipping_address}</p>
                            </div>
                        </div>

                        {/* Logistic Specs */}
                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-primary/5 p-8 relative overflow-hidden">
                            <h3 className="text-xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight italic dark:text-white relative z-10">
                                <span className="material-symbols-outlined text-primary font-bold">monitoring</span> Logistic Specs
                            </h3>
                            <div className="space-y-4 relative z-10">
                                {[
                                    { label: 'Total Weight', value: `${order.total_weight || 'TBD'} lbs` },
                                    { label: 'Pallet Count', value: `${order.pallet_count || 'TBD'} Industrial Units` },
                                    { label: 'Dimensions', value: order.dimensions || 'TBD' },
                                    { label: 'Service Level', value: order.shipping_carrier || 'Express Freight', highlight: true },
                                ].map((spec, idx) => (
                                    <div key={idx} className="flex justify-between items-center bg-slate-50 dark:bg-bg-dark/50 px-4 py-3 rounded-xl border border-slate-100 dark:border-slate-800/50">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{spec.label}</span>
                                        <span className={`text-xs font-black uppercase tracking-tight italic ${spec.highlight ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>{spec.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Shipment Trace Log */}
                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-primary/5 p-8 relative overflow-hidden">
                            <h3 className="text-xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight italic dark:text-white relative z-10">
                                <span className="material-symbols-outlined text-primary font-bold">history</span> Shipment Trace Log
                            </h3>
                            <div className="space-y-6 relative z-10">
                                {order.tracking_history && order.tracking_history.length > 0 ? (
                                    <div className="relative pl-6 border-l-2 border-slate-100 dark:border-slate-800 space-y-8">
                                        {order.tracking_history.map((item, idx) => (
                                            <div key={idx} className="relative">
                                                <div className="absolute -left-[31px] top-0.5 size-[10px] rounded-full bg-primary border-4 border-white dark:border-slate-900 shadow-lg ring-4 ring-primary/10"></div>
                                                <div>
                                                    <p className="text-[9px] font-black uppercase text-slate-400 mb-1">{new Date(item.time).toLocaleString()}</p>
                                                    <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-tight italic">{item.status}</p>
                                                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">{item.location || 'TEKIN LOGISTICS'}</p>
                                                    {item.message && <p className="text-[9px] text-slate-400 mt-1 italic leading-relaxed">{item.message}</p>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-6 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                                        <p className="text-slate-400 italic text-[9px] uppercase font-black tracking-[0.2em]">Awaiting Transit Trigger</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right: Itemized Table */}
                    <div className="lg:col-span-8">
                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-primary/10 overflow-hidden h-full flex flex-col">
                            <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/20">
                                <h3 className="text-xl font-black uppercase tracking-tight italic dark:text-white">Manifest ({order.items?.length || 0} Items)</h3>
                                <div className="flex items-center gap-3 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-xl">
                                    <div className="size-2 rounded-full bg-green-500 animate-pulse"></div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600">Locked & Verified</span>
                                </div>
                            </div>

                            <div className="flex-1 overflow-x-auto">
                                <table className="w-full text-left min-w-[600px]">
                                    <thead className="bg-slate-50 dark:bg-slate-800/50">
                                        <tr>
                                            <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Inventory Product</th>
                                            <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">SKU Identifier</th>
                                            <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Qty</th>
                                            <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Unit Net</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                                        {order.items?.map((item, idx) => (
                                            <tr key={idx} className="group hover:bg-primary/5 transition-all">
                                                <td className="px-8 py-6">
                                                    <div className="flex items-center gap-5">
                                                        <div className="size-16 rounded-xl bg-slate-100 dark:bg-bg-dark border border-slate-200 dark:border-slate-800 overflow-hidden flex-shrink-0 shadow-inner">
                                                            <img className="object-cover size-full grayscale group-hover:grayscale-0 transition-all duration-500 hover:scale-110" src={item.product_image || '/assets/placeholder.png'} alt={item.product_name} />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <p className="font-black text-slate-900 dark:text-white uppercase tracking-tight italic text-sm group-hover:text-primary transition-colors">{item.product_name}</p>
                                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">{item.product_model}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6 font-mono text-[11px] font-black text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">{item.product_model || 'N/A'}</td>
                                                <td className="px-8 py-6 text-sm font-black text-center text-slate-900 dark:text-white italic">{item.quantity} units</td>
                                                <td className="px-8 py-6 text-sm font-black text-right text-slate-900 dark:text-white italic">₹{item.unit_price.toLocaleString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Summary Footer */}
                            <div className="p-10 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-200 dark:border-slate-800">
                                <div className="flex flex-col sm:flex-row justify-end items-end sm:items-center gap-10">
                                    <div className="text-right flex flex-col items-end">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic px-2">Subtotal</p>
                                        <p className="font-black text-slate-700 dark:text-slate-300 uppercase tracking-tight italic text-sm">₹{(order.total_amount - order.gst_amount).toLocaleString()}</p>
                                    </div>
                                    <div className="text-right flex flex-col items-end">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic px-2">GST (18%)</p>
                                        <p className="font-black text-slate-700 dark:text-slate-300 uppercase tracking-tight italic text-sm">₹{order.gst_amount.toLocaleString()}</p>
                                    </div>
                                    <div className="text-right flex flex-col items-end bg-primary/10 border border-primary/20 rounded-2xl px-6 py-4 shadow-xl shadow-primary/5">
                                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2 pl-1 italic">Total Command Value</p>
                                        <p className="text-4xl font-black text-primary uppercase tracking-tighter italic leading-none">₹{order.total_amount.toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

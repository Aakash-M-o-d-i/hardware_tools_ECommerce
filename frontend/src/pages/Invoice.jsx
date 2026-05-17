import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { orderAPI } from '../services/api'

export default function Invoice() {
    const { orderId } = useParams()
    const navigate = useNavigate()
    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        orderAPI.getById(orderId)
            .then(res => {
                setOrder(res.data.order)
                setLoading(false)
            })
            .catch(() => setLoading(false))
    }, [orderId])

    const handlePrint = () => {
        window.print()
    }

    if (loading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center font-display uppercase font-black animate-pulse text-slate-400">Initializing Secure Protocol...</div>
    if (!order) return <div className="min-h-screen bg-slate-50 flex items-center justify-center font-display uppercase font-black text-red-500">ACCESS DENIED: ORDER DATA NOT FOUND</div>

    const subtotal = order.total_amount - (order.gst_amount || 0)
    const invoiceDate = new Date(order.created_at).toLocaleDateString()
    const invoiceNumber = `INV-TK-${order.id}-${new Date(order.created_at).getFullYear()}`

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-bg-dark text-slate-900 font-display p-4 md:p-8 print:p-0 transition-all">
            {/* Control Bar (Hidden on Print) */}
            <div className="max-w-5xl mx-auto mb-8 flex justify-between items-center print:hidden bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors"
                >
                    <span className="material-symbols-outlined text-sm">arrow_back</span>
                    Abort & Return
                </button>
                <div className="flex gap-4">
                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-3 px-6 py-3 bg-primary text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary/90 transition-all shadow-xl active:scale-95"
                    >
                        <span className="material-symbols-outlined text-lg">print</span>
                        Execute Print Command
                    </button>
                </div>
            </div>

            {/* Invoice Document */}
            <div className="max-w-5xl mx-auto border-2 border-slate-900 p-8 md:p-16 relative overflow-hidden bg-white shadow-2xl print:shadow-none print:border-none print:p-0">
                {/* Tech Watermark Overlay */}
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none select-none">
                    <span className="material-symbols-outlined text-[300px] rotate-12">precision_manufacturing</span>
                </div>

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16 relative z-10">
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="bg-slate-900 p-2 rounded-lg text-white">
                                <span className="material-symbols-outlined text-4xl">precision_manufacturing</span>
                            </div>
                            <div>
                                <h1 className="text-3xl font-black tracking-tight uppercase leading-none text-slate-900">TEKIN <span className="text-primary italic">ENTERPRISES</span></h1>
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mt-1 italic">Industrial Procurement Division</p>
                            </div>
                        </div>
                        <div className="text-[11px] font-bold text-slate-500 leading-relaxed uppercase tracking-wider">
                            <p>Plot No. 42, Industrial Area Phase II</p>
                            <p>Chandigarh, PB 160002, India</p>
                            <p>GSTIN: 03AAACT1234A1Z5</p>
                            <p>Contact: +91 98765 43210 | support@tekin.com</p>
                        </div>
                    </div>
                    <div className="text-left md:text-right flex flex-col items-start md:items-end">
                        <h2 className="text-6xl font-black text-slate-100 uppercase italic tracking-tighter mb-4">INVOICE</h2>
                        <div className="space-y-1">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">COMMAND IDENTIFIER</p>
                            <p className="text-xl font-black text-slate-900 tracking-tight italic">{invoiceNumber}</p>
                        </div>
                    </div>
                </div>

                <hr className="border-slate-900 border-t-2 mb-12 opacity-10" />

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 relative z-10">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Issue Date</p>
                        <p className="text-sm font-black uppercase italic tracking-tight text-slate-900">{invoiceDate}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Order Reference</p>
                        <p className="text-sm font-black uppercase italic tracking-tight text-slate-900">TK-{order.id}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">P.O. Number</p>
                        <p className="text-sm font-black uppercase italic tracking-tight text-slate-900">{order.po_number || 'SYSTEM-DIRECT'}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Payment Status</p>
                        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${order.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {order.payment_status}
                        </span>
                    </div>
                </div>

                {/* Billing/Shipping Terminals */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16 relative z-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary text-xl">account_balance</span>
                            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 italic">Bill To Terminal</h3>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-slate-900 space-y-2">
                            <p className="font-black text-slate-900 uppercase italic text-lg tracking-tight">{order.company_name}</p>
                            <p className="font-bold text-slate-500 text-xs uppercase mb-2">ATTN: {order.user_name}</p>
                            <p className="font-medium text-xs leading-relaxed text-slate-600 uppercase tracking-wide whitespace-pre-wrap">{order.shipping_address}</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary text-xl">local_shipping</span>
                            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 italic">Ship To Terminal</h3>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-slate-300 space-y-2">
                            <p className="font-black text-slate-900 uppercase italic text-lg tracking-tight">{order.company_name}</p>
                            <p className="font-bold text-slate-500 text-xs uppercase mb-2">ATTN: {order.user_name}</p>
                            <p className="font-medium text-xs leading-relaxed text-slate-600 uppercase tracking-wide whitespace-pre-wrap">{order.shipping_address}</p>
                        </div>
                    </div>
                </div>

                {/* Procurement Table */}
                <div className="mb-16 relative z-10 overflow-hidden border-2 border-slate-900 rounded-2xl">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-900 text-white">
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em]">Item Descriptor</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em]">Model/SKU</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-center">Qty</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-right">Unit Net</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-right">Line Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-slate-100 italic">
                            {order.items?.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-5">
                                        <p className="font-black text-slate-900 uppercase tracking-tight text-sm leading-none">{item.product_name}</p>
                                    </td>
                                    <td className="px-6 py-5 font-mono text-[10px] font-bold text-slate-500 uppercase">{item.product_model || 'N/A'}</td>
                                    <td className="px-6 py-5 text-sm font-black text-center text-slate-900">{item.quantity}</td>
                                    <td className="px-6 py-5 text-sm font-black text-right text-slate-900">₹{item.unit_price.toLocaleString()}</td>
                                    <td className="px-6 py-5 text-sm font-black text-right text-slate-900">₹{item.subtotal.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Final Calculation */}
                <div className="flex justify-end mb-16 relative z-10">
                    <div className="w-full md:w-80 space-y-4">
                        <div className="flex justify-between items-center px-2">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Manifest Subtotal</span>
                            <span className="text-sm font-black text-slate-900 italic">₹{subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center px-2">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GST Surcharge (18%)</span>
                            <span className="text-sm font-black text-slate-900 italic">₹{(order.gst_amount || 0).toLocaleString()}</span>
                        </div>
                        {order.discount_amount > 0 && (
                            <div className="flex justify-between items-center px-2">
                                <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">Command Discount</span>
                                <span className="text-sm font-black text-green-600 italic">-₹{order.discount_amount.toLocaleString()}</span>
                            </div>
                        )}
                        <div className="bg-slate-900 p-6 rounded-2xl flex justify-between items-center shadow-2xl">
                            <span className="text-[10px] font-black text-white/50 uppercase tracking-[0.2em] italic">Net Payable</span>
                            <span className="text-3xl font-black text-white italic tracking-tighter leading-none">₹{order.total_amount.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Terms and Stamp */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-12 relative z-10">
                    <div className="max-w-md">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900 mb-4 italic">Standard Command Terms</h4>
                        <ol className="text-[9px] font-bold text-slate-500 uppercase tracking-wide space-y-2 list-decimal pl-4">
                            <li>All items remain the legal property of Tekin Enterprises until full settlement.</li>
                            <li>Interest at 18% per annum will be charged on overdue payments.</li>
                            <li>Standard RMA policies apply for technical defects within 7 days of delivery.</li>
                            <li>Subject to Chandigarh Jurisdiction only.</li>
                        </ol>
                    </div>
                    <div className="text-center">
                        <div className="size-24 border-2 border-slate-200 rounded-full flex items-center justify-center mb-4 mx-auto opacity-30 select-none">
                            <span className="text-[8px] font-black uppercase text-slate-300 -rotate-12">Digital Seal Verified</span>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-900 leading-none">Authorized Signatory</p>
                        <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Tekin Logistics Command</p>
                    </div>
                </div>

                {/* Footer Utility */}
                <div className="mt-20 pt-8 border-t border-slate-100 flex justify-between items-center text-[8px] font-bold text-slate-400 uppercase tracking-[0.3em]">
                    <p>Generated Securely via Tekin B2B Platform Node.0821</p>
                    <p>© {new Date().getFullYear()} Tekin Enterprises</p>
                </div>
            </div>
        </div>
    )
}

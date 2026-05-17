import { useState } from 'react'

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        subject: 'Wholesale Inquiry',
        message: ''
    })

    const contactMethods = [
        { icon: 'apartment', label: 'Global Headquarters', value: '77 Precision Industrial Park, Logistics Zone 4, IN', color: 'bg-primary' },
        { icon: 'mail', label: 'Wholesale Dispatch', value: 'wholesale@tekin-industrial.com', color: 'bg-slate-900 dark:bg-slate-800' },
        { icon: 'call', label: 'Direct Logistics', value: '+1 (800) 555-TEKIN', color: 'bg-slate-900 dark:bg-slate-800' }
    ]

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Dispatching Inquiry:', formData)
        alert('Transmission Received. Our logistics team will contact you within 4 hours.')
    }

    return (
        <div className="bg-slate-50 dark:bg-bg-dark min-h-screen transition-colors">
            {/* Split Hero Section */}
            <div className="flex flex-col lg:flex-row min-h-[600px] border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-bg-dark">
                {/* Left: Contact Info Info */}
                <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center gap-12 border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-slate-800">
                    <div>
                        <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Communication Terminal v4.2</span>
                        <h1 className="text-5xl lg:text-7xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tighter italic">
                            Inquiry <span className="text-primary italic">Dispatch</span>
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-xl font-medium max-w-lg leading-relaxed italic">
                            Direct connection to Tekin's global wholesale logistics and procurement department.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {contactMethods.map((m, i) => (
                            <div key={i} className="flex items-center gap-6 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-primary/30 transition-all bg-white dark:bg-slate-900/50 group shadow-lg shadow-transparent hover:shadow-slate-200/20 dark:hover:shadow-black/20">
                                <div className={`size-14 rounded-xl flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform ${m.color} shadow-lg shadow-black/10`}>
                                    <span className="material-symbols-outlined font-bold text-2xl">{m.icon}</span>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{m.label}</p>
                                    <p className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight italic">{m.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center gap-8 pt-6">
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="size-12 rounded-full border-4 border-white dark:border-bg-dark bg-slate-200 overflow-hidden shadow-lg">
                                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Agent" className="w-full h-full object-cover grayscale" />
                                </div>
                            ))}
                        </div>
                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-relaxed">
                            <span className="text-primary">8 Support Specialists</span><br />Available for immediate dispatch
                        </p>
                    </div>
                </div>

                {/* Right: Inquiry Form */}
                <div className="lg:w-1/2 p-12 lg:p-24 bg-slate-50 dark:bg-bg-dark/50 flex flex-col justify-center">
                    <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-primary/10 rounded-3xl p-10 lg:p-16 shadow-2xl relative overflow-hidden group">
                        {/* Decorative Background Icon */}
                        <div className="absolute -top-10 -right-10 opacity-[0.03] group-hover:rotate-12 group-hover:scale-110 transition-all duration-1000">
                            <span className="material-symbols-outlined text-[20rem] font-bold">send</span>
                        </div>

                        <div className="relative z-10 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-1 italic">Procurement Officer Name</label>
                                    <input
                                        className="w-full bg-slate-50 dark:bg-bg-dark border border-slate-200 dark:border-primary/20 rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-300 text-sm"
                                        placeholder="Full Name"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-1 italic">Company / Entity</label>
                                    <input
                                        className="w-full bg-slate-50 dark:bg-bg-dark border border-slate-200 dark:border-primary/20 rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-300 text-sm"
                                        placeholder="Business Name"
                                        required
                                        value={formData.company}
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-1 italic">Electronic Correspondence</label>
                                <input
                                    className="w-full bg-slate-50 dark:bg-bg-dark border border-slate-200 dark:border-primary/20 rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-300 text-sm"
                                    placeholder="email@company-industrial.com"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-1 italic">Logistics Subject</label>
                                <select
                                    className="w-full bg-slate-50 dark:bg-bg-dark border border-slate-200 dark:border-primary/20 rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all font-black text-slate-900 dark:text-white text-sm appearance-none cursor-pointer"
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                >
                                    <option>Wholesale Inquiry</option>
                                    <option>Freight Cost Analysis</option>
                                    <option>Custom Manufacturing Quote</option>
                                    <option>Global Distribution Partnership</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-1 italic">Transmission Details</label>
                                <textarea
                                    className="w-full bg-slate-50 dark:bg-bg-dark border border-slate-200 dark:border-primary/20 rounded-xl px-5 py-4 h-32 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-300 text-sm resize-none"
                                    placeholder="Specify product codes, volume targets, and logistical requirements..."
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                ></textarea>
                            </div>

                            <button className="w-full bg-primary text-bg-dark font-black py-5 rounded-xl uppercase tracking-[0.3em] hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 active:scale-[0.98] flex items-center justify-center gap-3 italic">
                                <span>Commit Dispatch</span>
                                <span className="material-symbols-outlined font-black">send</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Map Placeholder / Full Width Banner */}
            <div className="w-full h-[400px] bg-slate-900 relative grayscale group transition-all duration-1000 hover:grayscale-0">
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-4">
                    <span className="text-primary font-black tracking-[0.4em] text-[10px] uppercase mb-4 animate-pulse">Establishing Live Connection...</span>
                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4 italic">Global Distribution Network</h3>
                    <p className="text-slate-400 max-w-lg mx-auto font-medium text-sm">Directly supplying to over 42 regional industrial hubs worldwide. Real-time logistical tracking available for all wholesale shipments.</p>
                </div>
                <img
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
                    alt="Warehouse Map"
                    className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-[2000ms]"
                />
            </div>
        </div>
    )
}

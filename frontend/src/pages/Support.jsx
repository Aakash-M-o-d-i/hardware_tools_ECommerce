import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Support() {
    const [search, setSearch] = useState('')

    const modules = [
        { title: 'Choosing the Right Grit', subtitle: 'Surface Finish Optimization', icon: 'texture', img: '/assets/support/grit.png' },
        { title: 'Blade Selection Guide', subtitle: 'Material Compatibility Matrix', icon: 'precision_manufacturing', img: '/assets/support/blades.png' },
        { title: 'Motor Calibration', subtitle: 'RPM & Torque Alignment', icon: 'settings_input_component', img: '/assets/support/motor.png' },
        { title: 'Pressure Settings', subtitle: 'Hydraulic System Specs', icon: 'speed', img: '/assets/support/pressure.png' },
        { title: 'Lubrication Cycles', subtitle: 'Preventative Maintenance', icon: 'oil_barrel', img: '/assets/support/lubrication.png' },
        { title: 'Circuit Diagnostics', subtitle: 'Voltage Flow Analysis', icon: 'electric_bolt', img: '/assets/support/circuit.png' },
    ]

    return (
        <div className="bg-slate-50 dark:bg-bg-dark min-h-screen transition-colors">
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="relative h-[400px] rounded-2xl overflow-hidden bg-slate-900 flex flex-col justify-end p-8 lg:p-12 border border-primary/20 shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/60 to-transparent z-10"></div>
                    <img
                        src="/assets/support/support-hero.png"
                        alt="Support Hero"
                        className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
                    />
                    <div className="relative z-20">
                        <span className="bg-primary text-bg-dark text-[10px] font-black px-3 py-1 rounded uppercase tracking-[0.2em] mb-4 inline-block">
                            B2B Technical Portal
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-black text-white mb-3 uppercase tracking-tighter italic">
                            The <span className="text-primary">Diagnostic</span> Center
                        </h1>
                        <p className="text-slate-300 max-w-2xl text-lg font-medium leading-relaxed">
                            Centralized technical intelligence for industrial tool performance and troubleshooting.
                        </p>
                    </div>
                </div>

                {/* Massive Search Bar Overlay */}
                <div className="relative -mt-10 z-30 max-w-5xl mx-auto px-6">
                    <div className="flex w-full items-stretch rounded-xl h-20 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-primary/30 overflow-hidden bg-white dark:bg-slate-900">
                        <div className="text-primary flex items-center justify-center pl-8">
                            <span className="material-symbols-outlined text-3xl font-bold">search</span>
                        </div>
                        <input
                            className="w-full bg-transparent border-none text-slate-900 dark:text-white focus:ring-0 px-6 text-lg placeholder:text-slate-400 font-medium"
                            placeholder="Search troubleshooting guides, error codes, or tool manuals..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button className="bg-primary text-bg-dark px-10 font-black text-sm uppercase tracking-widest hover:bg-primary/90 transition-all active:scale-95">
                            Search Library
                        </button>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left: Diagnostics Grid */}
                    <div className="lg:col-span-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-black flex items-center gap-3 uppercase tracking-tight dark:text-white">
                                <span className="material-symbols-outlined text-primary text-3xl font-bold">grid_view</span>
                                Quick Diagnostics
                            </h2>
                            <Link to="/manuals" className="text-xs font-black text-primary hover:underline uppercase tracking-widest">
                                View Technical Docs
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {modules.map((m, i) => (
                                <div key={i} className="group relative aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-primary/10 bg-slate-800 flex flex-col justify-end p-6 cursor-pointer hover:border-primary/50 transition-all shadow-xl hover:-translate-y-1">
                                    <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/20 to-transparent opacity-90 z-10"></div>
                                    <img
                                        src={m.img}
                                        alt={m.title}
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale"
                                    />
                                    <div className="relative z-20">
                                        <div className="bg-primary/20 backdrop-blur-md size-10 rounded-lg flex items-center justify-center mb-3 border border-primary/30">
                                            <span className="material-symbols-outlined text-primary font-bold">{m.icon}</span>
                                        </div>
                                        <p className="text-white text-lg font-black leading-tight uppercase italic">{m.title}</p>
                                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1 group-hover:text-primary transition-colors">
                                            {m.subtitle}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Support Ticket Form */}
                    <div className="lg:col-span-4">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-primary/20 rounded-2xl p-8 sticky top-28 shadow-2xl">
                            <div className="flex items-center gap-3 mb-8">
                                <span className="material-symbols-outlined text-primary text-3xl font-bold">confirmation_number</span>
                                <h2 className="text-xl font-black uppercase tracking-tight dark:text-white">Technical Ticket</h2>
                            </div>

                            <form className="space-y-5">
                                <div>
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">Tool Batch ID</label>
                                    <input className="w-full bg-slate-50 dark:bg-bg-dark border border-slate-200 dark:border-primary/20 rounded-xl text-slate-900 dark:text-white p-4 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all text-sm font-bold" placeholder="Serial range or batch #" type="text" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">Issue Category</label>
                                    <select className="w-full bg-slate-50 dark:bg-bg-dark border border-slate-200 dark:border-primary/20 rounded-xl text-slate-900 dark:text-white p-4 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all text-sm font-bold appearance-none">
                                        <option>Mechanical Failure</option>
                                        <option>Electrical Malfunction</option>
                                        <option>Precision Drift</option>
                                        <option>Software Error</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">Detailed Report</label>
                                    <textarea className="w-full bg-slate-50 dark:bg-bg-dark border border-slate-200 dark:border-primary/20 rounded-xl text-slate-900 dark:text-white p-4 h-32 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all text-sm font-medium resize-none" placeholder="Describe clinical symptoms and conditions..."></textarea>
                                </div>
                                <button className="w-full bg-primary text-bg-dark font-black py-4 rounded-xl uppercase tracking-widest hover:bg-primary/90 transition-all flex items-center justify-center gap-3 shadow-xl shadow-primary/20 active:scale-95">
                                    <span>Initiate Dispatch</span>
                                    <span className="material-symbols-outlined font-bold">send</span>
                                </button>
                            </form>

                            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-primary/10">
                                <div className="flex items-center gap-4 p-5 rounded-2xl bg-primary/5 border border-primary/20">
                                    <div className="size-12 bg-primary rounded-xl flex items-center justify-center text-bg-dark shadow-lg shadow-primary/30">
                                        <span className="material-symbols-outlined font-bold">headset_mic</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Elite Support</p>
                                        <p className="text-lg font-black text-primary leading-none">+1 (800) TEKIN-PRO</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Specs CTA */}
                <div className="mt-20 bg-white dark:bg-slate-900 rounded-2xl p-10 border-l-8 border-primary shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-8">
                        <div className="bg-slate-100 dark:bg-bg-dark p-4 rounded-xl">
                            <span className="material-symbols-outlined text-5xl text-primary font-bold">description</span>
                        </div>
                        <div>
                            <h3 className="text-2xl font-black uppercase tracking-tight dark:text-white italic">Blueprint Archive Access</h3>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">Download high-precision technical manuals and CAD files for wholesale procurement.</p>
                        </div>
                    </div>
                    <Link to="/manuals" className="px-10 py-4 bg-bg-dark dark:bg-primary text-white dark:text-bg-dark rounded-xl font-black hover:opacity-90 transition-all uppercase tracking-widest text-sm shadow-xl shrink-0">
                        Open Specs Catalog
                    </Link>
                </div>
            </main>
        </div>
    )
}

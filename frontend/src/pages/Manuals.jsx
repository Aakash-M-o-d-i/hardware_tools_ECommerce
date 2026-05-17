import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Manuals() {
    const [search, setSearch] = useState('')

    const brands = [
        { name: 'Bosch Professional', icon: 'build' },
        { name: 'DeWalt Tools', icon: 'construction' },
        { name: 'Makita Industrial', icon: 'handyman' },
        { name: 'Milwaukee', icon: 'settings_input_component' },
    ]

    const documents = [
        { name: 'GSR 18V-55 Professional Drill', doc: 'Service Manual & Parts List (v2.4)', brand: 'Bosch', model: '18V-BRUSHLESS', year: '2023', type: 'pdf' },
        { name: 'DCD996 Hammer Drill', doc: 'Full Schematic Blueprint', brand: 'DeWalt', model: 'XR-20V-MAX', year: '2024', type: 'schematic' },
        { name: 'LS1019L Compound Miter Saw', doc: 'Operation & Safety Manual', brand: 'Makita', model: '10INCH-DUAL', year: '2022', type: 'pdf' },
        { name: 'M18 FUEL Impact Driver', doc: 'Maintenance Cycle Guide', brand: 'Milwaukee', model: 'HEX-1/4-GEN4', year: '2024', type: 'pdf' },
        { name: 'DWE7491 Table Saw', doc: 'Electrical System Wiring Diagram', brand: 'DeWalt', model: '10INCH-PORTABLE', year: '2021', type: 'schematic' },
    ]

    return (
        <div className="bg-slate-50 dark:bg-bg-dark min-h-screen flex transition-colors">
            {/* Sidebar */}
            <aside className="w-80 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-bg-dark p-8 hidden lg:flex flex-col gap-10 sticky top-20 h-[calc(100vh-80px)] overflow-y-auto">
                <div>
                    <h1 className="text-xl font-black uppercase tracking-tight dark:text-white mb-1 italic">Blueprint Archive</h1>
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Tekin Intelligence</p>
                </div>

                <div className="space-y-6">
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Manufacturer Filter</p>
                        <div className="space-y-2">
                            <button className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary text-bg-dark w-full text-left font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20">
                                <span className="material-symbols-outlined text-lg font-bold">folder_shared</span>
                                All Brands
                            </button>
                            {brands.map((b, i) => (
                                <button key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-500 dark:text-slate-400 w-full text-left transition-all font-bold text-xs uppercase tracking-widest hover:text-primary">
                                    <span className="material-symbols-outlined text-lg font-bold">{b.icon}</span>
                                    {b.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Document Categories</p>
                        <div className="space-y-3">
                            {['Power Tools', 'Pneumatic Systems', 'Measurement Gear', 'Safety Documentation'].map((cat, i) => (
                                <label key={i} className="flex items-center gap-3 px-2 cursor-pointer group">
                                    <input type="checkbox" className="size-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary bg-transparent" />
                                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">{cat}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-auto pt-8 border-t border-slate-100 dark:border-slate-800">
                    <button className="flex w-full items-center justify-center gap-3 rounded-xl border-2 border-primary/20 bg-primary/5 py-4 text-primary text-xs font-black uppercase tracking-widest hover:bg-primary/10 transition-all active:scale-95">
                        <span className="material-symbols-outlined font-bold">contact_support</span>
                        Request Manual
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col p-8 lg:p-12 overflow-x-hidden">
                {/* Header Section */}
                <div className="flex flex-col gap-8 mb-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest">
                                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                                <span className="text-slate-300">/</span>
                                <span className="text-slate-900 dark:text-white">Product Manuals</span>
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-black leading-tight tracking-tighter dark:text-white uppercase italic">
                                Manuals & <span className="text-primary italic">Blueprints</span>
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl font-medium leading-relaxed">
                                Centralized repository for all verified wholesale tool documentation and schematics.
                            </p>
                        </div>
                        <button className="flex items-center gap-3 rounded-xl h-14 px-8 bg-slate-900 dark:bg-slate-800 text-white text-xs font-black uppercase tracking-widest hover:bg-slate-800 dark:hover:bg-slate-700 transition-all shadow-xl active:scale-95 shrink-0">
                            <span className="material-symbols-outlined font-bold">download_for_offline</span>
                            Batch Download (3)
                        </button>
                    </div>

                    {/* Search & Sort Strip */}
                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                        <div className="relative flex-1 w-full sm:w-auto">
                            <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                <span className="material-symbols-outlined font-bold">search</span>
                            </span>
                            <input
                                className="block w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold shadow-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                placeholder="Search blueprints, model numbers, or parts..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                            <div className="h-10 px-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center gap-3 shrink-0">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sort:</span>
                                <span className="text-xs font-bold dark:text-white">Latest Release</span>
                                <span className="material-symbols-outlined text-slate-400 text-sm">expand_more</span>
                            </div>
                            <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline shrink-0">Clear All</button>
                        </div>
                    </div>
                </div>

                {/* Table Container */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                                    <th className="p-6 w-16">
                                        <input type="checkbox" className="size-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" />
                                    </th>
                                    <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tool Specification / Doc</th>
                                    <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Brand</th>
                                    <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Model Range</th>
                                    <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Rel Date</th>
                                    <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                                {documents.map((d, i) => (
                                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all group">
                                        <td className="p-6">
                                            <input type="checkbox" className="size-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" />
                                        </td>
                                        <td className="p-6">
                                            <div className="flex items-center gap-4">
                                                <div className={`size-12 rounded-xl flex items-center justify-center shadow-inner ${d.type === 'pdf' ? 'bg-red-50 dark:bg-red-900/10 text-red-500' : 'bg-blue-50 dark:bg-blue-900/10 text-blue-500'
                                                    }`}>
                                                    <span className="material-symbols-outlined font-bold">
                                                        {d.type === 'pdf' ? 'picture_as_pdf' : 'description'}
                                                    </span>
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-black text-slate-900 dark:text-white uppercase tracking-tight italic leading-tight group-hover:text-primary transition-colors">{d.name}</span>
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{d.doc}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <div className="flex items-center gap-3">
                                                <div className="size-8 rounded-full bg-slate-900 flex items-center justify-center text-[10px] font-black text-white">
                                                    {d.brand[0]}
                                                </div>
                                                <span className="text-xs font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">{d.brand}</span>
                                            </div>
                                        </td>
                                        <td className="p-6 font-mono text-xs font-bold text-slate-500">{d.model}</td>
                                        <td className="p-6 text-xs font-bold text-slate-500">{d.year}</td>
                                        <td className="p-6 text-right">
                                            <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-bg-dark transition-all active:scale-95 shadow-lg shadow-transparent hover:shadow-primary/20">
                                                <span className="material-symbols-outlined text-sm font-bold">download</span>
                                                Download PDF
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Table Footer / Pagination */}
                    <div className="p-6 bg-slate-50 dark:bg-slate-800/30 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Inventory Stats: 422 manuals indexed</span>
                        <div className="flex items-center gap-2">
                            <button className="size-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-300 pointer-events-none opacity-50">
                                <span className="material-symbols-outlined font-bold">chevron_left</span>
                            </button>
                            <button className="size-10 flex items-center justify-center rounded-lg bg-primary text-bg-dark text-xs font-black">01</button>
                            <button className="size-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-primary hover:text-primary transition-all text-xs font-black">02</button>
                            <button className="size-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-primary hover:text-primary transition-all text-xs font-black">03</button>
                            <button className="size-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-primary hover:text-primary transition-all">
                                <span className="material-symbols-outlined font-bold">chevron_right</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

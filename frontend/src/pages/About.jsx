import { Link } from 'react-router-dom'

export default function About() {
    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-display transition-colors">
            {/* Hero Section */}
            <section className="relative h-[500px] w-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/80 to-transparent z-10"></div>
                    <img
                        alt="Industrial Warehouse"
                        className="w-full h-full object-cover"
                        src="/images/about/about-hero.png"
                    />
                </div>
                <div className="max-w-7xl mx-auto px-4 relative z-20 w-full">
                    <div className="max-w-3xl">
                        <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Est. 1994</span>
                        <h1 className="text-white text-5xl lg:text-7xl font-black leading-none tracking-tighter mb-6">
                            Powering the <br /><span className="text-primary">Industry</span>
                        </h1>
                        <p className="text-slate-300 text-lg lg:text-xl font-normal leading-relaxed max-w-xl mb-8">
                            Leading the way in industrial tool distribution with unyielding quality and reliability for over three decades.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/products" className="bg-primary text-bg-dark px-8 py-3.5 rounded-lg font-bold text-lg hover:bg-primary/90 flex items-center gap-2 transition-all">
                                Explore Products <span className="material-symbols-outlined">arrow_forward</span>
                            </Link>
                            <button className="border border-white/30 text-white px-8 py-3.5 rounded-lg font-bold text-lg hover:bg-white/10 transition-all">
                                View Portfolio
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Company Overview Section */}
            <section className="py-24 bg-white dark:bg-bg-dark border-b border-primary/10">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <h2 className="text-primary text-sm font-bold uppercase tracking-[0.2em]">The Foundation</h2>
                            <h3 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">Company Overview</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                                Rooted in excellence, Tekin Enterprises provides the backbone for industrial success through premium wholesale solutions. We specialize in sourcing and distributing heavy-duty machinery that meets the rigorous standards of global engineering.
                            </p>
                            <div className="grid grid-cols-2 gap-8 pt-6">
                                <div className="border-l-4 border-primary pl-4">
                                    <h4 className="text-3xl font-black text-slate-900 dark:text-white">2500+</h4>
                                    <p className="text-slate-500 dark:text-slate-400">SKUs in Stock</p>
                                </div>
                                <div className="border-l-4 border-primary pl-4">
                                    <h4 className="text-3xl font-black text-slate-900 dark:text-white">15+</h4>
                                    <p className="text-slate-500 dark:text-slate-400">Elite Brand Partners</p>
                                </div>
                            </div>
                        </div>
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-primary/20 rounded-xl blur-xl group-hover:bg-primary/30 transition-all"></div>
                            <img
                                alt="Flagship Tools"
                                className="relative rounded-xl w-full aspect-square object-cover shadow-2xl border border-primary/20"
                                src="/images/about/about-overview.png"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* The Arsenal Section */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/40">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mb-4">The Arsenal</h2>
                        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                            Our core tool pillars designed for high-performance industrial environments.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="bg-white dark:bg-bg-dark p-8 rounded-xl border border-primary/10 hover:border-primary transition-all group shadow-sm">
                            <div className="size-14 bg-primary rounded-lg flex items-center justify-center text-bg-dark mb-6 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-3xl font-bold">bolt</span>
                            </div>
                            <h4 className="text-xl font-bold mb-3">Heavy Duty Power</h4>
                            <p className="text-slate-500 dark:text-slate-400 mb-6">Flagship drills, saws, and impact drivers for construction and demolition.</p>
                            <Link to="/products?category=power-tools" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all uppercase text-xs tracking-wider">
                                View Range <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
                            </Link>
                        </div>
                        <div className="bg-white dark:bg-bg-dark p-8 rounded-xl border border-primary/10 hover:border-primary transition-all group shadow-sm">
                            <div className="size-14 bg-primary rounded-lg flex items-center justify-center text-bg-dark mb-6 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-3xl font-bold">straighten</span>
                            </div>
                            <h4 className="text-xl font-bold mb-3">Precision Measuring</h4>
                            <p className="text-slate-500 dark:text-slate-400 mb-6">Laser levels and digital calipers for extreme accuracy in engineering.</p>
                            <Link to="/products?category=measuring-tools" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all uppercase text-xs tracking-wider">
                                View Range <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
                            </Link>
                        </div>
                        <div className="bg-white dark:bg-bg-dark p-8 rounded-xl border border-primary/10 hover:border-primary transition-all group shadow-sm">
                            <div className="size-14 bg-primary rounded-lg flex items-center justify-center text-bg-dark mb-6 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-3xl font-bold">engineering</span>
                            </div>
                            <h4 className="text-xl font-bold mb-3">Industrial Safety</h4>
                            <p className="text-slate-500 dark:text-slate-400 mb-6">PPE equipment that exceeds safety standards for high-risk work zones.</p>
                            <Link to="/products?category=safety-gear" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all uppercase text-xs tracking-wider">
                                View Range <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brand Partners Marquee */}
            <section className="py-20 bg-bg-dark border-y border-primary/10">
                <div className="max-w-7xl mx-auto px-4">
                    <h3 className="text-center text-white/40 font-bold uppercase tracking-widest text-xs mb-12">Trusted Brand Partners</h3>
                    <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
                        <div className="flex items-center gap-2 text-white">
                            <span className="material-symbols-outlined text-primary">circle</span>
                            <span className="text-2xl font-black italic tracking-tighter uppercase">Golden Bullet</span>
                        </div>
                        <div className="flex items-center gap-2 text-white">
                            <span className="material-symbols-outlined text-primary">change_history</span>
                            <span className="text-2xl font-black tracking-tighter uppercase">Hi-Tenci</span>
                        </div>
                        <div className="flex items-center gap-2 text-white">
                            <span className="material-symbols-outlined text-primary">token</span>
                            <span className="text-2xl font-black tracking-tighter uppercase">Xtra Power</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="bg-primary py-16">
                <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-10">
                    <div className="text-bg-dark">
                        <h2 className="text-4xl font-black leading-tight mb-2 uppercase tracking-tighter">Ready for Next-Level Performance?</h2>
                        <p className="text-lg font-medium opacity-90">Get in touch with our specialized sales desk for custom wholesale pricing.</p>
                    </div>
                    <div className="flex flex-wrap gap-6 shrink-0 justify-center">
                        <div className="bg-bg-dark/10 p-5 rounded-lg flex items-center gap-4 border border-bg-dark/20">
                            <div className="bg-bg-dark text-primary size-12 rounded-full flex items-center justify-center">
                                <span className="material-symbols-outlined font-bold">call</span>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-bold text-bg-dark/60 tracking-widest leading-none mb-1">Sales Desk</p>
                                <p className="text-xl font-black text-bg-dark">+91 (123) 456-7890</p>
                            </div>
                        </div>
                        <div className="bg-bg-dark/10 p-5 rounded-lg flex items-center gap-4 border border-bg-dark/20">
                            <div className="bg-bg-dark text-primary size-12 rounded-full flex items-center justify-center">
                                <span className="material-symbols-outlined font-bold">mail</span>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-bold text-bg-dark/60 tracking-widest leading-none mb-1">Office Inquiry</p>
                                <p className="text-xl font-black text-bg-dark">sales@tekin.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

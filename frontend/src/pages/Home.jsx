import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { productAPI } from '../services/api'

const BRANDS = ['GOLDEN BULLET', 'HI-TENCI', 'XTRA POWER', 'TEKIN PRO', 'MATRIXX']

export default function Home() {
    const [categories, setCategories] = useState([])

    useEffect(() => {
        productAPI.getCategories().then(res => setCategories(res.data.categories)).catch(() => { })
    }, [])

    return (
        <div>
            {/* Hero Section */}
            <section className="relative w-full h-[600px] overflow-hidden bg-slate-900">
                <div className="absolute inset-0 z-0">
                    <img src="/images/home-hero.png" alt="" className="w-full h-full object-cover opacity-40" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-[1]" />
                <div className="relative z-[2] max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-start">
                    <div className="bg-accent text-white px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-widest mb-6 inline-block">
                        Premium Industrial Supply
                    </div>
                    <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight max-w-2xl mb-6">
                        Industrial <span className="text-primary italic">Precision</span> Engineering.
                    </h1>
                    <p className="text-slate-300 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
                        Wholesale B2B distribution for high-performance abrasives, cutting tools, and heavy duty workshop equipment. Built for professionals.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/products" className="bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-lg font-bold text-lg flex items-center gap-3 transition-all">
                            Explore Catalog <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                        <Link to="/register" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-lg font-bold text-lg transition-all">
                            Request Quote
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Brands */}
            <div className="bg-slate-100 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-6">
                <div className="max-w-7xl mx-auto px-4">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-4 text-center">Authorized Distributor For</p>
                    <div className="flex items-center justify-between gap-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500 flex-wrap">
                        {BRANDS.map((brand) => (
                            <div key={brand} className="flex items-center gap-3 px-4">
                                <span className="material-symbols-outlined text-2xl">bolt</span>
                                <span className="text-lg font-bold text-slate-800 dark:text-slate-200">{brand}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Categories */}
            <section className="max-w-7xl mx-auto px-4 py-20">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Quick Categories</h2>
                        <div className="w-16 h-1.5 bg-accent rounded-full" />
                    </div>
                    <Link to="/products" className="text-primary font-bold hover:underline flex items-center gap-2">
                        View All Categories <span className="material-symbols-outlined">trending_flat</span>
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.slice(0, 4).map((cat, i) => (
                        <Link to={`/products?category=${cat.slug}`} key={cat.id} className="group relative h-80 overflow-hidden rounded-xl bg-slate-800">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/20 group-hover:from-primary/50 transition-all duration-500" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-20">
                                <span className="material-symbols-outlined text-[8rem] text-white">{cat.icon || 'category'}</span>
                            </div>
                            <div className="absolute bottom-0 left-0 p-6 w-full translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                <div className="text-accent text-xs font-bold uppercase mb-2">0{i + 1}. Industrial Grade</div>
                                <h3 className="text-2xl font-bold text-white mb-4">{cat.name}</h3>
                                <span className="bg-white text-slate-900 py-2 px-4 rounded font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity inline-block">
                                    Browse Selection
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-7xl mx-auto px-4 pb-20">
                <div className="bg-primary rounded-2xl p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="absolute top-0 right-0 opacity-10">
                        <span className="material-symbols-outlined text-[20rem]">engineering</span>
                    </div>
                    <div className="relative z-10 max-w-xl text-center md:text-left">
                        <h2 className="text-4xl font-bold text-white mb-4">Need Bulk Pricing?</h2>
                        <p className="text-white/80 text-lg">
                            Register as a wholesale partner and get access to tiered pricing, credit lines, and dedicated account management for your enterprise.
                        </p>
                    </div>
                    <div className="relative z-10 shrink-0">
                        <Link to="/register" className="bg-white text-primary px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all shadow-xl inline-block">
                            Apply for B2B Account
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

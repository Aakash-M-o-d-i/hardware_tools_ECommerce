import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { productAPI } from '../services/api'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

export default function Products() {
    const [searchParams, setSearchParams] = useSearchParams()
    const { addToCart } = useCart()
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [pagination, setPagination] = useState({})
    const [brands, setBrands] = useState([])
    const [loading, setLoading] = useState(true)
    const [filters, setFilters] = useState({
        category: searchParams.get('category') || '',
        brand: searchParams.get('brand') || '',
        search: searchParams.get('search') || '',
        sort: 'newest',
        page: 1,
    })

    useEffect(() => {
        productAPI.getCategories().then(res => setCategories(res.data.categories)).catch(() => { })
    }, [])

    useEffect(() => {
        setLoading(true)
        productAPI.getAll(filters)
            .then(res => {
                setProducts(res.data.products)
                setPagination(res.data.pagination)
                if (res.data.filters?.brands) setBrands(res.data.filters.brands)
            })
            .catch(() => { })
            .finally(() => setLoading(false))
    }, [filters])

    const updateFilter = (key, value) => {
        const next = { ...filters, [key]: value, page: 1 }
        setFilters(next)
        const params = new URLSearchParams()
        Object.entries(next).forEach(([k, v]) => { if (v) params.set(k, v) })
        setSearchParams(params)
    }

    const handleAddToCart = async (productId, qty) => {
        try { await addToCart(productId, qty) } catch (err) { alert(err.response?.data?.error || 'Failed to add') }
    }

    return (
        <div className="flex flex-1 max-w-[1600px] mx-auto w-full">
            {/* Sidebar Filters */}
            <aside className="w-72 hidden md:block border-r border-slate-200 dark:border-slate-800 p-6 space-y-8 shrink-0">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">Catalog Filters</h3>

                {/* Categories */}
                <div className="space-y-4 mb-8">
                    <p className="text-sm font-bold flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg">category</span> Category
                    </p>
                    <div className="space-y-2 pl-6">
                        <label className="flex items-center gap-3 text-sm cursor-pointer group">
                            <input type="radio" name="cat" checked={!filters.category} onChange={() => updateFilter('category', '')} className="text-primary focus:ring-primary" />
                            <span className="group-hover:text-primary transition-colors">All Categories</span>
                        </label>
                        {categories.map(cat => (
                            <label key={cat.id} className="flex items-center gap-3 text-sm cursor-pointer group">
                                <input type="radio" name="cat" checked={filters.category === cat.slug} onChange={() => updateFilter('category', cat.slug)} className="text-primary focus:ring-primary" />
                                <span className="group-hover:text-primary transition-colors">{cat.name}</span>
                                <span className="ml-auto text-[10px] text-slate-500">{cat.product_count}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Brands */}
                <div className="space-y-4 mb-8">
                    <p className="text-sm font-bold flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg">factory</span> Brand
                    </p>
                    <div className="space-y-2 pl-6">
                        {brands.map(b => (
                            <label key={b} className="flex items-center gap-3 text-sm cursor-pointer group">
                                <input type="checkbox" checked={filters.brand === b} onChange={() => updateFilter('brand', filters.brand === b ? '' : b)} className="rounded-sm text-primary focus:ring-primary" />
                                <span>{b}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <button onClick={() => setFilters({ category: '', brand: '', search: '', sort: 'newest', page: 1 })}
                    className="w-full py-2 bg-slate-100 dark:bg-slate-800 text-xs font-bold rounded uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                    Reset All Filters
                </button>
            </aside>

            {/* Product Grid */}
            <section className="flex-1 p-6 lg:p-10">
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black tracking-tight">INDUSTRIAL CATALOG</h1>
                        <p className="text-slate-500 mt-1 text-sm font-medium">
                            Showing {pagination.total || 0} products for bulk industrial orders.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <select value={filters.sort} onChange={(e) => updateFilter('sort', e.target.value)}
                            className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded bg-white dark:bg-bg-dark text-xs font-bold uppercase">
                            <option value="newest">Newest</option>
                            <option value="price_low">Price: Low to High</option>
                            <option value="price_high">Price: High to Low</option>
                            <option value="name_asc">Name: A-Z</option>
                        </select>
                    </div>
                </div>

                {/* Search Bar */}
                {filters.search && (
                    <div className="flex items-center gap-2 mb-6">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-[11px] font-bold rounded-full">
                            "{filters.search}" <button onClick={() => updateFilter('search', '')}><span className="material-symbols-outlined text-[14px]">close</span></button>
                        </span>
                    </div>
                )}

                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
                    </div>
                ) : products.length === 0 ? (
                    <div className="text-center py-20 text-slate-500">
                        <span className="material-symbols-outlined text-5xl mb-4 block">inventory_2</span>
                        <p className="text-lg font-bold">No products found</p>
                        <p className="text-sm">Try adjusting your filters or search terms.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map(p => <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} />)}
                    </div>
                )}

                {/* Pagination */}
                {pagination.pages > 1 && (
                    <div className="mt-12 flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-8">
                        <p className="text-xs text-slate-500 font-medium">Page {pagination.page} of {pagination.pages}</p>
                        <div className="flex items-center gap-2">
                            <button disabled={!pagination.has_prev} onClick={() => updateFilter('page', filters.page - 1)}
                                className="size-8 flex items-center justify-center rounded border border-slate-200 dark:border-slate-800 hover:bg-slate-50 disabled:opacity-30">
                                <span className="material-symbols-outlined text-lg">chevron_left</span>
                            </button>
                            <button disabled={!pagination.has_next} onClick={() => updateFilter('page', filters.page + 1)}
                                className="size-8 flex items-center justify-center rounded border border-slate-200 dark:border-slate-800 hover:bg-slate-50 disabled:opacity-30">
                                <span className="material-symbols-outlined text-lg">chevron_right</span>
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </div>
    )
}

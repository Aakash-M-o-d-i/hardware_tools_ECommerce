import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { productAPI } from '../services/api'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function ProductDetails() {
    const { id } = useParams()
    const { addToCart } = useCart()
    const { isInWishlist, toggleWishlist } = useWishlist()
    const isWishlisted = isInWishlist(parseInt(id))
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [qty, setQty] = useState(1)

    useEffect(() => {
        productAPI.getById(id)
            .then(res => { setProduct(res.data.product); setQty(res.data.product.min_order_qty) })
            .catch(() => { })
            .finally(() => setLoading(false))
    }, [id])

    const handleAdd = async () => {
        try { await addToCart(product.id, qty) } catch (err) { alert(err.response?.data?.error || 'Failed') }
    }

    if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span></div>
    if (!product) return <div className="text-center py-20"><p className="text-lg font-bold">Product not found</p></div>

    const specs = product.specifications || {}

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8">
                <Link to="/" className="hover:text-primary">Home</Link>
                <span className="material-symbols-outlined text-[10px]">chevron_right</span>
                <Link to="/products" className="hover:text-primary">Catalog</Link>
                <span className="material-symbols-outlined text-[10px]">chevron_right</span>
                <span className="text-slate-900 dark:text-slate-200 font-medium">{product.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Image */}
                <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-10 flex items-center justify-center min-h-[400px]">
                    {product.image_url ? (
                        <img src={product.image_url} alt={product.name} className="max-h-96 object-contain" />
                    ) : (
                        <span className="material-symbols-outlined text-[8rem] text-slate-300">precision_manufacturing</span>
                    )}
                </div>

                {/* Details */}
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        {product.brand && <span className="bg-slate-900 dark:bg-slate-700 text-white text-[10px] font-black uppercase px-3 py-1 rounded-sm">{product.brand}</span>}
                        <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Model: {product.model_number}</span>
                    </div>

                    <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                    <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">{product.description}</p>

                    {/* Pricing */}
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 mb-8">
                        <div className="flex items-baseline gap-4 mb-2">
                            <span className="text-3xl font-black text-primary">₹{(product.wholesale_price || product.price).toLocaleString('en-IN')}</span>
                            {product.wholesale_price && product.wholesale_price < product.price && (
                                <span className="text-lg text-slate-400 line-through">₹{product.price.toLocaleString('en-IN')}</span>
                            )}
                            {product.discount_percentage > 0 && (
                                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-2 py-1 rounded">
                                    {product.discount_percentage}% OFF
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Wholesale Price Per Unit • GST Extra</p>
                    </div>

                    {/* Quantity + Add to Cart */}
                    <div className="flex items-center gap-4 mb-8">
                        <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg">
                            <button onClick={() => setQty(Math.max(product.min_order_qty, qty - 1))} className="px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                                <span className="material-symbols-outlined text-sm">remove</span>
                            </button>
                            <input type="number" min={product.min_order_qty} value={qty} onChange={(e) => setQty(Math.max(product.min_order_qty, +e.target.value))}
                                className="w-16 text-center bg-transparent border-none focus:ring-0 font-bold" />
                            <button onClick={() => setQty(qty + 1)} className="px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800">
                                <span className="material-symbols-outlined text-sm">add</span>
                            </button>
                        </div>
                        <button onClick={handleAdd} className="flex-1 btn-accent py-3.5 flex items-center justify-center gap-2 text-sm uppercase tracking-widest">
                            <span className="material-symbols-outlined">shopping_basket</span> Add to Cart
                        </button>
                        <button
                            onClick={() => toggleWishlist(product.id)}
                            className={`p-3.5 rounded-lg border-2 transition-all flex items-center justify-center ${isWishlisted
                                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                                    : 'bg-transparent border-slate-200 dark:border-slate-700 text-slate-400 hover:border-primary hover:text-primary'
                                }`}
                            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                        >
                            <span className={`material-symbols-outlined ${isWishlisted ? 'font-fill' : ''}`}>
                                {isWishlisted ? 'favorite' : 'favorite'}
                            </span>
                        </button>
                    </div>

                    <p className="text-xs text-slate-500 mb-8">Minimum order: {product.min_order_qty} units • Stock: {product.stock} available</p>

                    {/* Specifications */}
                    {Object.keys(specs).length > 0 && (
                        <div>
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">settings</span> Technical Specifications
                            </h3>
                            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                                {Object.entries(specs).map(([key, value], i) => (
                                    <div key={key} className={`flex ${i % 2 === 0 ? 'bg-slate-50 dark:bg-slate-800/50' : ''}`}>
                                        <div className="w-1/3 px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 border-r border-slate-200 dark:border-slate-800">
                                            {key.replace(/_/g, ' ')}
                                        </div>
                                        <div className="flex-1 px-4 py-3 text-sm font-medium">{value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

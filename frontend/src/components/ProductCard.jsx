import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'

export default function ProductCard({ product, onAddToCart }) {
    const { id, name, price, wholesale_price, image_url, brand, model_number, stock, stock_status, min_order_qty, discount_percentage } = product
    const { isInWishlist, toggleWishlist } = useWishlist()
    const isWishlisted = isInWishlist(id)

    const statusColors = {
        in_stock: 'text-green-500',
        low_stock: 'text-amber-500',
        out_of_stock: 'text-red-500',
    }

    const statusLabels = {
        in_stock: 'In Stock',
        low_stock: 'Limited Qty',
        out_of_stock: 'Out of Stock',
    }

    return (
        <div className="bg-white dark:bg-slate-800/80 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700">
            {/* Image */}
            <div className="relative h-48 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-center p-6 overflow-hidden">
                <Link to={`/products/${id}`} className="absolute inset-0 z-0">
                    {image_url ? (
                        <img src={image_url} alt={name} className="object-contain h-full w-full group-hover:scale-105 transition-transform duration-500 p-6" />
                    ) : (
                        <div className="flex items-center justify-center h-full w-full">
                            <span className="material-symbols-outlined text-5xl text-slate-300">precision_manufacturing</span>
                        </div>
                    )}
                </Link>
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
                    {brand && <span className="bg-slate-900 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-sm">{brand}</span>}
                    {discount_percentage > 15 && <span className="bg-accent text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-sm">HOT DEAL</span>}
                </div>
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleWishlist(id);
                    }}
                    className={`absolute top-3 right-3 p-1.5 rounded-full z-10 transition-all ${isWishlisted
                            ? 'bg-primary text-white shadow-lg'
                            : 'bg-white/80 dark:bg-slate-800/80 text-slate-400 opacity-0 group-hover:opacity-100'
                        }`}
                >
                    <span className={`material-symbols-outlined text-lg ${isWishlisted ? 'font-fill' : ''}`}>
                        {isWishlisted ? 'favorite' : 'favorite'}
                    </span>
                </button>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">
                <div className="mb-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                        Model: {model_number || 'N/A'}
                    </span>
                </div>
                <Link to={`/products/${id}`}>
                    <h4 className="text-sm font-bold leading-tight line-clamp-2 group-hover:text-primary transition-colors">{name}</h4>
                </Link>
                <div className="mt-4 flex items-end justify-between">
                    <div>
                        <p className="text-[10px] text-slate-500 font-semibold uppercase leading-none mb-1">Wholesale Price</p>
                        <p className="text-lg font-black text-slate-900 dark:text-white">
                            ₹{(wholesale_price || price).toLocaleString('en-IN')}
                            <span className="text-[10px] text-slate-400 font-normal"> / unit</span>
                        </p>
                    </div>
                    <div className="text-right">
                        <p className={`text-[10px] font-bold uppercase leading-none ${statusColors[stock_status]}`}>
                            {statusLabels[stock_status]}
                        </p>
                        <p className="text-[9px] text-slate-400 mt-0.5">Min: {min_order_qty} units</p>
                    </div>
                </div>

                {/* Add to Cart */}
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                        onClick={() => onAddToCart?.(id, min_order_qty)}
                        disabled={stock_status === 'out_of_stock'}
                        className="w-full bg-accent hover:bg-orange-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-2.5 rounded font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                    >
                        <span className="material-symbols-outlined text-lg">shopping_basket</span>
                        {stock_status === 'out_of_stock' ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    )
}

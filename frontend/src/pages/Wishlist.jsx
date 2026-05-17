import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import { Link } from 'react-router-dom'

export default function Wishlist() {
    const { wishlist, loading } = useWishlist()
    const { addToCart } = useCart()

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Loading your arsenal...</p>
            </div>
        )
    }

    return (
        <div className="bg-slate-50 dark:bg-bg-dark min-h-screen transition-colors">
            {/* Header */}
            <header className="bg-white dark:bg-bg-dark border-b border-slate-200 dark:border-slate-800 py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-2 text-primary mb-2">
                                <span className="material-symbols-outlined text-sm font-bold">favorite</span>
                                <span className="text-[10px] uppercase font-black tracking-[0.2em]">Saved Gear</span>
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter italic">
                                My <span className="text-primary">Wishlist</span>
                            </h1>
                        </div>
                        <div className="bg-slate-100 dark:bg-slate-800/50 px-6 py-3 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center gap-4">
                            <div className="text-right">
                                <p className="text-[10px] uppercase font-bold text-slate-500 leading-none mb-1">Items Saved</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white leading-none">{wishlist.length}</p>
                            </div>
                            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700"></div>
                            <span className="material-symbols-outlined text-3xl text-primary">analytics</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-16">
                {wishlist.length === 0 ? (
                    <div className="bg-white dark:bg-slate-800/40 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-20 flex flex-col items-center justify-center text-center">
                        <div className="size-20 bg-slate-100 dark:bg-slate-800 rounded-full mb-8 flex items-center justify-center text-slate-300">
                            <span className="material-symbols-outlined text-5xl">heart_broken</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">Your Wishlist is Empty</h2>
                        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-sm">
                            Browse our elite selection of industrial tools and save the ones you need for your next project.
                        </p>
                        <Link
                            to="/products"
                            className="bg-primary text-bg-dark px-10 py-4 rounded-lg font-black text-sm uppercase tracking-widest hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 flex items-center gap-3"
                        >
                            <span className="material-symbols-outlined font-bold">shopping_bag</span>
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {wishlist.map((item) => (
                            <ProductCard
                                key={item.id}
                                product={item.product}
                                onAddToCart={addToCart}
                            />
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}

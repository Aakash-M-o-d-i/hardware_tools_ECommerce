import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useState } from 'react'

const NAV_CATEGORIES = [
    { name: 'Home', href: '/', icon: 'home' },
    { name: 'Abrasives', href: '/products?category=abrasives' },
    { name: 'Diamond Blades', href: '/products?category=diamond-blades' },
    { name: 'TCT Saws', href: '/products?category=tct-saws' },
    { name: 'Hand Tools', href: '/products?category=hand-tools' },
    { name: 'Power Tools', href: '/products?category=power-tools' },
    { name: 'Safety Gear', href: '/products?category=safety-gear' },
    { name: 'About Us', href: '/about' },
]

export default function Navbar() {
    const { user, isAuthenticated, logout } = useAuth()
    const { itemCount } = useCart()
    const { wishlist } = useWishlist()
    const navigate = useNavigate()
    const [search, setSearch] = useState('')

    const handleSearch = (e) => {
        e.preventDefault()
        if (search.trim()) navigate(`/products?search=${encodeURIComponent(search)}`)
    }

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-bg-dark/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-8">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 shrink-0">
                    <div className="bg-primary p-1.5 rounded-lg text-white">
                        <span className="material-symbols-outlined text-2xl">precision_manufacturing</span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white uppercase">
                        Tekin <span className="text-primary">Enterprises</span>
                    </h1>
                </Link>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="flex-1 max-w-2xl hidden md:block">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                            <span className="material-symbols-outlined">search</span>
                        </div>
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2.5 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-900 transition-all text-slate-900 dark:text-slate-100"
                            placeholder="Search industrial tools, parts, or brands..."
                            type="text"
                        />
                    </div>
                </form>

                {/* Action Buttons */}
                <div className="flex items-center gap-4">
                    {isAuthenticated ? (
                        <>
                            <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm font-semibold hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">person</span>
                                <span className="hidden lg:inline">{user?.name?.split(' ')[0]}</span>
                            </Link>
                            <button onClick={logout} className="text-sm text-slate-500 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">logout</span>
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="flex items-center gap-2 px-4 py-2 text-sm font-semibold hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">person</span>
                            <span className="hidden lg:inline">Account</span>
                        </Link>
                    )}
                    <div className="h-6 w-px bg-slate-300 dark:bg-slate-700" />
                    <Link to="/wishlist" className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors group" title="Wishlist">
                        <span className="material-symbols-outlined group-hover:text-primary transition-colors">favorite</span>
                        {wishlist.length > 0 && (
                            <span className="absolute top-0 right-0 h-4 w-4 bg-primary text-[10px] text-white flex items-center justify-center rounded-full font-bold">
                                {wishlist.length}
                            </span>
                        )}
                    </Link>
                    <Link to="/cart" className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors group">
                        <span className="material-symbols-outlined group-hover:text-primary transition-colors">shopping_cart</span>
                        {itemCount > 0 && (
                            <span className="absolute top-0 right-0 h-4 w-4 bg-accent text-[10px] text-white flex items-center justify-center rounded-full font-bold">
                                {itemCount}
                            </span>
                        )}
                    </Link>
                    <Link to="/products" className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hidden md:block">
                        Catalog
                    </Link>
                </div>
            </div>

            {/* Sub Nav */}
            <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-bg-dark">
                <div className="max-w-7xl mx-auto px-4 flex gap-8 py-2 overflow-x-auto hide-scrollbar text-xs font-bold uppercase tracking-wider">
                    {NAV_CATEGORIES.map((cat) => (
                        <Link
                            key={cat.name}
                            to={cat.href}
                            className="hover:text-primary transition-colors shrink-0 flex items-center gap-1"
                        >
                            {cat.icon && <span className="material-symbols-outlined text-sm">{cat.icon}</span>}
                            {cat.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}

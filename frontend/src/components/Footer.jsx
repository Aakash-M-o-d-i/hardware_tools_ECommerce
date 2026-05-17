import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-primary p-1 rounded text-white">
                            <span className="material-symbols-outlined">precision_manufacturing</span>
                        </div>
                        <span className="text-2xl font-bold dark:text-white">Tekin Enterprises</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md">
                        The leading B2B marketplace for high-performance industrial tools. Serving manufacturing,
                        construction, and specialized workshops across the nation.
                    </p>
                    <div className="flex gap-4">
                        {['share', 'mail', 'call'].map((icon) => (
                            <a key={icon} href="#" className="p-2 bg-slate-200 dark:bg-slate-800 rounded hover:bg-primary hover:text-white transition-colors">
                                <span className="material-symbols-outlined">{icon}</span>
                            </a>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="font-bold mb-6 dark:text-white">Shop & Orders</h4>
                    <ul className="space-y-4 text-slate-600 dark:text-slate-400">
                        <li><Link to="/orders" className="hover:text-primary transition-colors">Track Order</Link></li>
                        <li><Link to="/products" className="hover:text-primary transition-colors">Wholesale Catalog</Link></li>
                        <li><Link to="/cart" className="hover:text-primary transition-colors">Bulk Order Inquiries</Link></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Return Policy</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-6 dark:text-white">Support</h4>
                    <ul className="space-y-4 text-slate-600 dark:text-slate-400">
                        <li><Link to="/support" className="hover:text-primary transition-colors">Technical Support</Link></li>
                        <li><Link to="/manuals" className="hover:text-primary transition-colors">Product Manuals</Link></li>
                        <li><Link to="/warranty" className="hover:text-primary transition-colors">Warranty Info</Link></li>
                        <li><Link to="/about" className="hover:text-primary transition-colors">About Tekin</Link></li>
                        <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
                <p>© 2025 Tekin Enterprises. All Rights Reserved.</p>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-primary transition-colors">Cookie Settings</a>
                </div>
            </div>
        </footer>
    )
}

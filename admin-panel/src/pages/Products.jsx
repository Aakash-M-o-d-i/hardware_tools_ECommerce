import axios from 'axios'
import { useState, useEffect } from 'react'
import { adminProductsAPI } from '../services/api'

export default function Products() {
    const [products, setProducts] = useState([])
    const [pagination, setPagination] = useState({})
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(true)

    const [showAddModal, setShowAddModal] = useState(false)
    const [editingProduct, setEditingProduct] = useState(null)
    const [uploading, setUploading] = useState(false)
    const [categories, setCategories] = useState([])
    const [form, setForm] = useState({
        name: '', description: '', price: '', wholesale_price: '',
        category_id: '', brand: '', model_number: '', stock: 0,
        min_order_qty: 1, image_url: ''
    })

    const fetchProducts = () => {
        setLoading(true)
        adminProductsAPI.getAll({ page, search }).then(res => {
            setProducts(res.data.products)
            setPagination(res.data.pagination)
        }).catch(() => { }).finally(() => setLoading(false))
    }

    const fetchCategories = () => {
        axios.get('/api/categories').then(res => setCategories(res.data.categories))
    }

    useEffect(() => {
        fetchProducts()
        fetchCategories()
    }, [page, search])

    const handleFileUpload = async (e) => {
        const file = e.target.files[0]
        if (!file) return

        setUploading(true)
        try {
            const res = await adminProductsAPI.uploadImage(file)
            setForm({ ...form, image_url: res.data.image_url })
        } catch (err) {
            alert(err.response?.data?.error || 'Upload failed')
        } finally {
            setUploading(false)
        }
    }

    const handleFormSubmit = async (e) => {
        e.preventDefault()
        try {
            if (editingProduct) {
                await adminProductsAPI.update(editingProduct.id, form)
            } else {
                await adminProductsAPI.create(form)
            }
            setShowAddModal(false)
            setEditingProduct(null)
            setForm({
                name: '', description: '', price: '', wholesale_price: '',
                category_id: '', brand: '', model_number: '', stock: 0,
                min_order_qty: 1, image_url: ''
            })
            fetchProducts()
        } catch (err) {
            alert(err.response?.data?.error || `Failed to ${editingProduct ? 'update' : 'add'} product`)
        }
    }

    const handleEditClick = (p) => {
        setEditingProduct(p)
        setForm({
            name: p.name || '',
            description: p.description || '',
            price: p.price || '',
            wholesale_price: p.wholesale_price || '',
            category_id: p.category_id || '',
            brand: p.brand || '',
            model_number: p.model_number || '',
            stock: p.stock || 0,
            min_order_qty: p.min_order_qty || 1,
            image_url: p.image_url || ''
        })
        setShowAddModal(true)
    }

    const handleDelete = async (id) => {
        if (!confirm('Delete this product?')) return
        await adminProductsAPI.delete(id)
        fetchProducts()
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Product Management</h1>
                    <p className="text-admin-slate-300 text-sm mt-1">{pagination.total || 0} items currently in catalog</p>
                </div>
                <button onClick={() => { setEditingProduct(null); setForm({ name: '', description: '', price: '', wholesale_price: '', category_id: '', brand: '', model_number: '', stock: 0, min_order_qty: 1, image_url: '' }); setShowAddModal(true); }}
                    className="admin-btn h-11 px-6 flex items-center gap-2 font-bold uppercase tracking-wider shadow-lg shadow-primary/20">
                    <span className="material-symbols-outlined">add_box</span>
                    Add New Product
                </button>
            </div>

            {/* Search */}
            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-admin-slate-300">search</span>
                    <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                        className="admin-input pl-10" placeholder="Search products, SKUs, brands..." />
                </div>
            </div>

            {/* Table */}
            <div className="admin-card p-0 overflow-hidden border border-admin-slate-500/30">
                <table className="w-full admin-table">
                    <thead>
                        <tr className="bg-admin-slate-800/50">
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400">Product</th>
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400 text-center">SKU</th>
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400 text-center">Category</th>
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400 text-right">Wholesale Price</th>
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400 text-center">Current Stock</th>
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400 text-center">Status</th>
                            <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-admin-slate-400 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-admin-slate-500/20">
                        {loading ? (
                            <tr><td colSpan="7" className="text-center py-24"><span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span></td></tr>
                        ) : products.length === 0 ? (
                            <tr><td colSpan="7" className="text-center py-20 text-admin-slate-400">No products discovered</td></tr>
                        ) : products.map(p => (
                            <tr key={p.id} className="hover:bg-admin-slate-800/30 transition-colors group">
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded bg-admin-slate-700 overflow-hidden shrink-0 border border-admin-slate-500/30">
                                            {p.image_url ? (
                                                <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-admin-slate-500">
                                                    <span className="material-symbols-outlined text-sm">precision_manufacturing</span>
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-white">{p.name}</p>
                                            <p className="text-[10px] text-admin-slate-400 uppercase tracking-tighter">{p.brand}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <span className="font-mono text-[10px] text-admin-slate-300 bg-admin-slate-800 px-2 py-0.5 rounded border border-admin-slate-500/10">
                                        {p.model_number || '---'}
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <span className="text-[10px] font-bold text-admin-slate-300 bg-primary/5 text-primary px-2 py-0.5 rounded-full border border-primary/20">
                                        {p.category?.name || 'Uncategorized'}
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-right font-mono font-bold text-sm text-white">
                                    ₹{(p.wholesale_price || p.price)?.toLocaleString('en-IN')}
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <span className={`text-lg font-black ${p.stock < 10 ? 'text-red-500' : 'text-green-500'}`}>
                                        {p.stock}
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${p.is_active ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'
                                        }`}>
                                        {p.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <div className="flex justify-end gap-1">
                                        <button onClick={() => handleEditClick(p)} className="p-2 hover:bg-admin-slate-700 rounded-lg text-admin-slate-400 hover:text-white transition-colors">
                                            <span className="material-symbols-outlined text-lg">edit</span>
                                        </button>
                                        <button onClick={() => handleDelete(p.id)} className="p-2 hover:bg-red-500/10 rounded-lg text-admin-slate-400 hover:text-red-500 transition-colors">
                                            <span className="material-symbols-outlined text-lg">delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {pagination.pages > 1 && (
                <div className="flex justify-between items-center pt-4">
                    <p className="text-xs text-admin-slate-300">Page {pagination.page} of {pagination.pages}</p>
                    <div className="flex gap-2">
                        <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="px-3 py-1 bg-admin-slate-600 rounded text-sm disabled:opacity-30">Previous</button>
                        <button disabled={page >= pagination.pages} onClick={() => setPage(page + 1)} className="px-3 py-1 bg-admin-slate-600 rounded text-sm disabled:opacity-30">Next</button>
                    </div>
                </div>
            )}
            {/* Add Product Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
                    <div className="admin-card w-full max-w-2xl max-h-[90vh] overflow-auto border border-admin-slate-500/30 shadow-2xl animate-scale-in">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b border-admin-slate-500/20">
                            <div>
                                <h2 className="text-xl font-bold tracking-tight">{editingProduct ? 'EDIT PRODUCT' : 'ADD NEW PRODUCT'}</h2>
                                <p className="text-[10px] text-admin-slate-400 font-mono uppercase mt-1 tracking-widest">{editingProduct ? 'Update Inventory Registry' : 'System Inventory Entry'}</p>
                            </div>
                            <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-admin-slate-700 rounded-lg transition-colors">
                                <span className="material-symbols-outlined text-admin-slate-300">close</span>
                            </button>
                        </div>

                        <form onSubmit={handleFormSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="admin-label">Product Name</label>
                                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="admin-input" placeholder="e.g. Industrial Air Compressor" />
                                </div>
                                <div>
                                    <label className="admin-label">Brand</label>
                                    <input value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} className="admin-input" placeholder="e.g. Tekin Pro" />
                                </div>
                                <div>
                                    <label className="admin-label">Model Number / SKU</label>
                                    <input value={form.model_number} onChange={e => setForm({ ...form, model_number: e.target.value })} className="admin-input font-mono" placeholder="TK-AIR-24" />
                                </div>
                                <div>
                                    <label className="admin-label">Category</label>
                                    <select required value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })} className="admin-input">
                                        <option value="">Select Category</option>
                                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="admin-label">Initial Stock</label>
                                    <input type="number" required value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} className="admin-input" />
                                </div>
                                <div>
                                    <label className="admin-label">Product Price (₹)</label>
                                    <input type="number" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="admin-input font-mono" />
                                </div>
                                <div>
                                    <label className="admin-label">Wholesale Price (₹)</label>
                                    <input type="number" required value={form.wholesale_price} onChange={e => setForm({ ...form, wholesale_price: e.target.value })} className="admin-input font-mono" />
                                </div>
                                <div className="col-span-2">
                                    <label className="admin-label">Product Image</label>
                                    <div className="flex items-start gap-4">
                                        <div className="w-24 h-24 rounded-lg bg-admin-slate-800 border-2 border-dashed border-admin-slate-600 flex items-center justify-center overflow-hidden shrink-0 group hover:border-primary transition-colors relative">
                                            {form.image_url ? (
                                                <img src={form.image_url} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <span className="material-symbols-outlined text-admin-slate-500 group-hover:text-primary transition-colors">add_a_photo</span>
                                            )}
                                            {uploading && (
                                                <div className="absolute inset-0 bg-slate-950/60 flex items-center justify-center">
                                                    <span className="material-symbols-outlined animate-spin text-primary">progress_activity</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 space-y-2">
                                            <div className="relative">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleFileUpload}
                                                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                                />
                                                <button type="button" className="admin-btn-outline w-full py-2 flex items-center justify-center gap-2">
                                                    <span className="material-symbols-outlined text-sm">upload_file</span>
                                                    {uploading ? 'Uploading...' : 'Choose Industrial Photo'}
                                                </button>
                                            </div>
                                            <p className="text-[10px] text-admin-slate-400">Max file size: 5MB. Formats: JPG, PNG, WEBP. You can also paste an image URL below.</p>
                                            <input
                                                value={form.image_url}
                                                onChange={e => setForm({ ...form, image_url: e.target.value })}
                                                className="admin-input text-[10px] h-8"
                                                placeholder="Or paste external image URL here"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-span-2">
                                    <label className="admin-label">Description</label>
                                    <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="admin-input h-24 pt-3" placeholder="Detailed product specifications..." />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-6 border-t border-admin-slate-500/20">
                                <button type="button" onClick={() => setShowAddModal(false)} className="px-6 py-2.5 text-xs font-bold text-admin-slate-300 uppercase hover:bg-admin-slate-700 rounded-lg transition-colors">Cancel</button>
                                <button type="submit" disabled={uploading} className="admin-btn px-10 py-2.5 text-xs font-bold uppercase tracking-widest shadow-lg shadow-primary/20 disabled:opacity-50">
                                    {editingProduct ? 'Update Product' : 'Create Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

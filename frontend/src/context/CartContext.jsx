import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { cartAPI } from '../services/api'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
    const { isAuthenticated } = useAuth()
    const [items, setItems] = useState([])
    const [total, setTotal] = useState(0)
    const [loading, setLoading] = useState(false)

    const fetchCart = useCallback(async () => {
        if (!isAuthenticated) return
        setLoading(true)
        try {
            const res = await cartAPI.get()
            setItems(res.data.items)
            setTotal(res.data.total)
        } catch (err) {
            console.error('Failed to fetch cart:', err)
        } finally {
            setLoading(false)
        }
    }, [isAuthenticated])

    useEffect(() => { fetchCart() }, [fetchCart])

    const addToCart = async (productId, quantity = 1) => {
        const res = await cartAPI.add(productId, quantity)
        await fetchCart()
        return res.data
    }

    const updateQuantity = async (itemId, quantity) => {
        await cartAPI.update(itemId, quantity)
        await fetchCart()
    }

    const removeItem = async (itemId) => {
        await cartAPI.remove(itemId)
        await fetchCart()
    }

    const clearCart = async () => {
        await cartAPI.clear()
        setItems([])
        setTotal(0)
    }

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

    const value = { items, total, itemCount, loading, addToCart, updateQuantity, removeItem, clearCart, fetchCart }

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
    const ctx = useContext(CartContext)
    if (!ctx) throw new Error('useCart must be used within CartProvider')
    return ctx
}

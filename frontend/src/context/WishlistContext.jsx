import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { wishlistAPI } from '../services/api'
import { useAuth } from './AuthContext'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
    const [wishlist, setWishlist] = useState([])
    const [loading, setLoading] = useState(false)
    const { isAuthenticated } = useAuth()

    const fetchWishlist = useCallback(async () => {
        if (!isAuthenticated) {
            setWishlist([])
            return
        }
        try {
            setLoading(true)
            const res = await wishlistAPI.get()
            setWishlist(res.data.items || [])
        } catch (err) {
            console.error('Failed to fetch wishlist:', err)
        } finally {
            setLoading(false)
        }
    }, [isAuthenticated])

    useEffect(() => {
        fetchWishlist()
    }, [fetchWishlist])

    const isInWishlist = (productId) => {
        return wishlist.some(item => item.product_id === productId)
    }

    const toggleWishlist = async (productId) => {
        if (!isAuthenticated) return false

        const existing = wishlist.find(item => item.product_id === productId)

        try {
            if (existing) {
                await wishlistAPI.removeByProduct(productId)
                setWishlist(prev => prev.filter(item => item.product_id !== productId))
                return false
            } else {
                const res = await wishlistAPI.add(productId)
                setWishlist(prev => [...prev, res.data.item])
                return true
            }
        } catch (err) {
            console.error('Wishlist toggle failed:', err)
            return existing ? true : false
        }
    }

    return (
        <WishlistContext.Provider value={{
            wishlist,
            loading,
            isInWishlist,
            toggleWishlist,
            refreshWishlist: fetchWishlist
        }}>
            {children}
        </WishlistContext.Provider>
    )
}

export const useWishlist = () => useContext(WishlistContext)

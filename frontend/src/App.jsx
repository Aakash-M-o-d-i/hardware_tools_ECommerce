import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'
import VerifyOTP from './pages/VerifyOTP'
import About from './pages/About'
import Wishlist from './pages/Wishlist'
import Support from './pages/Support'
import Manuals from './pages/Manuals'
import Warranty from './pages/Warranty'
import Contact from './pages/Contact'
import FreightTracking from './pages/FreightTracking'
import Invoice from './pages/Invoice'

function AppLayout() {
    const location = useLocation()
    const hideLayout = ['/login', '/register', '/verify-otp'].includes(location.pathname) ||
        location.pathname.startsWith('/verify-otp') ||
        location.pathname.startsWith('/order/invoice')

    return (
        <div className="min-h-screen flex flex-col">
            {!hideLayout && <Navbar />}
            <main className="flex-1">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/verify-otp" element={<VerifyOTP />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/support" element={<Support />} />
                    <Route path="/manuals" element={<Manuals />} />
                    <Route path="/warranty" element={<Warranty />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/tracking/:orderId" element={<FreightTracking />} />
                    <Route path="/order/invoice/:orderId" element={<Invoice />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/:id" element={<ProductDetails />} />
                    <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
                    <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                    <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                    <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            {!hideLayout && <Footer />}
        </div>
    )
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <CartProvider>
                    <WishlistProvider>
                        <AppLayout />
                    </WishlistProvider>
                </CartProvider>
            </AuthProvider>
        </BrowserRouter>
    )
}

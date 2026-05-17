import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext'
import Sidebar from './components/Sidebar'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Orders from './pages/Orders'
import Users from './pages/Users'
import Inventory from './pages/Inventory'
import Reports from './pages/Reports'

function ProtectedRoute({ children }) {
    const { isAuthenticated, loading } = useAdminAuth()
    if (loading) return <div className="flex items-center justify-center h-screen bg-surface"><span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span></div>
    return isAuthenticated ? children : <Navigate to="/login" replace />
}

function AdminLayout() {
    const location = useLocation()
    const isLoginPage = location.pathname === '/login'

    if (isLoginPage) return <Login />

    return (
        <ProtectedRoute>
            <div className="flex min-h-screen bg-surface">
                <Sidebar />
                <main className="flex-1 p-8 overflow-auto">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="/users" element={<Users />} />
                        <Route path="/inventory" element={<Inventory />} />
                        <Route path="/reports" element={<Reports />} />
                    </Routes>
                </main>
            </div>
        </ProtectedRoute>
    )
}

export default function App() {
    return (
        <BrowserRouter>
            <AdminAuthProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/*" element={<AdminLayout />} />
                </Routes>
            </AdminAuthProvider>
        </BrowserRouter>
    )
}

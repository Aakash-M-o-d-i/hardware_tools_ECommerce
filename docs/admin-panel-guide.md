# Admin Panel Guide

**Tech:** React 19 + Vite + TailwindCSS 4  
**Port:** http://localhost:5174  
**Proxied API:** `/api/admin` → `http://localhost:5000/api/admin`  
**Login:** admin@tekin.com / admin123

---

## Pages

| Route | Page | Stitch Screen |
|-------|------|---------------|
| `/login` | Admin Login | #07 Admin Control Room Login |
| `/` | Dashboard | #05 Admin Command Center |
| `/products` | Product Management | — |
| `/orders` | Order Management | #08 Order Details |
| `/users` | Client Directory | #11 Wholesale Client Directory |
| `/inventory` | Inventory/SKU | #09 Inventory & SKU Management |
| `/reports` | Revenue Analytics | #04 B2B Revenue Reports |

---

## Layout

- **Sidebar navigation:** Fixed left panel with logo, nav links, user info, logout
- **Active state:** Orange highlight + left border on current route
- **Main content:** Scrollable area with 32px padding

---

## Page Details

### Login
- Security-themed dark design with shield icon
- Monospace font for "RESTRICTED ACCESS" label
- JetBrains Mono font for input fields
- All activities monitored disclaimer

### Dashboard
- **4 KPI cards:** Monthly sales (₹), pending orders, low stock items, total users
- **Recent Orders panel:** Last 5 orders with customer, amount, status
- **Critical Stock panel:** Products with stock < 10 units
- Color-coded icons: green (sales), amber (pending), red (low stock), blue (users)

### Products
- **Search bar:** Filter by name, SKU, or brand
- **Data table columns:** Product (icon+name+brand), SKU (monospace), Category, Price (wholesale + MRP strikethrough), Stock (red if <10), Status badge, Delete action
- **Pagination:** Page counter + prev/next buttons

### Orders
- **Status filter tabs:** All, Pending, Confirmed, Processing, Shipped, Delivered, Cancelled
- **Data table:** Order ID + date, Customer + company, Item count, Total, Status badge, Status dropdown (inline update)
- Color-coded status badges

### Users (Client Directory)
- **Search:** Filter by name, email, or company
- **Data table:** Client (name+email), Company, GSTIN, Status (Verified/Pending badge), Joined date, Approve button (for pending users)

### Inventory
- **Low stock toggle:** Checkbox to show only critical items
- **Data table:** Product (name+brand), SKU, Current Stock (colored: red < 10, amber < 50, green), Status badge, Restock input + button
- Inline restock: enter quantity → click Restock → stock updated

### Reports
- **Period selector:** Last 7 / 30 / 90 days
- **3 summary cards:** Total Revenue, Total Orders, Avg Order Value
- **Top Products panel:** Ranked list with revenue and units sold
- **Category Revenue panel:** Revenue per category
- **Daily Revenue table:** Date, orders count, revenue (green text)

---

## Auth Context

- Uses separate `AdminAuthContext` from user frontend
- Token key: `tekin_admin_token` (independent from user auth)
- Auto-verifies token on mount via `/api/profile`
- `ProtectedRoute` wrapper redirects to `/login` if not authenticated

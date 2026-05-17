# User Frontend Guide

**Tech:** React 19 + Vite + TailwindCSS 4 + React Router 7  
**Port:** http://localhost:5173  
**Proxied API:** `/api` → `http://localhost:5000/api`

---

## Pages

| Route | Page | Auth | Stitch Screen |
|-------|------|------|---------------|
| `/` | Home | No | #12 Tekin Enterprises |
| `/login` | Login | No | #01 Wholesale User Login |
| `/register` | Register | No | #06 Business Registration |
| `/products` | Product Catalog | No | #02 Wholesale Product Catalog |
| `/products/:id` | Product Details | No | #03 Technical Specifications |
| `/cart` | Cart / Quote Builder | Yes | #10 B2B Quote Builder |
| `/checkout` | Checkout | Yes | — |
| `/orders` | Order History | Yes | #08 Order Details |
| `/profile` | User Profile | Yes | — |
| `*` | 404 Not Found | No | — |

---

## Components

### `Navbar`
- Sticky top navigation with logo, search bar, nav links
- Shows cart item count badge
- User dropdown with profile/logout when authenticated
- Hides on `/login` and `/register` pages

### `Footer`
- Three-column layout: company info, quick links, contact
- Hides on `/login` and `/register` pages

### `ProductCard`
- Reusable card component for product grid
- Shows image placeholder, brand badge, name, pricing (MRP vs wholesale), stock status
- "Add to Cart" button with quantity input

### `ProtectedRoute`
- Wrapper component that redirects to `/login` if not authenticated
- Shows loading spinner while checking auth state

---

## Context Providers

### `AuthContext`
- **State:** `user`, `token`, `loading`, `isAuthenticated`
- **Actions:** `login(email, password)`, `register(data)`, `logout()`
- Token stored in `localStorage` key: `tekin_token`
- Auto-fetches profile on mount if token exists

### `CartContext`
- **State:** `items`, `total`, `loading`
- **Actions:** `addToCart(productId, qty)`, `updateQuantity(itemId, qty)`, `removeItem(itemId)`, `clearCart()`
- Auto-fetches cart items when user is authenticated

---

## API Service (`services/api.js`)

Centralized Axios instance with:
- Base URL from `VITE_API_URL` env var (fallback: `/api`)
- Auto JWT token injection via request interceptor
- Auto 401 handling: clears token and redirects to login

Exports: `authAPI`, `productAPI`, `cartAPI`, `orderAPI`, `wishlistAPI`

---

## Page Details

### Home
- **Hero section:** Gradient background, headline, CTA buttons
- **Brand marquee:** Authorized distributor logos
- **Category grid:** 4 category cards with hover effects
- **CTA banner:** Bulk pricing call-to-action

### Login
- **Split layout:** Left hero panel (hidden on mobile) + right form
- Error display, loading state, link to register

### Register
- **Multi-step form:** Step 1 (account details) → Step 2 (business info)
- Step indicator with progress styling
- Fields: name, email, password, company, GSTIN, phone, address

### Products
- **Sidebar filters:** Category radio buttons, brand checkboxes, reset button
- **Product grid:** Responsive 1-4 columns with ProductCard
- **Sort dropdown:** Newest, price low/high, name A-Z
- **Pagination:** Page info + prev/next buttons
- **Active search tag:** Shows search term with clear button

### Product Details
- **Breadcrumb navigation:** Home → Catalog → Product
- **Image area:** Product image or placeholder icon
- **Info panel:** Brand badge, model number, pricing block, quantity stepper, add to cart
- **Specs table:** Alternating row colors, key-value format

### Cart
- **Line items table:** Image, name, model, unit price, quantity stepper, subtotal, delete
- **Quote totals sidebar:** Subtotal, GST (18%), grand total, checkout CTA
- **Empty state:** Icon + message + link to catalog

### Checkout
- **Business info card:** Auto-filled from user profile
- **Shipping form:** Address textarea, PO number, notes
- **Order summary sidebar:** Line items, totals, submit button

### Orders
- **Order cards:** Order ID, date, item count, status badge, total amount
- **Status badges:** Color-coded (pending=amber, shipped=indigo, delivered=green)

# Architecture Overview

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 19 + Vite | SPA with hot reload |
| **Admin Panel** | React 19 + Vite | Separate admin SPA |
| **Styling** | TailwindCSS 4 | Utility-first CSS |
| **Backend** | Flask 3.1 | REST API server |
| **ORM** | SQLAlchemy (Flask-SQLAlchemy) | Database abstraction |
| **Auth** | Flask-JWT-Extended | JWT token authentication |
| **Database** | MySQL (prod) / SQLite (dev) | Relational storage |
| **CORS** | Flask-CORS | Cross-origin requests |

---

## System Architecture

```
┌─────────────────┐    ┌─────────────────┐
│  User Frontend   │    │   Admin Panel    │
│  React :5173     │    │   React :5174    │
│                  │    │                  │
│  - Home          │    │  - Dashboard     │
│  - Products      │    │  - Products CRUD │
│  - Cart/Checkout │    │  - Orders Mgmt   │
│  - Orders        │    │  - Users/Clients │
│  - Profile       │    │  - Inventory     │
│  - Login/Reg     │    │  - Reports       │
└────────┬─────────┘    └────────┬─────────┘
         │  /api/*               │  /api/admin/*
         ▼                       ▼
┌─────────────────────────────────────────┐
│          Flask Backend :5000            │
│                                         │
│  ┌─────────┐  ┌────────┐  ┌──────────┐ │
│  │auth_bp  │  │prod_bp │  │admin_bp  │ │
│  │/register│  │/products│  │/dashboard│ │
│  │/login   │  │/search  │  │/orders   │ │
│  │/profile │  │         │  │/users    │ │
│  └─────────┘  └────────┘  └──────────┘ │
│  ┌─────────┐  ┌────────┐               │
│  │cart_bp  │  │order_bp│               │
│  │/cart    │  │/checkout│              │
│  └─────────┘  └────────┘               │
│                                         │
│  ┌─────────────────────────────────┐    │
│  │   SQLAlchemy Models             │    │
│  │   User, Product, Category,      │    │
│  │   Order, OrderItem, Cart,       │    │
│  │   Wishlist                      │    │
│  └──────────────┬──────────────────┘    │
└─────────────────┼───────────────────────┘
                  ▼
         ┌────────────────┐
         │  MySQL / SQLite │
         └────────────────┘
```

---

## Key Design Decisions

### 1. Unified Backend
Instead of separate backend servers for user and admin, we use a **single Flask app** with role-based blueprints. This eliminates model duplication and keeps auth logic centralized.

- **User routes** → `/api/*` (public + JWT)
- **Admin routes** → `/api/admin/*` (JWT + admin role check via `@admin_required` decorator)

### 2. SQLite Fallback
The backend supports both MySQL (production) and SQLite (development). Set `USE_SQLITE=true` in `.env` to use SQLite without installing MySQL.

### 3. Separate Frontend Apps
The user storefront and admin panel are **independent Vite React apps** with their own:
- Tailwind configs (different color schemes)
- Auth contexts (separate token storage keys)
- API service layers
- Routing

### 4. JWT Authentication
- Tokens expire after 7 days
- Stored in `localStorage` (key: `tekin_token` for users, `tekin_admin_token` for admins)
- Axios interceptors auto-attach tokens and handle 401 redirects

### 5. Auto-Seeding
On first run, the backend auto-populates the database with:
- 2 users (1 admin, 1 wholesale buyer)
- 8 product categories
- 16 products with specifications, pricing tiers, and stock levels

---

## Data Flow Examples

### User Login Flow
```
1. User submits email/password → POST /api/login
2. Backend validates credentials, returns JWT + user object
3. Frontend stores token in localStorage, user in AuthContext
4. Subsequent API calls include Authorization: Bearer <token>
5. Protected routes check AuthContext.isAuthenticated
```

### Checkout Flow
```
1. User adds items → POST /api/cart { product_id, quantity }
2. Cart page fetches → GET /api/cart (items with product details)
3. User submits order → POST /api/checkout { shipping_address }
4. Backend:
   - Creates Order with GST calculation (18%)
   - Creates OrderItem for each cart item
   - Reduces product stock
   - Clears user's cart
5. Redirect to /orders
```

### Admin Dashboard Flow
```
1. Admin logs in → POST /api/admin/login (checks role=admin)
2. Dashboard fetches → GET /api/admin/dashboard
3. Backend aggregates:
   - Monthly sales (orders this month)
   - Pending order count
   - Low stock products (stock < 10)
   - Total user count
   - Recent 5 orders
```

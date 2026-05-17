# Tekin Enterprises — B2B eCommerce Platform

A full-stack **B2B wholesale eCommerce platform** for industrial tools distribution built with **React (Vite) + Flask + MySQL/SQLite**.

---

## Quick Start

```bash
# 1. Backend (port 5000)
cd backend && source venv/bin/activate && python3 app.py

# 2. User Frontend (port 5173)
cd frontend && npm run dev

# 3. Admin Panel (port 5174)
cd admin-panel && npm run dev
```

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@tekin.com | admin123 |
| User | amit@techbuild.com | user123 |

---

## Documentation Index

| Document | Description |
|----------|-------------|
| [Architecture](./architecture.md) | System design, tech stack, module overview |
| [API Reference](./api-reference.md) | All REST endpoints with request/response examples |
| [Database Schema](./database-schema.md) | Tables, relationships, and seed data |
| [Frontend Guide](./frontend-guide.md) | User frontend pages, components, and routing |
| [Admin Panel Guide](./admin-panel-guide.md) | Admin dashboard pages and functionality |
| [Design System](./design-system.md) | Colors, typography, component classes |
| [Deployment Guide](./deployment-guide.md) | How to deploy to production |

---

## Project Structure

```
eCommerce-Rahuf/
├── backend/                 # Flask API (unified for user + admin)
│   ├── app.py               # App factory + seed data
│   ├── config.py            # MySQL/SQLite config
│   ├── extensions.py        # Flask extension instances
│   ├── models/              # SQLAlchemy models
│   │   ├── user.py          # User with roles & hashing
│   │   ├── product.py       # Product + Category
│   │   ├── order.py         # Order + OrderItem
│   │   ├── cart.py          # Cart per user
│   │   └── wishlist.py      # Wishlist per user
│   ├── routes/              # API blueprints
│   │   ├── auth_routes.py   # Register, Login, Profile
│   │   ├── product_routes.py# Search, Filter, Paginate
│   │   ├── cart_routes.py   # CRUD cart items
│   │   ├── order_routes.py  # Checkout + history
│   │   ├── wishlist_routes.py
│   │   └── admin_routes.py  # All admin endpoints
│   └── utils/               # Decorators (admin_required)
├── frontend/                # React user-facing app
│   └── src/
│       ├── components/      # Navbar, Footer, ProductCard, ProtectedRoute
│       ├── context/         # AuthContext, CartContext
│       ├── pages/           # Home, Login, Register, Products, etc.
│       └── services/api.js  # Axios instance + API methods
├── admin-panel/             # React admin dashboard
│   └── src/
│       ├── components/      # Sidebar
│       ├── context/         # AdminAuthContext
│       ├── pages/           # Dashboard, Products, Orders, etc.
│       └── services/api.js  # Admin API methods
├── database/
│   └── schema.sql           # MySQL schema + seed data
└── docs/                    # This documentation
```

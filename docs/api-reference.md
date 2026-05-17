# API Reference

Base URL: `http://localhost:5000/api`

All responses are JSON. Authentication uses JWT Bearer tokens.

---

## Authentication

### POST `/register`
Register a new wholesale user.

**Body:**
```json
{
    "name": "John Doe",
    "email": "john@company.com",
    "password": "securepass",
    "company_name": "Company Pvt Ltd",
    "gstin": "27AAACT0000A1Z5",
    "phone": "+91 98765 43210",
    "address": "Plot 42, Industrial Area",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
}
```

**Response (201):**
```json
{
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": { "id": 3, "name": "John Doe", "email": "john@company.com", "role": "user" }
}
```

---

### POST `/login`
Authenticate and receive JWT token.

**Body:**
```json
{ "email": "amit@techbuild.com", "password": "user123" }
```

**Response (200):**
```json
{
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": { "id": 2, "name": "Amit Sharma", "role": "user", "company_name": "TechBuild Solutions" }
}
```

---

### GET `/profile` 🔒
Get current user's profile.

### PUT `/profile` 🔒
Update profile fields (name, phone, address, etc.).

---

## Products

### GET `/products`
List products with filtering, search, sorting, and pagination.

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| `page` | int | Page number (default: 1) |
| `per_page` | int | Items per page (default: 12) |
| `search` | string | Search in name, description, brand |
| `category` | string | Filter by category slug |
| `brand` | string | Filter by brand name |
| `sort` | string | `newest`, `price_low`, `price_high`, `name_asc` |

**Response (200):**
```json
{
    "products": [
        {
            "id": 1,
            "name": "Professional Angle Grinder 850W",
            "brand": "XTRA POWER",
            "model_number": "XP-AG850",
            "price": 4500.0,
            "wholesale_price": 3600.0,
            "discount_percentage": 20.0,
            "stock": 150,
            "min_order_qty": 5,
            "category": { "id": 1, "name": "Power Tools", "slug": "power-tools" }
        }
    ],
    "pagination": {
        "page": 1, "pages": 2, "total": 16, "per_page": 12,
        "has_next": true, "has_prev": false
    },
    "filters": { "brands": ["XTRA POWER", "GOLDEN BULLET", "HI-TENCI"] }
}
```

---

### GET `/products/:id`
Get single product with full specifications.

**Response (200):**
```json
{
    "product": {
        "id": 1,
        "name": "Professional Angle Grinder 850W",
        "description": "Heavy-duty angle grinder for industrial cutting...",
        "specifications": {
            "power": "850W",
            "disc_size": "115mm",
            "speed": "11000 RPM",
            "weight": "2.1 kg"
        }
    }
}
```

---

### GET `/categories`
List all product categories with product counts.

---

## Cart 🔒

### GET `/cart`
Get current user's cart items with product details and subtotals.

**Response (200):**
```json
{
    "items": [
        {
            "id": 1,
            "quantity": 10,
            "subtotal": 36000.0,
            "product": { "id": 1, "name": "Angle Grinder", "wholesale_price": 3600.0 }
        }
    ],
    "total": 36000.0
}
```

### POST `/cart`
Add item to cart. If product already in cart, quantity is added.

**Body:** `{ "product_id": 1, "quantity": 10 }`

### PUT `/cart/:item_id`
Update item quantity.

**Body:** `{ "quantity": 20 }`

### DELETE `/cart/:item_id`
Remove item from cart.

### DELETE `/cart/clear`
Remove all items from cart.

---

## Orders 🔒

### POST `/checkout`
Place order from current cart items. Calculates GST (18%), reduces stock, clears cart.

**Body:**
```json
{
    "shipping_address": "Plot 42, Industrial Area, Mumbai 400001",
    "po_number": "PO-2025-001",
    "notes": "Deliver before Friday"
}
```

**Response (201):**
```json
{
    "order": {
        "id": 1,
        "total_amount": 42480.0,
        "gst_amount": 6480.0,
        "status": "pending",
        "items": [...]
    }
}
```

### GET `/orders`
Get current user's order history.

### GET `/orders/:id`
Get single order with line items.

---

## Wishlist 🔒

### GET `/wishlist` — List wishlist items
### POST `/wishlist` — Add item: `{ "product_id": 1 }`
### DELETE `/wishlist/:item_id` — Remove item

---

## Admin Endpoints 🔒👑

All admin endpoints require JWT token from an admin user.

### POST `/admin/login`
Admin-specific login (validates role=admin).

### GET `/admin/dashboard`
Returns KPIs: monthly sales, pending orders, low stock items, total users, recent orders, low stock products.

### GET `/admin/products`
Paginated product list with search. Query: `?page=1&search=grinder`

### POST `/admin/products`
Create product. Body includes all product fields.

### PUT `/admin/products/:id`
Update product fields.

### DELETE `/admin/products/:id`
Soft-delete product (sets is_active=false).

### GET `/admin/orders`
All orders with user details. Filter: `?status=pending`

### PUT `/admin/orders/:id/status`
Update order status. Body: `{ "status": "shipped" }`

### GET `/admin/users`
Client directory with search. `?search=techbuild`

### PUT `/admin/users/:id/approve`
Approve a pending wholesale account.

### GET `/admin/inventory`
Stock levels for all products. `?low_stock=true` for critical items only.

### PUT `/admin/inventory/:id/restock`
Add stock to product. Body: `{ "quantity": 100 }`

### GET `/admin/reports`
Revenue analytics. `?period=30` (days). Returns daily revenue, top products, category breakdown.

### POST `/admin/categories`
Create category. Body: `{ "name": "Safety Gear", "slug": "safety-gear" }`

---

**Legend:** 🔒 = JWT required, 👑 = Admin role required

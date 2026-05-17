# Database Schema

## Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS ||--o{ CART : has
    USERS ||--o{ WISHLIST : has
    CATEGORIES ||--o{ PRODUCTS : contains
    PRODUCTS ||--o{ CART : in
    PRODUCTS ||--o{ WISHLIST : in
    PRODUCTS ||--o{ ORDER_ITEMS : includes
    ORDERS ||--o{ ORDER_ITEMS : contains

    USERS {
        int id PK
        string name
        string email UK
        string password_hash
        string role
        string company_name
        string gstin
        string phone
        string address
        string city
        string state
        string pincode
        boolean is_approved
        datetime created_at
    }

    CATEGORIES {
        int id PK
        string name
        string slug UK
        string description
        string icon
    }

    PRODUCTS {
        int id PK
        string name
        string description
        float price
        float wholesale_price
        float discount_percentage
        int stock
        int min_order_qty
        string brand
        string model_number
        string image_url
        json specifications
        boolean is_active
        int category_id FK
        datetime created_at
    }

    ORDERS {
        int id PK
        int user_id FK
        float total_amount
        float gst_amount
        string status
        string shipping_address
        string po_number
        datetime created_at
    }

    ORDER_ITEMS {
        int id PK
        int order_id FK
        int product_id FK
        int quantity
        float unit_price
        float subtotal
    }

    CART {
        int id PK
        int user_id FK
        int product_id FK
        int quantity
        datetime created_at
    }

    WISHLIST {
        int id PK
        int user_id FK
        int product_id FK
        datetime created_at
    }
```

---

## Tables Detail

### users
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INT | PK, AUTO | User ID |
| name | VARCHAR(100) | NOT NULL | Full name |
| email | VARCHAR(150) | UNIQUE, NOT NULL | Login email |
| password_hash | VARCHAR(256) | NOT NULL | Werkzeug hashed password |
| role | VARCHAR(20) | DEFAULT 'user' | `user` or `admin` |
| company_name | VARCHAR(200) | | Business name |
| gstin | VARCHAR(20) | | GST Identification Number |
| phone | VARCHAR(20) | | Contact phone |
| address | TEXT | | Business address |
| city | VARCHAR(100) | | City |
| state | VARCHAR(100) | | State |
| pincode | VARCHAR(10) | | PIN code |
| is_approved | BOOLEAN | DEFAULT false | Wholesale account approval |
| created_at | DATETIME | DEFAULT NOW | Registration timestamp |

### categories
| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PK, AUTO |
| name | VARCHAR(100) | NOT NULL |
| slug | VARCHAR(100) | UNIQUE, NOT NULL |
| description | TEXT | |
| icon | VARCHAR(50) | Material icon name |

### products
| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PK, AUTO |
| name | VARCHAR(200) | NOT NULL |
| description | TEXT | |
| price | FLOAT | NOT NULL (MRP) |
| wholesale_price | FLOAT | B2B price |
| discount_percentage | FLOAT | DEFAULT 0 |
| stock | INT | DEFAULT 0 |
| min_order_qty | INT | DEFAULT 1 |
| brand | VARCHAR(100) | |
| model_number | VARCHAR(50) | |
| image_url | VARCHAR(500) | Cloudinary URL |
| specifications | JSON | Tech specs key-value |
| is_active | BOOLEAN | DEFAULT true |
| category_id | INT | FK → categories.id |
| created_at | DATETIME | DEFAULT NOW |

### orders
| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PK, AUTO |
| user_id | INT | FK → users.id, NOT NULL |
| total_amount | FLOAT | Including GST |
| gst_amount | FLOAT | 18% GST |
| status | VARCHAR(20) | DEFAULT 'pending' |
| shipping_address | TEXT | |
| po_number | VARCHAR(50) | Purchase Order number |
| created_at | DATETIME | DEFAULT NOW |

**Status values:** `pending` → `confirmed` → `processing` → `shipped` → `delivered` / `cancelled`

### order_items
| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PK, AUTO |
| order_id | INT | FK → orders.id |
| product_id | INT | FK → products.id |
| quantity | INT | NOT NULL |
| unit_price | FLOAT | Price at time of order |
| subtotal | FLOAT | quantity × unit_price |

### cart
| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PK, AUTO |
| user_id | INT | FK → users.id |
| product_id | INT | FK → products.id |
| quantity | INT | DEFAULT 1 |
| created_at | DATETIME | DEFAULT NOW |

**Unique constraint:** (user_id, product_id) — one cart entry per product per user.

### wishlist
| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PK, AUTO |
| user_id | INT | FK → users.id |
| product_id | INT | FK → products.id |
| created_at | DATETIME | DEFAULT NOW |

**Unique constraint:** (user_id, product_id)

---

## Seed Data

Auto-loaded on first run via `app.py`:

- **2 Users:** Admin (admin@tekin.com) + Buyer (amit@techbuild.com)
- **8 Categories:** Power Tools, Abrasives, Hand Tools, Safety Equipment, Welding, Measuring, Fasteners, Lubricants
- **16 Products:** 2 per category with realistic specs, pricing, and stock levels

# Design System

Design tokens and component classes derived from the Stitch screen designs.

---

## Color Palette

### User Frontend (Light + Dark)
| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `primary` | `#f97316` | `#f97316` | CTAs, active states, prices |
| `accent` | `#3b82f6` | `#3b82f6` | Secondary actions, links |
| `bg-light` | `#f7f7f8` | — | Page background (light) |
| `bg-dark` | — | `#0c0c0e` | Page background (dark) |
| `surface` | `#ffffff` | `#16161a` | Cards, panels |

### Admin Panel (Dark only)
| Token | Value | Usage |
|-------|-------|-------|
| `primary` | `#f96706` | Buttons, active nav |
| `accent` | `#0d7ff2` | Secondary elements |
| `surface` | `#0f1419` | Page background |
| `surface-card` | `#161b22` | Card backgrounds |
| `surface-hover` | `#1c2128` | Table row hover |
| `admin-slate-*` | 100–900 | Text, borders, backgrounds |

---

## Typography

| Font | Weight | Usage |
|------|--------|-------|
| **Space Grotesk** | 400–900 | User frontend headings + body |
| **Inter** | 300–900 | Admin panel UI text |
| **JetBrains Mono** | 400, 600 | Admin code-style elements (SKUs, IDs) |
| **Material Symbols Outlined** | — | Icons throughout both apps |

---

## Component Classes

### User Frontend (`frontend/src/index.css`)

```css
/* Buttons */
.btn-primary    → Orange filled, rounded, bold, hover darkens
.btn-accent     → Blue filled button
.btn-outline    → Bordered, transparent background

/* Inputs */
.input-field    → Full-width, rounded-lg, gray border, focus ring

/* Cards */
.card           → White bg, rounded-xl, subtle shadow + border

/* Status badges */
.badge-*        → Inline spans with bg + text color per status
```

### Admin Panel (`admin-panel/src/index.css`)

```css
/* Buttons */
.admin-btn      → Orange filled, rounded-lg

/* Inputs */
.admin-input    → Dark bg, slate border, focus ring primary

/* Cards */
.admin-card     → Dark card bg, slate border, rounded-xl

/* Tables */
.admin-table th → Uppercase tracking, slate bg, small text
.admin-table td → Standard padding, bottom border
```

---

## Icon System

Using **Material Symbols Outlined** (variable font). Icons are referenced inline:

```html
<span class="material-symbols-outlined">shopping_cart</span>
```

Key icons used:
| Icon | Usage |
|------|-------|
| `precision_manufacturing` | Logo, product placeholders |
| `shopping_cart` / `shopping_basket` | Cart actions |
| `arrow_forward` | CTA buttons |
| `shield_lock` | Admin login |
| `dashboard` | Admin nav |
| `inventory_2` | Products, empty states |
| `local_shipping` | Shipping, orders |
| `analytics` | Reports |
| `warehouse` | Inventory |

---

## Spacing & Layout

- **Max content width:** `max-w-7xl` (1280px) for user pages
- **Max catalog width:** `max-w-[1600px]` for product grid
- **Page padding:** `px-4` mobile, `px-6 lg:px-10` desktop
- **Section spacing:** `py-20` between homepage sections
- **Card padding:** `p-6` standard, `p-8` for forms
- **Gap between grid items:** `gap-6` standard

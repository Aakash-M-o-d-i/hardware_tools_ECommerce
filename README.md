# 🛠️ Tekin Enterprises - E-Commerce Platform

Welcome to the **Tekin Enterprises** project! This is a full-stack, industry-level e-commerce platform built specifically for industrial tools and equipment. Whether it's diamond blades, abrasives, or heavy-duty power tools, this platform handles it all with a sleek, dark-themed industrial aesthetic.

![Tekin Enterprises Catalog](./screenshot/screenshot.png)

---

## 🌟 What is this project?

This isn't just a basic web store—it's a robust platform designed to handle bulk industrial orders. It's split into two main experiences:
- **The User Storefront:** Where customers can browse tools, filter by brand or specs, add items to their cart, and securely check out.
- **The Admin Dashboard:** A dedicated space to manage the product catalog, track orders, and oversee user accounts.

## 🏗️ How it's Built (Tech Stack)

We've chosen a powerful and modern stack to keep things fast, secure, and easy to scale:

- **Frontend (User & Admin UI):** React.js (Component-based, blazing fast)
- **Backend APIs:** Python with Flask (Lightweight yet powerful)
- **Database:** MySQL (Reliable relational data storage)
- **Authentication:** JWT (JSON Web Tokens) for secure logins
- **ORM:** SQLAlchemy (Making database interactions smooth and pythonic)

## ✨ Key Features

- **Industrial Product Catalog:** Organized perfectly into categories like Abrasives, Diamond Blades, TCT Saws, and Hand Tools.
- **Advanced Filtering:** Filter products by size (e.g., 110mm), brand, and type.
- **Secure Authentication:** Role-based logins for both regular users and admins.
- **Shopping Cart & Checkout:** Seamless flow from browsing to buying.
- **Order Management:** Users can track their history; admins can track everything.

## 🚀 Getting Started

If you're looking to spin this up locally, here is a quick overview of the structure:

- `/frontend` - The React application for customers.
- `/admin-panel` - The React application for the admin dashboard.
- `/backend` - The Flask API that powers everything.
- `/database` - MySQL schemas and initial data.

To start working on it:
1. Make sure your MySQL database is running and configured.
2. Set up your Python virtual environment in `backend/` and install dependencies (`pip install -r requirements.txt`).
3. Run the Flask server.
4. Open the `frontend/` folder, run `npm install`, and start the React dev server!

---

*Built with passion for the industrial world.* ⚙️

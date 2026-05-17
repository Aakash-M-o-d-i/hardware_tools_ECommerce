# Deployment Guide

## Development Setup

### Prerequisites
- Python 3.10+
- Node.js 18+
- MySQL 8.0+ (optional — SQLite fallback available)

### Backend Setup
```bash
cd backend

# Create virtual environment (already done)
python3 -m venv venv
source venv/bin/activate

# Install dependencies (already done)
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Run server
python3 app.py
# → http://localhost:5000
# Auto-creates tables and seeds data on first run
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173

# Build for production
npm run build
# Output → dist/
```

### Admin Panel Setup
```bash
cd admin-panel
npm install
npm run dev
# → http://localhost:5174

# Build for production
npm run build
# Output → dist/
```

---

## Environment Variables

### Backend (`.env`)
```env
# Database
USE_SQLITE=true                    # Set false for MySQL
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DB=tekin_ecommerce

# Security
SECRET_KEY=your-secret-key
JWT_SECRET_KEY=your-jwt-secret

# Server
FLASK_ENV=development              # or 'production'
CORS_ORIGINS=http://localhost:5173,http://localhost:5174
```

### Frontend (`.env`)
```env
VITE_API_URL=/api                  # Proxied by Vite in dev
```

### Admin Panel (`.env`)
```env
VITE_API_URL=/api/admin           # Proxied by Vite in dev
```

---

## Production Deployment

### Option 1: VPS (DigitalOcean, AWS EC2)

```bash
# 1. Build frontends
cd frontend && npm run build
cd ../admin-panel && npm run build

# 2. Serve with Gunicorn
cd backend
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 "app:create_app()"

# 3. Nginx config to serve both React apps + proxy API
```

**Nginx config example:**
```nginx
server {
    listen 80;
    server_name tekin.com;

    # User frontend
    location / {
        root /var/www/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Admin panel
    location /admin {
        alias /var/www/admin-panel/dist;
        try_files $uri $uri/ /admin/index.html;
    }

    # API proxy
    location /api {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Option 2: Hugging Face Spaces (Backend)

See previous deployment conversations for HF Spaces setup with Docker.

### Option 3: Vercel (Frontend) + Railway (Backend)

- Deploy `frontend/` and `admin-panel/` to Vercel as separate projects
- Deploy `backend/` to Railway with MySQL addon
- Update `VITE_API_URL` to point to Railway backend URL

---

## MySQL Production Setup

```sql
CREATE DATABASE tekin_ecommerce CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'tekin_user'@'localhost' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON tekin_ecommerce.* TO 'tekin_user'@'localhost';
FLUSH PRIVILEGES;
```

Then set `USE_SQLITE=false` and configure MySQL credentials in `.env`.

---

## Security Checklist

- [ ] Change `SECRET_KEY` and `JWT_SECRET_KEY` from defaults
- [ ] Set `FLASK_ENV=production`
- [ ] Enable HTTPS via Nginx/Cloudflare
- [ ] Restrict `CORS_ORIGINS` to production domains only
- [ ] Use MySQL instead of SQLite in production
- [ ] Set strong admin password
- [ ] Add rate limiting to login endpoints
- [ ] Add CSRF protection for form submissions

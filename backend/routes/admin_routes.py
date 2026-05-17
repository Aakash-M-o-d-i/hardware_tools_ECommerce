import os
from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from models.user import User
from models.product import Product, Category
from models.order import Order
from models.cart import Cart
from extensions import db
from utils import admin_required
from datetime import datetime, timedelta
from sqlalchemy import func
from werkzeug.utils import secure_filename
import uuid
from flask import current_app

admin_bp = Blueprint('admin', __name__, url_prefix='/api/admin')

def allowed_file(filename):
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@admin_bp.route('/upload', methods=['POST'])
@admin_required
def upload_file():
    if 'image' not in request.files:
        return jsonify({'error': 'No image part'}), 400
    
    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        # Add uuid to prevent overwriting
        unique_filename = f"{uuid.uuid4().hex}_{filename}"
        file_path = os.path.join(current_app.config['UPLOAD_FOLDER'], unique_filename)
        file.save(file_path)
        
        # Return the public URL
        url_root = request.url_root.rstrip('/')
        image_url = f"{url_root}/static/uploads/products/{unique_filename}"
        return jsonify({'image_url': image_url}), 201
    
    return jsonify({'error': 'File type not allowed'}), 400


# ── Admin Login ──────────────────────────────────────────────

@admin_bp.route('/login', methods=['POST'])
def admin_login():
    data = request.get_json()
    if not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Email and password are required'}), 400

    user = User.query.filter_by(email=data['email'], role='admin').first()
    if not user or not user.check_password(data['password']):
        return jsonify({'error': 'Invalid admin credentials'}), 401

    token = create_access_token(identity=str(user.id))
    return jsonify({
        'message': 'Admin login successful',
        'token': token,
        'user': user.to_dict()
    })


# ── Dashboard KPIs ──────────────────────────────────────────

@admin_bp.route('/dashboard', methods=['GET'])
@admin_required
def dashboard():
    now = datetime.utcnow()
    month_start = now.replace(day=1, hour=0, minute=0, second=0)

    # Monthly sales
    monthly_sales = db.session.query(func.sum(Order.total_amount)) \
        .filter(Order.created_at >= month_start, Order.payment_status == 'paid').scalar() or 0

    # Pending orders
    pending_orders = Order.query.filter_by(status='pending').count()

    # Low stock items
    low_stock = Product.query.filter(Product.stock < 10, Product.is_active == True).count()

    # Total users
    total_users = User.query.filter_by(role='user').count()

    # Total products
    total_products = Product.query.filter_by(is_active=True).count()

    # Recent orders
    recent_orders = Order.query.order_by(Order.created_at.desc()).limit(5).all()

    # Low-stock products
    low_stock_items = Product.query.filter(
        Product.stock < 10, Product.is_active == True
    ).order_by(Product.stock.asc()).limit(10).all()

    return jsonify({
        'kpis': {
            'monthly_sales': round(monthly_sales, 2),
            'pending_orders': pending_orders,
            'low_stock_items': low_stock,
            'total_users': total_users,
            'total_products': total_products,
        },
        'recent_orders': [o.to_dict() for o in recent_orders],
        'low_stock_products': [p.to_dict(brief=True) for p in low_stock_items],
    })


# ── Product Management ────────────────────────────────────

@admin_bp.route('/products', methods=['GET'])
@admin_required
def list_products():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 20, type=int)
    search = request.args.get('search')

    query = Product.query
    if search:
        search_term = f'%{search}%'
        query = query.filter(
            db.or_(
                Product.name.ilike(search_term),
                Product.model_number.ilike(search_term),
                Product.brand.ilike(search_term),
            )
        )

    pagination = query.order_by(Product.created_at.desc()) \
        .paginate(page=page, per_page=per_page, error_out=False)

    return jsonify({
        'products': [p.to_dict() for p in pagination.items],
        'pagination': {
            'page': pagination.page,
            'total': pagination.total,
            'pages': pagination.pages,
        }
    })


@admin_bp.route('/products', methods=['POST'])
@admin_required
def create_product():
    data = request.get_json()
    required = ['name', 'price']
    for field in required:
        if not data.get(field):
            return jsonify({'error': f'{field} is required'}), 400

    product = Product(
        name=data['name'],
        description=data.get('description'),
        price=data['price'],
        wholesale_price=data.get('wholesale_price'),
        image_url=data.get('image_url'),
        category_id=data.get('category_id'),
        brand=data.get('brand'),
        model_number=data.get('model_number'),
        stock=data.get('stock', 0),
        min_order_qty=data.get('min_order_qty', 1),
        specifications=data.get('specifications'),
    )
    db.session.add(product)
    db.session.commit()
    return jsonify({'message': 'Product created', 'product': product.to_dict()}), 201


@admin_bp.route('/products/<int:product_id>', methods=['PUT'])
@admin_required
def update_product(product_id):
    product = Product.query.get_or_404(product_id)
    data = request.get_json()

    updatable = [
        'name', 'description', 'price', 'wholesale_price', 'image_url',
        'category_id', 'brand', 'model_number', 'stock', 'min_order_qty',
        'specifications', 'is_active'
    ]
    for field in updatable:
        if field in data:
            setattr(product, field, data[field])

    db.session.commit()
    return jsonify({'message': 'Product updated', 'product': product.to_dict()})


@admin_bp.route('/products/<int:product_id>', methods=['DELETE'])
@admin_required
def delete_product(product_id):
    product = Product.query.get_or_404(product_id)
    db.session.delete(product)
    db.session.commit()
    return jsonify({'message': 'Product deleted'})


# ── Order Management ──────────────────────────────────────

@admin_bp.route('/orders', methods=['GET'])
@admin_required
def list_orders():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 20, type=int)
    status = request.args.get('status')

    query = Order.query
    if status:
        query = query.filter_by(status=status)

    pagination = query.order_by(Order.created_at.desc()) \
        .paginate(page=page, per_page=per_page, error_out=False)

    return jsonify({
        'orders': [o.to_dict(include_items=True) for o in pagination.items],
        'pagination': {
            'page': pagination.page,
            'total': pagination.total,
            'pages': pagination.pages,
        }
    })


@admin_bp.route('/orders/<int:order_id>/status', methods=['PUT'])
@admin_required
def update_order_status(order_id):
    order = Order.query.get_or_404(order_id)
    data = request.get_json()

    valid_statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
    new_status = data.get('status')
    if new_status not in valid_statuses:
        return jsonify({'error': f'Invalid status. Must be one of: {valid_statuses}'}), 400

    # Automatic tracking history entry on status change
    if new_status != order.status:
        history_entry = {
            'status': new_status.capitalize(),
            'location': 'Tekin Logistics Center', # Default placeholder
            'time': datetime.utcnow().isoformat(),
            'message': f"Order status updated to {new_status}"
        }
        
        current_history = order.tracking_history or []
        if not isinstance(current_history, list):
            current_history = []
        
        # Only append if the last entry isn't already this status
        if not current_history or current_history[-1].get('status') != history_entry['status']:
            current_history.append(history_entry)
            order.tracking_history = current_history

    order.status = new_status
    if data.get('payment_status'):
        order.payment_status = data['payment_status']

    # Logistics fields...
    logistics_fields = ['awb_number', 'shipping_carrier', 'total_weight', 'pallet_count', 'dimensions']
    for field in logistics_fields:
        if field in data:
            setattr(order, field, data[field])

    if data.get('expected_delivery'):
        try:
            order.expected_delivery = datetime.fromisoformat(data['expected_delivery'].replace('Z', '+00:00'))
        except (ValueError, TypeError):
            pass

    # Allow manual override if history is provided in request
    if data.get('tracking_history'):
        order.tracking_history = data['tracking_history']

    db.session.commit()
    return jsonify({'message': 'Order status and logistics updated', 'order': order.to_dict()})


# ── User Management ───────────────────────────────────────

@admin_bp.route('/users', methods=['GET'])
@admin_required
def list_users():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 20, type=int)
    search = request.args.get('search')

    query = User.query.filter_by(role='user')
    if search:
        search_term = f'%{search}%'
        query = query.filter(
            db.or_(
                User.name.ilike(search_term),
                User.email.ilike(search_term),
                User.company_name.ilike(search_term),
            )
        )

    pagination = query.order_by(User.created_at.desc()) \
        .paginate(page=page, per_page=per_page, error_out=False)

    return jsonify({
        'users': [u.to_dict() for u in pagination.items],
        'pagination': {
            'page': pagination.page,
            'total': pagination.total,
            'pages': pagination.pages,
        }
    })


@admin_bp.route('/users/<int:user_id>/approve', methods=['PUT'])
@admin_required
def approve_user(user_id):
    user = User.query.get_or_404(user_id)
    user.is_approved = True
    db.session.commit()
    return jsonify({'message': 'User approved', 'user': user.to_dict()})


@admin_bp.route('/register-user', methods=['POST'])
@admin_required
def admin_register_user():
    """Admin registers a new user (pre-verified, pre-approved)."""
    data = request.get_json()

    required = ['name', 'email', 'password']
    for field in required:
        if not data.get(field):
            return jsonify({'error': f'{field} is required'}), 400

    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already registered'}), 409

    user = User(
        name=data['name'],
        email=data['email'],
        phone=data.get('phone'),
        company_name=data.get('company_name'),
        gstin=data.get('gstin'),
        address=data.get('address'),
        city=data.get('city'),
        state=data.get('state'),
        pincode=data.get('pincode'),
        role=data.get('role', 'user'),
        is_approved=True,
        email_verified=True,
    )
    user.set_password(data['password'])

    db.session.add(user)
    db.session.commit()
    return jsonify({'message': 'User registered successfully', 'user': user.to_dict()}), 201


# ── Inventory Management ─────────────────────────────────

@admin_bp.route('/inventory', methods=['GET'])
@admin_required
def get_inventory():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 20, type=int)
    low_stock = request.args.get('low_stock', type=str)

    query = Product.query.filter_by(is_active=True)
    if low_stock == 'true':
        query = query.filter(Product.stock < 10)

    pagination = query.order_by(Product.stock.asc()) \
        .paginate(page=page, per_page=per_page, error_out=False)

    return jsonify({
        'products': [p.to_dict(brief=True) for p in pagination.items],
        'pagination': {
            'page': pagination.page,
            'total': pagination.total,
            'pages': pagination.pages,
        }
    })


@admin_bp.route('/inventory/<int:product_id>/restock', methods=['PUT'])
@admin_required
def restock_product(product_id):
    product = Product.query.get_or_404(product_id)
    data = request.get_json()
    quantity = data.get('quantity', 0)
    if quantity <= 0:
        return jsonify({'error': 'Quantity must be positive'}), 400

    product.stock += quantity
    db.session.commit()
    return jsonify({'message': f'Restocked {quantity} units', 'product': product.to_dict(brief=True)})


# ── Reports ──────────────────────────────────────────────

@admin_bp.route('/reports', methods=['GET'])
@admin_required
def get_reports():
    period = request.args.get('period', '30')  # days
    days = int(period)
    start_date = datetime.utcnow() - timedelta(days=days)

    # Revenue by day
    daily_revenue = db.session.query(
        func.date(Order.created_at).label('date'),
        func.sum(Order.total_amount).label('revenue'),
        func.count(Order.id).label('orders')
    ).filter(
        Order.created_at >= start_date
    ).group_by(
        func.date(Order.created_at)
    ).all()

    # Top products by quantity sold
    from models.order import OrderItem
    top_products = db.session.query(
        Product.name,
        func.sum(OrderItem.quantity).label('total_sold'),
        func.sum(OrderItem.subtotal).label('total_revenue')
    ).join(OrderItem, OrderItem.product_id == Product.id) \
        .filter(OrderItem.order_id == Order.id, Order.created_at >= start_date) \
        .group_by(Product.name) \
        .order_by(func.sum(OrderItem.subtotal).desc()) \
        .limit(10).all()

    # Category breakdown
    category_revenue = db.session.query(
        Category.name,
        func.sum(OrderItem.subtotal).label('revenue')
    ).join(Product, Product.category_id == Category.id) \
        .join(OrderItem, OrderItem.product_id == Product.id) \
        .group_by(Category.name) \
        .all()

    return jsonify({
        'daily_revenue': [
            {'date': str(r.date), 'revenue': round(r.revenue, 2), 'orders': r.orders}
            for r in daily_revenue
        ],
        'top_products': [
            {'name': p.name, 'total_sold': p.total_sold, 'revenue': round(p.total_revenue, 2)}
            for p in top_products
        ],
        'category_revenue': [
            {'name': c.name, 'revenue': round(c.revenue, 2)}
            for c in category_revenue
        ],
    })


# ── Categories Management ────────────────────────────────

@admin_bp.route('/categories', methods=['POST'])
@admin_required
def create_category():
    data = request.get_json()
    if not data.get('name') or not data.get('slug'):
        return jsonify({'error': 'name and slug are required'}), 400

    category = Category(
        name=data['name'],
        slug=data['slug'],
        description=data.get('description'),
        image_url=data.get('image_url'),
        icon=data.get('icon', 'category'),
    )
    db.session.add(category)
    db.session.commit()
    return jsonify({'message': 'Category created', 'category': category.to_dict()}), 201

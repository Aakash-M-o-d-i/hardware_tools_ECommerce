from flask import Blueprint, request, jsonify
from models.product import Product, Category
from extensions import db

product_bp = Blueprint('products', __name__, url_prefix='/api')


@product_bp.route('/products', methods=['GET'])
def get_products():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 24, type=int)
    category = request.args.get('category')
    brand = request.args.get('brand')
    search = request.args.get('search')
    min_price = request.args.get('min_price', type=float)
    max_price = request.args.get('max_price', type=float)
    sort = request.args.get('sort', 'newest')
    in_stock = request.args.get('in_stock', type=str)

    query = Product.query.filter_by(is_active=True)

    # Filters
    if category:
        cat = Category.query.filter_by(slug=category).first()
        if cat:
            query = query.filter_by(category_id=cat.id)

    if brand:
        brands = brand.split(',')
        query = query.filter(Product.brand.in_(brands))

    if search:
        search_term = f'%{search}%'
        query = query.filter(
            db.or_(
                Product.name.ilike(search_term),
                Product.description.ilike(search_term),
                Product.brand.ilike(search_term),
                Product.model_number.ilike(search_term),
            )
        )

    if min_price is not None:
        query = query.filter(Product.wholesale_price >= min_price)
    if max_price is not None:
        query = query.filter(Product.wholesale_price <= max_price)

    if in_stock == 'true':
        query = query.filter(Product.stock > 0)

    # Sorting
    sort_map = {
        'newest': Product.created_at.desc(),
        'price_low': Product.wholesale_price.asc(),
        'price_high': Product.wholesale_price.desc(),
        'name_asc': Product.name.asc(),
        'name_desc': Product.name.desc(),
        'popularity': Product.stock.desc(),
    }
    query = query.order_by(sort_map.get(sort, Product.created_at.desc()))

    pagination = query.paginate(page=page, per_page=per_page, error_out=False)

    # Get unique brands for filter sidebar
    all_brands = db.session.query(Product.brand).distinct().filter(Product.brand.isnot(None)).all()

    return jsonify({
        'products': [p.to_dict(brief=True) for p in pagination.items],
        'pagination': {
            'page': pagination.page,
            'per_page': pagination.per_page,
            'total': pagination.total,
            'pages': pagination.pages,
            'has_next': pagination.has_next,
            'has_prev': pagination.has_prev,
        },
        'filters': {
            'brands': sorted([b[0] for b in all_brands if b[0]]),
        }
    })


@product_bp.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    product = Product.query.get_or_404(product_id)
    return jsonify({'product': product.to_dict()})


@product_bp.route('/categories', methods=['GET'])
def get_categories():
    categories = Category.query.all()
    return jsonify({
        'categories': [c.to_dict(include_count=True) for c in categories]
    })


@product_bp.route('/categories/<slug>', methods=['GET'])
def get_category(slug):
    category = Category.query.filter_by(slug=slug).first_or_404()
    return jsonify({'category': category.to_dict(include_count=True)})

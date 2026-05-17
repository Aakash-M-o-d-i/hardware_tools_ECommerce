from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.order import Order, OrderItem
from models.cart import Cart
from models.product import Product
from extensions import db

order_bp = Blueprint('orders', __name__, url_prefix='/api')

GST_RATE = 0.18  # 18% GST


@order_bp.route('/checkout', methods=['POST'])
@jwt_required()
def checkout():
    user_id = int(get_jwt_identity())
    data = request.get_json()

    cart_items = Cart.query.filter_by(user_id=user_id).all()
    if not cart_items:
        return jsonify({'error': 'Cart is empty'}), 400

    # Calculate totals
    subtotal = 0
    order_items = []

    for cart_item in cart_items:
        product = cart_item.product
        if not product or not product.is_active:
            continue

        if product.stock < cart_item.quantity:
            return jsonify({
                'error': f'Insufficient stock for {product.name}. Available: {product.stock}'
            }), 400

        unit_price = product.wholesale_price or product.price
        item_subtotal = unit_price * cart_item.quantity
        subtotal += item_subtotal

        order_items.append(OrderItem(
            product_id=product.id,
            quantity=cart_item.quantity,
            unit_price=unit_price,
            subtotal=item_subtotal,
        ))

        # Reduce stock
        product.stock -= cart_item.quantity

    discount = data.get('discount_amount', 0)
    net_amount = subtotal - discount
    gst = round(net_amount * GST_RATE, 2)
    total = round(net_amount + gst, 2)

    from datetime import datetime
    order = Order(
        user_id=user_id,
        total_amount=total,
        gst_amount=gst,
        discount_amount=discount,
        shipping_address=data.get('shipping_address'),
        po_number=data.get('po_number'),
        notes=data.get('notes'),
        tracking_history=[{
            'status': 'Order Placed',
            'location': 'Client Portal',
            'time': datetime.utcnow().isoformat(),
            'message': 'Command received and queued for fulfillment.'
        }]
    )
    order.items = order_items

    # Update user address if not already set (for auto-set on repurchase)
    from models.user import User
    user = User.query.get(user_id)
    if user and not user.address and data.get('shipping_address'):
        user.address = data.get('shipping_address')

    db.session.add(order)
    # Clear cart
    Cart.query.filter_by(user_id=user_id).delete()
    db.session.commit()

    return jsonify({
        'message': 'Order placed successfully',
        'order': order.to_dict(include_items=True)
    }), 201


@order_bp.route('/orders', methods=['GET'])
@jwt_required()
def get_orders():
    user_id = int(get_jwt_identity())
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)

    pagination = Order.query.filter_by(user_id=user_id) \
        .order_by(Order.created_at.desc()) \
        .paginate(page=page, per_page=per_page, error_out=False)

    return jsonify({
        'orders': [o.to_dict() for o in pagination.items],
        'pagination': {
            'page': pagination.page,
            'total': pagination.total,
            'pages': pagination.pages,
        }
    })


@order_bp.route('/orders/<int:order_id>', methods=['GET'])
@jwt_required()
def get_order(order_id):
    user_id = int(get_jwt_identity())
    order = Order.query.filter_by(id=order_id, user_id=user_id).first_or_404()
    return jsonify({'order': order.to_dict(include_items=True)})

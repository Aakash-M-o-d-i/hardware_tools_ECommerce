from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.cart import Cart
from models.product import Product
from extensions import db

cart_bp = Blueprint('cart', __name__, url_prefix='/api')


@cart_bp.route('/cart', methods=['GET'])
@jwt_required()
def get_cart():
    user_id = int(get_jwt_identity())
    items = Cart.query.filter_by(user_id=user_id).all()

    cart_data = [item.to_dict() for item in items]
    total = sum(item['subtotal'] for item in cart_data)

    return jsonify({
        'items': cart_data,
        'total': round(total, 2),
        'item_count': len(items),
    })


@cart_bp.route('/cart', methods=['POST'])
@jwt_required()
def add_to_cart():
    user_id = int(get_jwt_identity())
    data = request.get_json()

    product_id = data.get('product_id')
    quantity = data.get('quantity', 1)

    if not product_id:
        return jsonify({'error': 'product_id is required'}), 400

    product = Product.query.get(product_id)
    if not product:
        return jsonify({'error': 'Product not found'}), 404

    if quantity < product.min_order_qty:
        return jsonify({'error': f'Minimum order quantity is {product.min_order_qty}'}), 400

    # Check if item already in cart
    existing = Cart.query.filter_by(user_id=user_id, product_id=product_id).first()
    if existing:
        existing.quantity += quantity
    else:
        existing = Cart(user_id=user_id, product_id=product_id, quantity=quantity)
        db.session.add(existing)

    db.session.commit()
    return jsonify({'message': 'Added to cart', 'item': existing.to_dict()}), 201


@cart_bp.route('/cart/<int:item_id>', methods=['PUT'])
@jwt_required()
def update_cart_item(item_id):
    user_id = int(get_jwt_identity())
    item = Cart.query.filter_by(id=item_id, user_id=user_id).first_or_404()

    data = request.get_json()
    quantity = data.get('quantity')

    if quantity is not None:
        if quantity <= 0:
            db.session.delete(item)
            db.session.commit()
            return jsonify({'message': 'Item removed from cart'})
        item.quantity = quantity

    db.session.commit()
    return jsonify({'message': 'Cart updated', 'item': item.to_dict()})


@cart_bp.route('/cart/<int:item_id>', methods=['DELETE'])
@jwt_required()
def remove_from_cart(item_id):
    user_id = int(get_jwt_identity())
    item = Cart.query.filter_by(id=item_id, user_id=user_id).first_or_404()

    db.session.delete(item)
    db.session.commit()
    return jsonify({'message': 'Item removed from cart'})


@cart_bp.route('/cart/clear', methods=['DELETE'])
@jwt_required()
def clear_cart():
    user_id = int(get_jwt_identity())
    Cart.query.filter_by(user_id=user_id).delete()
    db.session.commit()
    return jsonify({'message': 'Cart cleared'})

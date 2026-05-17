from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.wishlist import Wishlist
from models.product import Product
from extensions import db

wishlist_bp = Blueprint('wishlist', __name__, url_prefix='/api')


@wishlist_bp.route('/wishlist', methods=['GET'])
@jwt_required()
def get_wishlist():
    user_id = int(get_jwt_identity())
    items = Wishlist.query.filter_by(user_id=user_id).all()
    return jsonify({
        'items': [item.to_dict() for item in items],
        'count': len(items),
    })


@wishlist_bp.route('/wishlist', methods=['POST'])
@jwt_required()
def add_to_wishlist():
    user_id = int(get_jwt_identity())
    data = request.get_json()
    product_id = data.get('product_id')

    if not product_id:
        return jsonify({'error': 'product_id is required'}), 400

    if not Product.query.get(product_id):
        return jsonify({'error': 'Product not found'}), 404

    existing = Wishlist.query.filter_by(user_id=user_id, product_id=product_id).first()
    if existing:
        return jsonify({'message': 'Already in wishlist', 'item': existing.to_dict()})

    item = Wishlist(user_id=user_id, product_id=product_id)
    db.session.add(item)
    db.session.commit()
    return jsonify({'message': 'Added to wishlist', 'item': item.to_dict()}), 201


@wishlist_bp.route('/wishlist/<int:item_id>', methods=['DELETE'])
@jwt_required()
def remove_from_wishlist(item_id):
    user_id = int(get_jwt_identity())
    item = Wishlist.query.filter_by(id=item_id, user_id=user_id).first_or_404()
    db.session.delete(item)
    db.session.commit()
    return jsonify({'message': 'Removed from wishlist'})


@wishlist_bp.route('/wishlist/product/<int:product_id>', methods=['DELETE'])
@jwt_required()
def remove_from_wishlist_by_product(product_id):
    user_id = int(get_jwt_identity())
    item = Wishlist.query.filter_by(user_id=user_id, product_id=product_id).first_or_404()
    db.session.delete(item)
    db.session.commit()
    return jsonify({'message': 'Removed from wishlist'})

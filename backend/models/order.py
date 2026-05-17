from extensions import db
from datetime import datetime


class Order(db.Model):
    __tablename__ = 'orders'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    total_amount = db.Column(db.Float, nullable=False)
    gst_amount = db.Column(db.Float, default=0)
    discount_amount = db.Column(db.Float, default=0)
    status = db.Column(db.String(20), default='pending')
    shipping_address = db.Column(db.Text)
    po_number = db.Column(db.String(50))
    payment_status = db.Column(db.String(20), default='unpaid')
    notes = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    items = db.relationship('OrderItem', backref='order', lazy=True, cascade='all, delete-orphan')

    # Logistics & Tracking
    awb_number = db.Column(db.String(50))
    shipping_carrier = db.Column(db.String(50), default='Tekin Express')
    total_weight = db.Column(db.Float)
    pallet_count = db.Column(db.Integer)
    dimensions = db.Column(db.String(100))
    expected_delivery = db.Column(db.DateTime)
    tracking_history = db.Column(db.JSON)  # List of {status, location, time}

    def to_dict(self, include_items=False):
        data = {
            'id': self.id,
            'user_id': self.user_id,
            'total_amount': self.total_amount,
            'gst_amount': self.gst_amount,
            'discount_amount': self.discount_amount,
            'status': self.status,
            'shipping_address': self.shipping_address,
            'po_number': self.po_number,
            'payment_status': self.payment_status,
            'notes': self.notes,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'item_count': len(self.items),
            'user_name': self.user.name if self.user else None,
            'company_name': self.user.company_name if self.user else None,
            'awb_number': self.awb_number,
            'shipping_carrier': self.shipping_carrier,
            'total_weight': self.total_weight,
            'pallet_count': self.pallet_count,
            'dimensions': self.dimensions,
            'expected_delivery': self.expected_delivery.isoformat() if self.expected_delivery else None,
            'tracking_history': self.tracking_history or [],
        }
        if include_items:
            data['items'] = [item.to_dict() for item in self.items]
        return data


class OrderItem(db.Model):
    __tablename__ = 'order_items'

    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.Integer, db.ForeignKey('orders.id'), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey('products.id'), nullable=False)
    quantity = db.Column(db.Integer, nullable=False)
    unit_price = db.Column(db.Float, nullable=False)
    subtotal = db.Column(db.Float, nullable=False)

    product = db.relationship('Product', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'product_id': self.product_id,
            'product_name': self.product.name if self.product else 'Deleted Product',
            'product_image': self.product.image_url if self.product else None,
            'product_model': self.product.model_number if self.product else None,
            'quantity': self.quantity,
            'unit_price': self.unit_price,
            'subtotal': self.subtotal,
        }

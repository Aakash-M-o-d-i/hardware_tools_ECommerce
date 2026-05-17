from extensions import db
from datetime import datetime


class Category(db.Model):
    __tablename__ = 'categories'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    slug = db.Column(db.String(100), unique=True, nullable=False)
    description = db.Column(db.Text)
    image_url = db.Column(db.String(500))
    icon = db.Column(db.String(50), default='category')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    products = db.relationship('Product', backref='category', lazy=True)

    def to_dict(self, include_count=False):
        data = {
            'id': self.id,
            'name': self.name,
            'slug': self.slug,
            'description': self.description,
            'image_url': self.image_url,
            'icon': self.icon,
        }
        if include_count:
            data['product_count'] = len(self.products)
        return data


class Product(db.Model):
    __tablename__ = 'products'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text)
    price = db.Column(db.Float, nullable=False)
    wholesale_price = db.Column(db.Float)
    image_url = db.Column(db.String(500))
    category_id = db.Column(db.Integer, db.ForeignKey('categories.id'))
    brand = db.Column(db.String(100))
    model_number = db.Column(db.String(50))
    stock = db.Column(db.Integer, default=0)
    min_order_qty = db.Column(db.Integer, default=1)
    specifications = db.Column(db.JSON)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    cart_entries = db.relationship('Cart', backref='product', lazy=True, cascade='all, delete-orphan')
    wishlist_entries = db.relationship('Wishlist', backref='product', lazy=True, cascade='all, delete-orphan')

    @property
    def stock_status(self):
        if self.stock <= 0:
            return 'out_of_stock'
        elif self.stock < 10:
            return 'low_stock'
        return 'in_stock'

    @property
    def discount_percentage(self):
        if self.wholesale_price and self.price > 0:
            return round(((self.price - self.wholesale_price) / self.price) * 100, 1)
        return 0

    def to_dict(self, brief=False):
        data = {
            'id': self.id,
            'name': self.name,
            'price': self.price,
            'wholesale_price': self.wholesale_price,
            'image_url': self.image_url,
            'brand': self.brand,
            'model_number': self.model_number,
            'stock': self.stock,
            'stock_status': self.stock_status,
            'min_order_qty': self.min_order_qty,
            'discount_percentage': self.discount_percentage,
            'category_id': self.category_id,
            'category': self.category.to_dict() if self.category else None,
        }
        if not brief:
            data.update({
                'description': self.description,
                'specifications': self.specifications,
                'is_active': self.is_active,
                'created_at': self.created_at.isoformat() if self.created_at else None,
            })
        return data

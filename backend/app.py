import os
import sys
from flask import Flask

# Add backend directory to path for absolute imports
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from config import config_map
from extensions import db, jwt, cors


def create_app(config_name=None):
    """Flask application factory."""
    if config_name is None:
        config_name = os.getenv('FLASK_ENV', 'development')

    app = Flask(__name__)
    app.config.from_object(config_map.get(config_name, config_map['default']))

    # Initialize extensions
    db.init_app(app)
    jwt.init_app(app)
    cors.init_app(app, origins=app.config.get('CORS_ORIGINS', ['*']))

    # Register blueprints
    from routes.auth_routes import auth_bp
    from routes.product_routes import product_bp
    from routes.cart_routes import cart_bp
    from routes.order_routes import order_bp
    from routes.wishlist_routes import wishlist_bp
    from routes.admin_routes import admin_bp

    app.register_blueprint(auth_bp)
    app.register_blueprint(product_bp)
    app.register_blueprint(cart_bp)
    app.register_blueprint(order_bp)
    app.register_blueprint(wishlist_bp)
    app.register_blueprint(admin_bp)

    # Health check
    @app.route('/api/health')
    def health():
        return {'status': 'ok', 'service': 'Tekin Enterprises API'}

    # Ensure upload directory exists
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

    # Create tables and seed data on first run
    with app.app_context():
        # Import all models so SQLAlchemy knows about them
        from models import User, Product, Category, Cart, Order, OrderItem, Wishlist
        db.create_all()
        _seed_data(app)

    return app


def _seed_data(app):
    """Seed initial categories, admin user, and sample products."""
    from models.user import User
    from models.product import Category, Product

    # Only seed if categories table is empty
    if Category.query.first():
        return

    print('🌱 Seeding initial data...')

    # ── Admin Users ──────────────────────────────────────
    admin1 = User(
        name='Alex Foreman',
        email='admin@tekin.com',
        role='admin',
        company_name='Tekin Enterprises',
        is_approved=True,
        email_verified=True,
    )
    admin1.set_password('admin123')
    db.session.add(admin1)

    admin2 = User(
        name='Aakash Modi',
        email='aakashmodi150@gmail.com',
        role='admin',
        company_name='Tekin Enterprises',
        is_approved=True,
        email_verified=True,
    )
    admin2.set_password('ganesh')
    db.session.add(admin2)

    # ── Demo Wholesale User ──────────────────────────────
    demo_user = User(
        name='Amit Sharma',
        email='amit@techbuild.com',
        role='user',
        company_name='TechBuild Infrastructure Pvt Ltd',
        gstin='27AAACT0000A1Z5',
        phone='+91 98765 43210',
        address='Plot 42, Industrial Model Township',
        city='Gurugram',
        state='Haryana',
        pincode='122015',
        is_approved=True,
        email_verified=True,
    )
    demo_user.set_password('user123')
    db.session.add(demo_user)

    # ── Categories ───────────────────────────────────────
    categories_data = [
        ('Abrasives', 'abrasives', 'Heavy duty grinding and sanding discs', 'blur_circular'),
        ('Diamond Blades', 'diamond-blades', 'Precision diamond cutting blades', 'content_cut'),
        ('TCT Saws', 'tct-saws', 'Tungsten carbide tipped circular saw blades', 'carpenter'),
        ('Hand Tools', 'hand-tools', 'Professional grade manual tools', 'build'),
        ('Power Tools', 'power-tools', 'Electric and cordless power equipment', 'electric_bolt'),
        ('Safety Gear', 'safety-gear', 'Industrial protective equipment', 'health_and_safety'),
        ('Measuring Tools', 'measuring-tools', 'Precision measurement instruments', 'straighten'),
        ('Garden Tools', 'garden-tools', 'Commercial landscaping equipment', 'yard'),
    ]
    cats = {}
    for name, slug, desc, icon in categories_data:
        cat = Category(name=name, slug=slug, description=desc, icon=icon)
        db.session.add(cat)
        cats[slug] = cat

    db.session.flush()  # Get IDs

    # ── Products (with image URLs) ───────────────────────
    # Using picsum/placeholder images per category
    IMG = 'https://images.unsplash.com/photo'
    products_data = [
        ('Golden Bullet Grinding Disc 4" x 6mm', 'Heavy duty depressed centre grinding wheel for metal fabrication', 45.00, 32.00, cats['abrasives'].id, 'Golden Bullet', 'GB-GD-4006', 500, 50,
         '{"size":"4 inch (100mm)","thickness":"6mm","rpm":"15300","application":"Metal Grinding"}',
         f'{IMG}-1504328345606-18bbc8c9d7d1?w=400&h=400&fit=crop'),
        ('Xtra Power Cutting Disc 4" x 1.2mm', 'Ultra thin cutting wheel for precise metal cutting', 35.00, 24.00, cats['abrasives'].id, 'Xtra Power', 'XP-CD-4012', 800, 100,
         '{"size":"4 inch (100mm)","thickness":"1.2mm","rpm":"15300"}',
         f'{IMG}-1590959651373-a3db0f38a961?w=400&h=400&fit=crop'),
        ('Hi-Tenci Flap Disc 4" 80 Grit', 'Premium aluminium oxide flap disc for finishing', 85.00, 62.00, cats['abrasives'].id, 'Hi-Tenci', 'HT-FD-4080', 300, 25,
         '{"size":"4 inch (100mm)","grit":"80","material":"Aluminium Oxide"}',
         f'{IMG}-1572981779307-38b8cabb2407?w=400&h=400&fit=crop'),
        ('Tekin Pro Segmented Diamond Blade 4"', 'General purpose segmented blade for concrete', 320.00, 245.00, cats['diamond-blades'].id, 'Tekin Pro', 'TP-DB-4SEG', 200, 10,
         '{"size":"4 inch (110mm)","bore":"20mm","segments":"8","type":"Segmented"}',
         f'{IMG}-1558618666-fcd25c85f7f7?w=400&h=400&fit=crop'),
        ('Rainbow Turbo Diamond Blade 5"', 'Fast cutting turbo rim blade for granite', 580.00, 420.00, cats['diamond-blades'].id, 'Rainbow', 'RB-DB-5TRB', 150, 5,
         '{"size":"5 inch (125mm)","bore":"22.23mm","type":"Turbo"}',
         f'{IMG}-1530124566582-a45a7c0c171c?w=400&h=400&fit=crop'),
        ('Matrixx Continuous Rim Diamond Blade 4"', 'Smooth cutting for tiles and ceramics', 290.00, 210.00, cats['diamond-blades'].id, 'Matrixx', 'MX-DB-4CON', 250, 10,
         '{"size":"4 inch (110mm)","type":"Continuous"}',
         f'{IMG}-1616400619175-5beda3a17896?w=400&h=400&fit=crop'),
        ('Golden Bullet TCT Saw Blade 7" 40T', 'Carbide tipped circular saw blade', 450.00, 340.00, cats['tct-saws'].id, 'Golden Bullet', 'GB-TCT-740', 120, 5,
         '{"size":"7 inch (180mm)","teeth":"40T","bore":"25.4mm"}',
         f'{IMG}-1504148455328-c376907d6c4c?w=400&h=400&fit=crop'),
        ('Xtra Power TCT Saw Blade 10" 60T', 'Professional grade saw blade for crosscuts', 890.00, 680.00, cats['tct-saws'].id, 'Xtra Power', 'XP-TCT-1060', 80, 3,
         '{"size":"10 inch (254mm)","teeth":"60T","bore":"30mm"}',
         f'{IMG}-1426927308491-6380b6a9936f?w=400&h=400&fit=crop'),
        ('SteelForge 18" Adjustable Wrench', 'Industrial grade chrome finish wrench', 480.00, 345.00, cats['hand-tools'].id, 'SteelForge', 'SF-WR-18', 200, 25,
         '{"length":"18 inch","jaw":"55mm","material":"Chrome Vanadium"}',
         f'{IMG}-1581166397663-b0da2ef12ae2?w=400&h=400&fit=crop'),
        ('PrecisionTek Digital Vernier Caliper 8"', '0.01mm accuracy digital caliper', 1200.00, 780.00, cats['hand-tools'].id, 'PrecisionTek', 'PT-DIGI-8', 150, 20,
         '{"range":"0-200mm","accuracy":"0.01mm","display":"LCD Digital"}',
         f'{IMG}-1589820296156-2092d86714d0?w=400&h=400&fit=crop'),
        ('SteelForge 128-Piece Socket Set', 'Master grade impact socket set', 6800.00, 4850.00, cats['hand-tools'].id, 'SteelForge', 'SF-SKT-128', 60, 2,
         '{"pieces":"128","drive":"1/4, 3/8, 1/2 inch","material":"Chrome Vanadium"}',
         f'{IMG}-1580901369227-308f6f40bdeb?w=400&h=400&fit=crop'),
        ('IndustrialMax Hammer Drill 20V', 'Cordless brushless hammer drill', 8500.00, 6200.00, cats['power-tools'].id, 'IndustrialMax', 'IM-HD-20V', 75, 5,
         '{"voltage":"20V","speed":"0-2000 RPM","torque":"80 Nm","motor":"Brushless"}',
         f'{IMG}-1504148455328-c376907d6c4c?w=400&h=400&fit=crop'),
        ('SteelForge Angle Grinder 850W', 'Heavy duty 4.5 inch angle grinder', 3200.00, 2400.00, cats['power-tools'].id, 'SteelForge', 'SF-AG-850', 100, 10,
         '{"power":"850W","disc":"4.5 inch (115mm)","speed":"11000 RPM"}',
         f'{IMG}-1572981779307-38b8cabb2407?w=400&h=400&fit=crop'),
        ('SteelForge Air Compressor 24 Gallon', 'Portable vertical air compressor', 18000.00, 13500.00, cats['power-tools'].id, 'SteelForge', 'SF-AIR-24', 30, 1,
         '{"capacity":"24 Gallon","pressure":"150 PSI","motor":"2 HP"}',
         f'{IMG}-1558618666-fcd25c85f7f7?w=400&h=400&fit=crop'),
        ('IndustrialMax Kevlar Work Gloves', 'Kevlar-lined cut resistant gloves', 220.00, 142.00, cats['safety-gear'].id, 'IndustrialMax', 'IM-SAF-GL', 1000, 100,
         '{"material":"Kevlar + Leather","cut_level":"A4","sizes":"M, L, XL"}',
         f'{IMG}-1590959651373-a3db0f38a961?w=400&h=400&fit=crop'),
        ('PrecisionTek Safety Hard Hat', 'Ventilated ratchet suspension helmet', 350.00, 220.00, cats['safety-gear'].id, 'PrecisionTek', 'PT-HHT-99', 500, 50,
         '{"type":"Type II","material":"HDPE","suspension":"6-Point Ratchet"}',
         f'{IMG}-1530124566582-a45a7c0c171c?w=400&h=400&fit=crop'),
    ]

    import json
    for name, desc, price, wprice, cat_id, brand, model, stock, moq, specs, img_url in products_data:
        product = Product(
            name=name, description=desc, price=price, wholesale_price=wprice,
            category_id=cat_id, brand=brand, model_number=model, stock=stock,
            min_order_qty=moq, specifications=json.loads(specs), image_url=img_url,
        )
        db.session.add(product)

    db.session.commit()
    print('✅ Seed data loaded: 3 users (2 admin + 1 buyer), 8 categories, 16 products')


if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)

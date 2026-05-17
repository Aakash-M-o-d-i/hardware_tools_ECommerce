from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from models.user import User
from extensions import db
from services.email_service import send_otp_email

auth_bp = Blueprint('auth', __name__, url_prefix='/api')


def _send_otp(user):
    """Send OTP to user via Brevo email. Falls back to console in dev."""
    otp = user.generate_otp()
    db.session.commit()
    send_otp_email(user.email, user.name, otp)
    return otp


@auth_bp.route('/register', methods=['POST'])
def register():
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
        email_verified=False,
    )
    user.set_password(data['password'])

    db.session.add(user)
    db.session.commit()

    # Send OTP for email verification
    otp = _send_otp(user)

    response = {
        'message': 'Registration successful. Please verify your email.',
        'requires_verification': True,
        'email': user.email,
        'user_id': user.id,
    }
    # In dev mode, include OTP in response for easy testing
    if current_app.debug:
        response['dev_otp'] = otp

    return jsonify(response), 201


@auth_bp.route('/send-otp', methods=['POST'])
def send_otp():
    """Send/resend OTP to user email."""
    data = request.get_json()
    email = data.get('email')
    if not email:
        return jsonify({'error': 'Email is required'}), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({'error': 'User not found'}), 404

    if user.email_verified:
        return jsonify({'message': 'Email already verified'}), 200

    otp = _send_otp(user)

    response = {'message': 'OTP sent successfully'}
    if current_app.debug:
        response['dev_otp'] = otp

    return jsonify(response)


@auth_bp.route('/verify-otp', methods=['POST'])
def verify_otp():
    """Verify OTP and return JWT token."""
    data = request.get_json()
    email = data.get('email')
    code = data.get('otp')

    if not email or not code:
        return jsonify({'error': 'Email and OTP are required'}), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({'error': 'User not found'}), 404

    if user.email_verified:
        token = create_access_token(identity=str(user.id))
        return jsonify({
            'message': 'Email already verified',
            'token': token,
            'user': user.to_dict()
        })

    if not user.verify_otp(code):
        return jsonify({'error': 'Invalid or expired OTP'}), 400

    db.session.commit()

    token = create_access_token(identity=str(user.id))
    return jsonify({
        'message': 'Email verified successfully',
        'token': token,
        'user': user.to_dict()
    })


@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    if not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Email and password are required'}), 400

    user = User.query.filter_by(email=data['email']).first()
    if not user or not user.check_password(data['password']):
        return jsonify({'error': 'Invalid email or password'}), 401

    # If user hasn't verified email, send OTP and require verification
    if not user.email_verified:
        otp = _send_otp(user)
        response = {
            'message': 'Email not verified. OTP sent.',
            'requires_verification': True,
            'email': user.email,
        }
        if current_app.debug:
            response['dev_otp'] = otp
        return jsonify(response), 403

    token = create_access_token(identity=str(user.id))
    return jsonify({
        'message': 'Login successful',
        'token': token,
        'user': user.to_dict()
    })


@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify({'user': user.to_dict()})


@auth_bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return jsonify({'error': 'User not found'}), 404

    data = request.get_json()
    updatable = ['name', 'phone', 'company_name', 'gstin', 'address', 'city', 'state', 'pincode']
    for field in updatable:
        if field in data:
            setattr(user, field, data[field])

    if data.get('password'):
        user.set_password(data['password'])

    db.session.commit()
    return jsonify({'message': 'Profile updated', 'user': user.to_dict()})

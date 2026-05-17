"""
Brevo (Sendinblue) email service for transactional emails.
Uses the Brevo HTTP API directly (no SDK needed).

Required env var: BREVO_API_KEY
Optional env var: BREVO_SENDER_EMAIL (default: noreply@tekin-enterprises.com)
                  BREVO_SENDER_NAME  (default: Tekin Enterprises)
"""

import os
import requests
from flask import current_app

BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email'


def send_otp_email(to_email, to_name, otp_code):
    """Send OTP verification email via Brevo.

    Returns True if sent successfully, False otherwise.
    Falls back to console logging if BREVO_API_KEY is not set.
    """
    api_key = os.getenv('BREVO_API_KEY')

    if not api_key:
        # Dev fallback — just log
        print(f'📧 [DEV] OTP for {to_email}: {otp_code}')
        return True

    sender_email = os.getenv('BREVO_SENDER_EMAIL', 'noreply@tekin-enterprises.com')
    sender_name = os.getenv('BREVO_SENDER_NAME', 'Tekin Enterprises')

    payload = {
        'sender': {
            'name': sender_name,
            'email': sender_email,
        },
        'to': [
            {
                'email': to_email,
                'name': to_name or to_email,
            }
        ],
        'subject': f'Your Tekin Enterprises Verification Code: {otp_code}',
        'htmlContent': _build_otp_html(otp_code, to_name),
    }

    headers = {
        'accept': 'application/json',
        'api-key': api_key,
        'content-type': 'application/json',
    }

    try:
        response = requests.post(BREVO_API_URL, json=payload, headers=headers, timeout=10)
        if response.status_code in (200, 201):
            print(f'✅ OTP email sent to {to_email} via Brevo')
            return True
        else:
            print(f'❌ Brevo API error: {response.status_code} — {response.text}')
            return False
    except Exception as e:
        print(f'❌ Failed to send email via Brevo: {e}')
        return False


def _build_otp_html(otp_code, name):
    """Build a styled HTML email template for OTP."""
    return f'''
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="margin:0;padding:0;background:#0a0f1a;font-family:'Segoe UI',Arial,sans-serif;">
      <div style="max-width:520px;margin:40px auto;background:#111827;border-radius:16px;overflow:hidden;border:1px solid #1e293b;">
        <!-- Header -->
        <div style="background:linear-gradient(135deg,#0a0f1a 0%,#1a1f2e 100%);padding:32px 32px 24px;text-align:center;">
          <div style="display:inline-flex;align-items:center;gap:12px;">
            <div style="width:40px;height:40px;background:rgba(234,88,12,0.2);border-radius:10px;display:flex;align-items:center;justify-content:center;">
              <span style="font-size:24px;">🔧</span>
            </div>
            <span style="font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">Tekin Enterprises</span>
          </div>
        </div>

        <!-- Body -->
        <div style="padding:32px;">
          <h1 style="color:#ffffff;font-size:24px;font-weight:700;margin:0 0 8px;">Verify Your Email</h1>
          <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 28px;">
            Hi {name or 'there'},<br>Use the code below to verify your email address for your Tekin Enterprises wholesale account.
          </p>

          <!-- OTP Code -->
          <div style="background:#0a0f1a;border:2px solid #ea580c;border-radius:12px;padding:20px;text-align:center;margin-bottom:24px;">
            <span style="font-size:36px;font-weight:800;letter-spacing:12px;color:#ea580c;font-family:'Courier New',monospace;">{otp_code}</span>
          </div>

          <p style="color:#64748b;font-size:13px;line-height:1.6;margin:0 0 4px;">
            ⏱ This code expires in <strong style="color:#ffffff;">5 minutes</strong>.
          </p>
          <p style="color:#64748b;font-size:13px;line-height:1.6;margin:0;">
            If you didn't request this code, you can safely ignore this email.
          </p>
        </div>

        <!-- Footer -->
        <div style="padding:20px 32px;border-top:1px solid #1e293b;text-align:center;">
          <p style="color:#475569;font-size:11px;margin:0;">
            &copy; 2026 Tekin Enterprises Industrial Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </body>
    </html>
    '''

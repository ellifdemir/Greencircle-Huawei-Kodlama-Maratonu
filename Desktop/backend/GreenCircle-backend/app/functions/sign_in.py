import json
import os
from typing import Dict, Any


def _load_accounts() -> list:
    """Load accounts from data/accounts.json if present, otherwise return a demo list."""
    base = os.path.dirname(os.path.dirname(__file__))
    data_path = os.path.join(base, 'data', 'accounts.json')

    if os.path.exists(data_path):
        try:
            with open(data_path, 'r', encoding='utf-8') as f:
                return json.load(f)
        except Exception:
            return []

    # Demo users (for local/dev only)
    return [
        {"email": "demo@example.com", "password": "demo123", "name": "Demo", "surname": "User"},
    ]


def handler(event, context):
    # Expecting event to contain a JSON body (API Gateway / serverless style)
    try:
        body = event.get('body', '')
        if isinstance(body, str) and body:
            data = json.loads(body)
        elif isinstance(body, dict):
            data = body
        else:
            data = {}
    except Exception:
        data = {}

    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return {
            'statusCode': 400,
            'isBase64Encoded': False,
            'body': json.dumps({'error': 'E-posta ve şifre gerekli'}, ensure_ascii=False),
            'headers': {'Content-Type': 'application/json'}
        }

    accounts = _load_accounts()
    user = None
    for a in accounts:
        try:
            if a.get('email', '').lower() == str(email).lower() and a.get('password') == password:
                user = a
                break
        except Exception:
            continue

    if not user:
        return {
            'statusCode': 401,
            'isBase64Encoded': False,
            'body': json.dumps({'error': 'Geçersiz kimlik bilgileri'}, ensure_ascii=False),
            'headers': {'Content-Type': 'application/json'}
        }

    # Minimal user info for demo
    user_info = {
        'name': user.get('name'),
        'surname': user.get('surname'),
        'email': user.get('email')
    }

    return {
        'statusCode': 200,
        'isBase64Encoded': False,
        'body': json.dumps({'ok': True, 'user': user_info}, ensure_ascii=False),
        'headers': {'Content-Type': 'application/json'}
    }
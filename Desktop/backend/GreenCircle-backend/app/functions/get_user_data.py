import os
import json
from typing import Optional, Dict, Any

import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv


def _load_env():
    base = os.path.dirname(os.path.dirname(__file__))
    
    env_path = os.path.join(base, '.env')
    if os.path.exists(env_path):
        load_dotenv(env_path)


def _get_db_conn():
    host = os.getenv('GAUSS_HOST')
    port = int(os.getenv('GAUSS_PORT', '5432'))
    dbname = os.getenv('GAUSS_DB')
    user = os.getenv('GAUSS_USER')
    password = os.getenv('GAUSS_PASSWORD')

    if not all([host, dbname, user, password]):
        return None

    return psycopg2.connect(host=host, port=port, dbname=dbname, user=user, password=password)


def _parse_request(event: Dict[str, Any]) -> Dict[str, Optional[Any]]:
    # Try JSON body
    body = event.get('body', '')
    data = {}
    try:
        if isinstance(body, str) and body:
            data = json.loads(body)
        elif isinstance(body, dict):
            data = body
    except Exception:
        data = {}

    # Query string (API Gateway style)
    qs = event.get('queryStringParameters') or {}

    # Headers
    headers = {k.lower(): v for k, v in (event.get('headers') or {}).items()} if event.get('headers') else {}

    user_id = None
    email = None

    # Try body
    if data.get('user_id'):
        try:
            user_id = int(data.get('user_id'))
        except Exception:
            user_id = None

    if data.get('email'):
        email = str(data.get('email'))

    # Try query string
    if not user_id and qs.get('user_id'):
        try:
            user_id = int(qs.get('user_id'))
        except Exception:
            user_id = None

    if not email and qs.get('email'):
        email = qs.get('email')

    # Try header 'x-user-id' or 'x-user-email'
    if not user_id and headers.get('x-user-id'):
        try:
            user_id = int(headers.get('x-user-id'))
        except Exception:
            user_id = None

    if not email and headers.get('x-user-email'):
        email = headers.get('x-user-email')

    return {'user_id': user_id, 'email': email}


def handler(event, context):
    """Fetch user profile, reports and awards for the requesting user.

    Accepts identification via JSON body, query parameter or headers:
      - user_id (int) or email (string)
    """
    _load_env()

    parsed = _parse_request(event)
    user_id = parsed['user_id']
    email = parsed['email']

    conn = _get_db_conn()
    if conn is None:
        # Fallback/demo behavior: try to read demo accounts from data/accounts.json
        base = os.path.dirname(os.path.dirname(__file__))
        demo_path = os.path.join(base, 'data', 'accounts.json')
        demo_users = []
        if os.path.exists(demo_path):
            try:
                with open(demo_path, 'r', encoding='utf-8') as f:
                    demo_users = json.load(f)
            except Exception:
                demo_users = []

        matched = None
        if user_id is not None:
            # demo accounts may not have numeric ids; just return first demo user
            matched = demo_users[0] if demo_users else None
        elif email:
            for u in demo_users:
                if u.get('email', '').lower() == email.lower():
                    matched = u
                    break

        if matched:
            user_info = {'id': matched.get('id'), 'name': matched.get('name'), 'surname': matched.get('surname'), 'email': matched.get('email'), 'added_date': matched.get('added_date')}
            return {
                'statusCode': 200,
                'isBase64Encoded': False,
                'body': json.dumps({'user': user_info, 'reports': [], 'awards': []}, ensure_ascii=False),
                'headers': {'Content-Type': 'application/json'}
            }

        return {
            'statusCode': 503,
            'isBase64Encoded': False,
            'body': json.dumps({'error': 'Database credentials not configured; cannot fetch user data.'}, ensure_ascii=False),
            'headers': {'Content-Type': 'application/json'}
        }

    try:
        cur = conn.cursor(cursor_factory=RealDictCursor)

        # Fetch user
        user_row = None
        if user_id is not None:
            cur.execute('SELECT id, name, surname, email, added_date FROM users WHERE id = %s', (user_id,))
            user_row = cur.fetchone()
        elif email:
            cur.execute('SELECT id, name, surname, email, added_date FROM users WHERE lower(email) = lower(%s)', (email,))
            user_row = cur.fetchone()
        else:
            return {
                'statusCode': 400,
                'isBase64Encoded': False,
                'body': json.dumps({'error': 'No user identifier provided (user_id or email required)'}, ensure_ascii=False),
                'headers': {'Content-Type': 'application/json'}
            }

        if not user_row:
            return {
                'statusCode': 404,
                'isBase64Encoded': False,
                'body': json.dumps({'error': 'User not found'}, ensure_ascii=False),
                'headers': {'Content-Type': 'application/json'}
            }

        uid = user_row['id']

        # Fetch reports
        cur.execute('SELECT id, total_carbon_footprint, added_date, path FROM reports WHERE user_id = %s ORDER BY added_date DESC', (uid,))
        reports = cur.fetchall()

        # Fetch awards (medals)
        cur.execute(
            'SELECT m.id, m.title, m.description, ua.awarded_date FROM user_awards ua JOIN medals m ON ua.medal_id = m.id WHERE ua.user_id = %s',
            (uid,)
        )
        awards = cur.fetchall()

        # Close cursor/conn
        cur.close()
        conn.close()

        # Normalize dates to ISO strings
        def _norm_row(r):
            nr = dict(r)
            if 'added_date' in nr and nr['added_date'] is not None:
                nr['added_date'] = nr['added_date'].isoformat()
            if 'awarded_date' in nr and nr['awarded_date'] is not None:
                nr['awarded_date'] = nr['awarded_date'].isoformat()
            return nr

        user_out = dict(user_row)
        if user_out.get('added_date') is not None:
            user_out['added_date'] = user_out['added_date'].isoformat()

        reports_out = [_norm_row(r) for r in reports]
        awards_out = [_norm_row(a) for a in awards]

        return {
            'statusCode': 200,
            'isBase64Encoded': False,
            'body': json.dumps({'user': user_out, 'reports': reports_out, 'awards': awards_out}, ensure_ascii=False),
            'headers': {'Content-Type': 'application/json'}
        }

    except Exception as e:
        try:
            if conn:
                conn.close()
        except Exception:
            pass
        return {
            'statusCode': 500,
            'isBase64Encoded': False,
            'body': json.dumps({'error': 'Failed to fetch user data', 'detail': str(e)}, ensure_ascii=False),
            'headers': {'Content-Type': 'application/json'}
        }
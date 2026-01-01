import os
import json
import csv
import io
import uuid
from datetime import datetime
from typing import Any, Dict
import psycopg2
from dotenv import load_dotenv


def _load_env():
    # Load .env from the app folder if present
    base = os.path.dirname(os.path.dirname(__file__))
    env_path = os.path.join(base, '.env')
    if os.path.exists(env_path):
        load_dotenv(env_path)


def _json_to_csv_bytes(data: Dict[str, Any]) -> bytes:
    # Flatten the JSON keys and values into a single-row CSV
    output = io.StringIO()
    writer = csv.writer(output)

    # Use consistent header ordering (sorted) for reproducibility
    keys = list(data.keys())
    writer.writerow(keys)
    writer.writerow([data.get(k, "") for k in keys])

    return output.getvalue().encode('utf-8')


def _upload_to_obs(content_bytes: bytes, key: str) -> str:
    obs_ak = os.getenv('OBS_AK')
    obs_sk = os.getenv('OBS_SK')
    obs_endpoint = os.getenv('OBS_ENDPOINT')
    obs_bucket = os.getenv('OBS_BUCKET')

    if not all([obs_ak, obs_sk, obs_endpoint, obs_bucket]):
        raise RuntimeError('Missing OBS credentials or configuration in environment')

    # Ensure endpoint has no trailing space
    obs_endpoint = obs_endpoint.strip()

    s3 = boto3.client(
        's3',
        endpoint_url=obs_endpoint,
        aws_access_key_id=obs_ak,
        aws_secret_access_key=obs_sk,
    )

    s3.put_object(Bucket=obs_bucket, Key=key, Body=content_bytes, ContentType='text/csv')

    # Construct full URL to the object
    url = f"{obs_endpoint.rstrip('/')}/{obs_bucket}/{key}"
    return url


def _insert_report_row(user_id: int, total_carbon: str, path: str) -> Dict[str, Any]:
    # Read DB credentials from env
    db_host = os.getenv('GAUSS_HOST')
    db_port = os.getenv('GAUSS_PORT', '5432')
    db_name = os.getenv('GAUSS_DB')
    db_user = os.getenv('GAUSS_USER')
    db_password = os.getenv('GAUSS_PASSWORD')

    if not all([db_host, db_name, db_user, db_password]):
        return {'skipped': True, 'reason': 'Missing GaussDB credentials in environment'}

    conn = None
    try:
        conn = psycopg2.connect(
            host=db_host,
            port=int(db_port),
            dbname=db_name,
            user=db_user,
            password=db_password,
        )
        cur = conn.cursor()

        # Insert row and return generated id if available
        cur.execute(
            """
            INSERT INTO reports (user_id, total_carbon_footprint, path)
            VALUES (%s, %s, %s)
            RETURNING id
            """,
            (user_id, total_carbon, path),
        )
        inserted_id = cur.fetchone()[0]
        conn.commit()
        cur.close()

        return {'skipped': False, 'inserted_id': inserted_id}
    except Exception as e:
        if conn:
            conn.rollback()
        return {'skipped': False, 'error': str(e)}
    finally:
        if conn:
            conn.close()


def handler(event, context):
    """
    Expects an event with a JSON body containing the user's answers (example provided).
    Steps:
      1. Parse JSON and convert to CSV
      2. Upload CSV to OBS (S3-compatible) and get public URL
      3. Insert a row into GaussDB `reports` table with the OBS URL as `path`

    Returns JSON with obs_url and db insertion result.
    """
    _load_env()

    # Parse body (handle both dict and JSON string)
    try:
        body = event.get('body', '')
        if isinstance(body, str):
            data = json.loads(body) if body else {}
        elif isinstance(body, dict):
            data = body
        else:
            data = {}
    except Exception:
        data = {}

    if not data:
        return {
            'statusCode': 400,
            'isBase64Encoded': False,
            'body': json.dumps({'error': 'Empty or invalid JSON body'}, ensure_ascii=False),
            'headers': {'Content-Type': 'application/json'}
        }

    # Convert to CSV bytes
    try:
        csv_bytes = _json_to_csv_bytes(data)
    except Exception as e:
        return {
            'statusCode': 500,
            'isBase64Encoded': False,
            'body': json.dumps({'error': 'Failed to convert to CSV', 'detail': str(e)}, ensure_ascii=False),
            'headers': {'Content-Type': 'application/json'}
        }

    # Prepare OBS key
    ts = datetime.utcnow().strftime('%Y%m%dT%H%M%SZ')
    unique = uuid.uuid4().hex
    key = f"reports/{ts}_{unique}.csv"

    # Upload to OBS
    try:
        obs_url = _upload_to_obs(csv_bytes, key)
    except Exception as e:
        return {
            'statusCode': 500,
            'isBase64Encoded': False,
            'body': json.dumps({'error': 'Failed to upload to OBS', 'detail': str(e)}, ensure_ascii=False),
            'headers': {'Content-Type': 'application/json'}
        }

    # Insert into GaussDB reports table
    # Try to extract user_id and total_carbon_footprint from input if present
    user_id = data.get('user_id') if isinstance(data.get('user_id'), int) else None
    total_carbon = data.get('total_carbon_footprint', '')

    db_result = _insert_report_row(user_id, str(total_carbon), obs_url)

    response_body = {
        'obs_url': obs_url,
        'object_key': key,
        'db_result': db_result,
    }

    return {
        'statusCode': 200,
        'isBase64Encoded': False,
        'body': json.dumps(response_body, ensure_ascii=False),
        'headers': {'Content-Type': 'application/json'}
    }
import uuid
from datetime import datetime, timedelta
from typing import Dict, Any, Optional

# Mock Database
users_db = []
password_resets = {}

def create_user(name: str, email: str, password: str, google_id: str = None):
    # In a real app we would hash the password
    for u in users_db:
        if u['email'] == email:
            if google_id and not u.get('google_id'):
                u['google_id'] = google_id
                return u
            raise ValueError("Email already registered")
    
    user = {
        "id": str(uuid.uuid4()),
        "name": name,
        "email": email,
        "password": password, # plain text purely for simulated test environments
        "google_id": google_id
    }
    users_db.append(user)
    return user

def authenticate_user(email: str, password: str):
    for u in users_db:
        if u['email'] == email and u['password'] == password:
            return u
    return None

def google_login(email: str, name: str, google_id: str):
    for u in users_db:
        if u['email'] == email:
            u['google_id'] = google_id # link account
            return u
    # Create new if doesn't exist
    return create_user(name, email, password=str(uuid.uuid4()), google_id=google_id)

def generate_reset_token(email: str) -> Optional[str]:
    for u in users_db:
        if u['email'] == email:
            token = str(uuid.uuid4())
            password_resets[token] = email
            return token
    return None

def reset_password(token: str, new_password: str) -> bool:
    email = password_resets.get(token)
    if not email:
        return False
    for u in users_db:
        if u['email'] == email:
            u['password'] = new_password
            del password_resets[token]
            return True
    return False

def generate_token(user_id: str):
    # Simple mock JWT
    expiration = datetime.utcnow() + timedelta(hours=24)
    return {
        "access_token": f"mock.jwt.token.{user_id}",
        "token_type": "bearer",
        "expires_in": 86400
    }

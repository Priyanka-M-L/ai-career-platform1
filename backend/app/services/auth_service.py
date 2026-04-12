import uuid
from datetime import datetime, timedelta

# Mock Database
users_db = []

def create_user(name: str, email: str, password: str):
    # In a real app we would hash the password
    if any(u['email'] == email for u in users_db):
        raise ValueError("Email already registered")
    
    user = {
        "id": str(uuid.uuid4()),
        "name": name,
        "email": email,
        "password": password # plain text purely for simulated test environments
    }
    users_db.append(user)
    return user

def authenticate_user(email: str, password: str):
    for u in users_db:
        if u['email'] == email and u['password'] == password:
            return u
    return None

def generate_token(user_id: str):
    # Simple mock JWT
    expiration = datetime.utcnow() + timedelta(hours=24)
    return {
        "access_token": f"mock.jwt.token.{user_id}",
        "token_type": "bearer",
        "expires_in": 86400
    }

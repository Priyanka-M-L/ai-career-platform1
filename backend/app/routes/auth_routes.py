from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import re
from app.services.auth_service import create_user, authenticate_user, generate_token, users_db

router = APIRouter(prefix="/auth", tags=["Authentication"])

def is_valid_email(email: str) -> bool:
    pattern = r'^[\w\.-]+@[\w\.-]+\.\w+$'
    return bool(re.match(pattern, email))

def find_user_by_email(email: str):
    for u in users_db:
        if u['email'] == email:
            return u
    return None

class SignupRequest(BaseModel):
    name: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str
    remember_me: Optional[bool] = False

@router.post("/signup")
async def register(req: SignupRequest):
    if not is_valid_email(req.email):
        raise HTTPException(status_code=400, detail="Invalid email format")
        
    existing_user = find_user_by_email(req.email)
    
    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already exists. Please login instead."
        )

    try:
        user = create_user(req.name, req.email, req.password)
        token_data = generate_token(user['id'])
        return {
            "success": True, 
            "message": "User registered successfully", 
            "token": token_data['access_token'],
            "user": {"id": user['id'], "name": user['name'], "email": user['email']}
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/login")
async def login(req: LoginRequest):
    user = authenticate_user(req.email, req.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    token_data = generate_token(user['id'])
    return {
        "success": True,
        "token": token_data['access_token'],
        "user": {"id": user['id'], "name": user['name'], "email": user['email']}
    }

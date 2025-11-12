# auth.py
import os
from datetime import datetime, timedelta
import bcrypt
import jwt

JWT_SECRET = os.environ.get("JWT_SECRET", "cambiar_por_una_muy_segura")
JWT_ALGO = "HS256"
JWT_EXP_HOURS = int(os.environ.get("JWT_EXP_HOURS", "24"))

def hash_password(plain: str) -> str:
    return bcrypt.hashpw(plain.encode(), bcrypt.gensalt()).decode()

def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode(), hashed.encode())

def create_token(payload: dict) -> str:
    exp = datetime.utcnow() + timedelta(hours=JWT_EXP_HOURS)
    payload_copy = payload.copy()
    payload_copy.update({"exp": exp})
    return jwt.encode(payload_copy, JWT_SECRET, algorithm=JWT_ALGO)

def decode_token(token: str) -> dict:
    return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGO])

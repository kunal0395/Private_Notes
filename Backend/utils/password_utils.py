import bcrypt
import random

def generate_password():
    words = ["kite", "sun", "moon", "tree", "river", "stone"]
    return f"{random.choice(words)}-{random.choice(words)}-{random.randint(100,999)}"

def hash_password(password: str) -> bytes:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt())

def verify_password(password: str, hashed: bytes) -> bool:
    return bcrypt.checkpw(password.encode(), hashed)

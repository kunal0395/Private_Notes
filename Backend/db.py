from pymongo import MongoClient
from config import MONGO_URI

client = MongoClient(MONGO_URI)

db = client["private_notes"]
notes_collection = db["notes"]

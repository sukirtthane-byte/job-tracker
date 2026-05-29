from motor.motor_asyncio import AsyncIOMotorClient
from os import environ

MONGO_URL = environ.get("MONGO_URL", "mongodb://localhost:27017")
DB_NAME = environ.get("DB_NAME", "job_tracker")

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

applications_collection = db["applications"]

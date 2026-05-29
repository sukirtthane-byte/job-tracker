from bson import ObjectId
from datetime import datetime, timezone
from database.mongo import applications_collection
from models.application_model import ApplicationCreate, ApplicationUpdate


def serialize(doc) -> dict:
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc


async def get_all_applications(status: str = None, search: str = None):
    query = {}
    if status:
        query["status"] = status
    if search:
        query["$or"] = [
            {"company": {"$regex": search, "$options": "i"}},
            {"role": {"$regex": search, "$options": "i"}},
        ]
    cursor = applications_collection.find(query).sort("created_at", -1)
    results = []
    async for doc in cursor:
        results.append(serialize(doc))
    return results


async def get_application_by_id(app_id: str):
    if not ObjectId.is_valid(app_id):
        return None
    doc = await applications_collection.find_one({"_id": ObjectId(app_id)})
    if doc:
        return serialize(doc)
    return None


async def create_application(data: ApplicationCreate):
    now = datetime.now(timezone.utc).isoformat()
    payload = data.model_dump()
    payload["created_at"] = now
    payload["updated_at"] = now
    result = await applications_collection.insert_one(payload)
    created = await applications_collection.find_one({"_id": result.inserted_id})
    return serialize(created)


async def update_application(app_id: str, data: ApplicationUpdate):
    if not ObjectId.is_valid(app_id):
        return None
    updates = {k: v for k, v in data.model_dump().items() if v is not None}
    if not updates:
        return await get_application_by_id(app_id)
    updates["updated_at"] = datetime.now(timezone.utc).isoformat()
    await applications_collection.update_one(
        {"_id": ObjectId(app_id)}, {"$set": updates}
    )
    return await get_application_by_id(app_id)


async def delete_application(app_id: str):
    if not ObjectId.is_valid(app_id):
        return False
    result = await applications_collection.delete_one({"_id": ObjectId(app_id)})
    return result.deleted_count == 1


async def get_stats():
    pipeline = [{"$group": {"_id": "$status", "count": {"$sum": 1}}}]
    cursor = applications_collection.aggregate(pipeline)
    stats = {"total": 0}
    async for doc in cursor:
        stats[doc["_id"]] = doc["count"]
        stats["total"] += doc["count"]
    return stats

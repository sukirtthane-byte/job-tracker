from fastapi import APIRouter, HTTPException, Query
from typing import Optional
from models.application_model import ApplicationCreate, ApplicationUpdate, ApplicationResponse
from controllers.application_controller import (
    get_all_applications,
    get_application_by_id,
    create_application,
    update_application,
    delete_application,
    get_stats,
)

router = APIRouter()


@router.get("/stats")
async def read_stats():
    return await get_stats()


@router.get("/", response_model=list[ApplicationResponse])
async def read_applications(
    status: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
):
    return await get_all_applications(status=status, search=search)


@router.get("/{app_id}", response_model=ApplicationResponse)
async def read_application(app_id: str):
    app = await get_application_by_id(app_id)
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    return app


@router.post("/", response_model=ApplicationResponse, status_code=201)
async def add_application(data: ApplicationCreate):
    return await create_application(data)


@router.put("/{app_id}", response_model=ApplicationResponse)
async def edit_application(app_id: str, data: ApplicationUpdate):
    app = await update_application(app_id, data)
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    return app


@router.delete("/{app_id}")
async def remove_application(app_id: str):
    success = await delete_application(app_id)
    if not success:
        raise HTTPException(status_code=404, detail="Application not found")
    return {"message": "Deleted successfully"}

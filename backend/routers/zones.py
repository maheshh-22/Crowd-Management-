from fastapi import APIRouter, HTTPException, Depends
from typing import List
from schemas.schemas import ZoneCreate, ZoneUpdate, ZoneResponse
from models.db_models import ZoneConfig
# Mocking DB session dependency for now, in real app use yield session
import uuid
from datetime import datetime

router = APIRouter(prefix="/zones", tags=["Zones"])

# In-memory fallback for mini-project if DB not ready
ZONES_DB = {}

@router.get("/", response_model=List[ZoneResponse])
async def list_zones():
    return list(ZONES_DB.values())

@router.post("/", response_model=ZoneResponse)
async def create_zone(zone: ZoneCreate):
    if zone.id in ZONES_DB:
        raise HTTPException(status_code=400, detail="Zone ID already exists")
    new_zone = ZoneResponse(**zone.model_dump(), created_at=datetime.utcnow())
    ZONES_DB[zone.id] = new_zone
    return new_zone

@router.put("/{zone_id}", response_model=ZoneResponse)
async def update_zone(zone_id: str, zone_update: ZoneUpdate):
    if zone_id not in ZONES_DB:
        raise HTTPException(status_code=404, detail="Zone not found")
    z = ZONES_DB[zone_id]
    z.threshold = zone_update.threshold
    return z

@router.delete("/{zone_id}")
async def delete_zone(zone_id: str):
    if zone_id not in ZONES_DB:
        raise HTTPException(status_code=404, detail="Zone not found")
    del ZONES_DB[zone_id]
    return {"status": "success"}

from pydantic import BaseModel
from typing import List, Dict, Optional
from datetime import datetime

class ZoneCreate(BaseModel):
    id: str
    name: str
    coordinates: List[float] # [x1, y1, x2, y2]
    threshold: float

class ZoneUpdate(BaseModel):
    threshold: float

class ZoneResponse(ZoneCreate):
    created_at: datetime
    class Config:
        from_attributes = True

class AlertResponse(BaseModel):
    id: int
    zone_id: str
    severity: str
    density: float
    timestamp: datetime
    class Config:
        from_attributes = True

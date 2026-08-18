from fastapi import APIRouter
from typing import List, Optional
from schemas.schemas import AlertResponse

router = APIRouter(prefix="/alerts", tags=["Alerts"])

# Mock DB
ALERTS_DB = []

@router.get("/", response_model=List[AlertResponse])
async def get_alerts(zone_id: Optional[str] = None, severity: Optional[str] = None, limit: int = 20):
    res = ALERTS_DB
    if zone_id:
        res = [a for a in res if a.zone_id == zone_id]
    if severity:
        res = [a for a in res if a.severity == severity]
        
    return sorted(res, key=lambda x: x.timestamp, reverse=True)[:limit]

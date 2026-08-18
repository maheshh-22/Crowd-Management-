from fastapi import APIRouter
from fastapi.responses import Response
import csv
from io import StringIO

router = APIRouter(prefix="/analytics", tags=["Analytics"])

@router.get("/density")
async def get_density_history(zone_id: str = None, range_mins: int = 60):
    # Mock data returning a timeseries for Recharts
    # Format expected by frontend: [{ time: "10:00", zone_1: 0.001, zone_2: 0.002 }]
    return [
        {"time": "10:00", "zone_1": 0.0012, "zone_2": 0.0008, "zone_3": 0.0015, "zone_4": 0.0005},
        {"time": "10:10", "zone_1": 0.0014, "zone_2": 0.0009, "zone_3": 0.0018, "zone_4": 0.0006},
        {"time": "10:20", "zone_1": 0.0011, "zone_2": 0.0010, "zone_3": 0.0014, "zone_4": 0.0004},
    ]

@router.get("/peak")
async def get_peak_times():
    return {"zone_1": "10:10", "zone_2": "12:00", "zone_3": "10:10", "zone_4": "14:30"}

@router.get("/export")
async def export_csv():
    output = StringIO()
    writer = csv.writer(output)
    writer.writerow(["timestamp", "zone_id", "density", "count"])
    writer.writerow(["2024-05-01T10:00:00Z", "zone_1", 0.0012, 12])
    return Response(content=output.getvalue(), media_type="text/csv", headers={"Content-Disposition": "attachment; filename=export.csv"})

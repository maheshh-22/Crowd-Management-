from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import asyncio
import os
import shutil

from routers import zones, alerts, analytics, feeds
from ws.stream_ws import router as ws_router, analytics_broadcaster
from inference import VideoInferencer

app = FastAPI(title="University Crowd Management System API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(zones.router)
app.include_router(alerts.router)
app.include_router(analytics.router)
app.include_router(feeds.router)
app.include_router(ws_router)

inferencers = {}

@app.on_event("startup")
async def startup_event():
    print("Starting up Backend Services...")
    asyncio.create_task(analytics_broadcaster())
    
    for i in range(1, 5):
        cam_id = f"cam{i}"
        sample_vid = os.path.join(os.path.dirname(__file__), "..", "pipeline", "streams", f"{cam_id}.mp4")
        if os.path.exists(sample_vid):
            inferencer = VideoInferencer(cam_id, sample_vid)
            inferencer.start()
            inferencers[cam_id] = inferencer

@app.post("/upload")
async def upload_video(file: UploadFile = File(...), camera_id: str = Form(...)):
    upload_dir = os.path.join(os.path.dirname(__file__), "..", "pipeline", "streams")
    os.makedirs(upload_dir, exist_ok=True)
    file_path = os.path.join(upload_dir, file.filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    if camera_id in inferencers:
        inferencers[camera_id].stop()
        
    inferencer = VideoInferencer(camera_id, file_path)
    inferencer.start()
    inferencers[camera_id] = inferencer
    
    return {"status": "success", "camera_id": camera_id, "file": file.filename}

frontend_dist = os.path.join(os.path.dirname(__file__), "..", "frontend", "dist")
if os.path.exists(frontend_dist):
    app.mount("/assets", StaticFiles(directory=os.path.join(frontend_dist, "assets")), name="assets")

@app.get("/{catchall:path}")
async def serve_react_app(catchall: str):
    if os.path.exists(os.path.join(frontend_dist, "index.html")):
        return FileResponse(os.path.join(frontend_dist, "index.html"))
    return {"status": "backend running, please run npm run build in frontend"}

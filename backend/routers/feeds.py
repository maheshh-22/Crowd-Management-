from fastapi import APIRouter, Response
from fastapi.responses import StreamingResponse
import asyncio
from stream_manager import stream_manager

router = APIRouter(prefix="/feeds", tags=["Feeds"])

async def video_stream(camera_id: str):
    while True:
        frame_bytes = stream_manager.get_frame(camera_id)
        if frame_bytes:
            yield (b'--frame\r\n'
                   b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')
        await asyncio.sleep(0.03)

@router.get("/{camera_id}")
async def get_camera_feed(camera_id: str):
    return StreamingResponse(video_stream(camera_id), media_type="multipart/x-mixed-replace; boundary=frame")

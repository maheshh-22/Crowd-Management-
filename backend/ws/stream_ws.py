from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import asyncio
from stream_manager import stream_manager

router = APIRouter()

class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections.copy():
            try:
                await connection.send_json(message)
            except WebSocketDisconnect:
                self.disconnect(connection)
            except Exception as e:
                self.disconnect(connection)

manager = ConnectionManager()

async def analytics_broadcaster():
    print("Native Analytics Broadcaster started.")
    last_sent_alerts = set()
    
    try:
        while True:
            await asyncio.sleep(0.5)
            analytics_data = stream_manager.get_all_analytics()
            
            for cam_id, data in analytics_data.items():
                payload = {
                    "type": "frame",
                    "data": {
                        "timestamp": data.get("timestamp"),
                        "camera_id": cam_id,
                        "zones": data.get("zones", {})
                    }
                }
                await manager.broadcast(payload)
                
                for z, z_data in data.get("zones", {}).items():
                    if z_data.get("severity") in ["MEDIUM", "HIGH"]:
                        alert_key = f"{cam_id}_{z}_{data.get('timestamp')}"
                        if alert_key not in last_sent_alerts:
                            alert = {
                                "type": "alert",
                                "data": {
                                    "camera_id": cam_id,
                                    "zone_id": z,
                                    "density": z_data.get("density"),
                                    "count": z_data.get("count"),
                                    "timestamp": data.get("timestamp"),
                                    "severity": z_data.get("severity")
                                }
                            }
                            await manager.broadcast(alert)
                            last_sent_alerts.add(alert_key)
                            
            if len(last_sent_alerts) > 1000:
                last_sent_alerts.clear()
                
    except Exception as e:
        print(f"Broadcaster error: {e}")

@router.websocket("/ws/live")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)

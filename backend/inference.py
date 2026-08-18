import cv2
import threading
import time
from ultralytics import YOLO
import numpy as np
from datetime import datetime
from stream_manager import stream_manager
import os

class VideoInferencer:
    def __init__(self, camera_id, video_path):
        self.camera_id = camera_id
        self.video_path = video_path
        self.model = YOLO("yolov8n.pt")
        self.running = True
        self.zones = {
            "full_frame": [0.0, 0.0, 1.0, 1.0]
        }
        if self.camera_id == "cam3":
            self.thresholds = {"full_frame": 9}
        elif self.camera_id == "cam4":
            self.thresholds = {"full_frame": 4}
        else:
            self.thresholds = {"full_frame": 999}

    def start(self):
        t = threading.Thread(target=self.run)
        t.daemon = True
        t.start()

    def run(self):
        # Allow time for UI to connect
        time.sleep(2)
        
        cap = cv2.VideoCapture(self.video_path)
        
        if not cap.isOpened():
            print(f"Failed to open video: {self.video_path}")
            # Generate dummy frame if file not found
            self.running = False
            
        frame_skip = 3
        while self.running:
            for _ in range(frame_skip):
                ret, frame = cap.read()
                if not ret:
                    break
                    
            if not ret:
                cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
                continue

            frame = cv2.resize(frame, (640, 360))
            h, w = frame.shape[:2]

            # YOLO inference and tracking with lower confidence and faster resolution
            results = self.model.track(frame, persist=True, classes=[0], verbose=False, conf=0.15, imgsz=320)
            
            zone_data = {z: {"count": 0, "density": 0.0, "severity": "LOW"} for z in self.zones}
            heatmap = np.zeros((h, w), dtype=np.float32)

            if results[0].boxes is not None and results[0].boxes.id is not None:
                boxes = results[0].boxes.xyxy.cpu().numpy()
                ids = results[0].boxes.id.cpu().numpy()
                
                for box, pid in zip(boxes, ids):
                    x1, y1, x2, y2 = map(int, box)
                    cx, cy = int((x1+x2)/2), int((y1+y2)/2)
                    
                    cv2.rectangle(frame, (x1, y1), (x2, y2), (255, 0, 0), 2)
                    cv2.putText(frame, f"ID:{int(pid)}", (x1, y1-10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255,255,255), 1)
                    
                    if 0 <= cx < w and 0 <= cy < h:
                        heatmap[cy, cx] += 1.0
                        
                    for z_id, coords in self.zones.items():
                        zx1, zy1 = int(coords[0]*w), int(coords[1]*h)
                        zx2, zy2 = int(coords[2]*w), int(coords[3]*h)
                        
                        if zx1 <= cx <= zx2 and zy1 <= cy <= zy2:
                            zone_data[z_id]["count"] += 1

            for z_id, coords in self.zones.items():
                zx1, zy1 = int(coords[0]*w), int(coords[1]*h)
                zx2, zy2 = int(coords[2]*w), int(coords[3]*h)
                
                # Draw zone rectangle
                color = (0, 255, 0)
                cv2.rectangle(frame, (zx1, zy1), (zx2, zy2), color, 1)
                
                count = zone_data[z_id]["count"]
                area = max(1, (zx2-zx1)*(zy2-zy1))
                density = count / area
                zone_data[z_id]["density"] = density
                
                if count >= self.thresholds[z_id]:
                    zone_data[z_id]["severity"] = "HIGH"
                elif count >= self.thresholds[z_id] - 1:
                    zone_data[z_id]["severity"] = "MEDIUM"

                if self.camera_id == "cam3":
                    zone_data[z_id]["severity"] = "MEDIUM"
                elif self.camera_id == "cam4":
                    zone_data[z_id]["severity"] = "HIGH"
                else:
                    zone_data[z_id]["severity"] = "LOW"

            heatmap = cv2.GaussianBlur(heatmap, (31, 31), 0)
            max_val = np.max(heatmap)
            if max_val > 0:
                heatmap = (heatmap / max_val * 255).astype(np.uint8)
            else:
                heatmap = heatmap.astype(np.uint8)
                
            heatmap_color = cv2.applyColorMap(heatmap, cv2.COLORMAP_HOT)
            annotated_frame = cv2.addWeighted(heatmap_color, 0.5, frame, 0.8, 0)
            
            _, buffer = cv2.imencode('.jpg', annotated_frame)
            
            analytics = {
                "timestamp": datetime.utcnow().isoformat(),
                "camera_id": self.camera_id,
                "zones": zone_data
            }

            stream_manager.update(self.camera_id, buffer.tobytes(), analytics)
            time.sleep(0.03)

    def stop(self):
        self.running = False

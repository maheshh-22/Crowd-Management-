import time
import json
from datetime import datetime
import redis
import random
import os

# Connect to Redis
redis_host = os.getenv("REDIS_HOST", "localhost")
r = redis.Redis(host=redis_host, port=6379, db=0)

print(f"Connected to Redis at {redis_host}:6379")
print("Starting Mock AI Pipeline (Simulating DeepStream Inference)...")

zones = ["zone_1", "zone_2", "zone_3", "zone_4"]
thresholds = {
    "zone_1": 0.0015,
    "zone_2": 0.0015,
    "zone_3": 0.0015,
    "zone_4": 0.0015
}

# 1x1 transparent red pixel for mock heatmap overlay
mock_heatmap = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="

while True:
    for cam_idx in range(1, 5):
        cam_id = f"cam{cam_idx}"
        
        # Simulate realistic random walking crowd data
        zone_data = {}
        for z in zones:
            base_count = random.randint(5, 25)
            # Occasional spike to trigger alerts
            if random.random() > 0.95:
                base_count += 50
                
            density = base_count * 0.0001
            zone_data[z] = {
                "count": base_count,
                "density": density,
                "persons": [random.randint(1000, 9999) for _ in range(base_count)]
            }
            
            # Check threshold and emit alert if needed
            if density > thresholds[z]:
                severity = "LOW"
                if density >= thresholds[z] * 2.0:
                    severity = "HIGH"
                elif density >= thresholds[z] * 1.5:
                    severity = "MEDIUM"
                
                alert = {
                    "zone_id": z,
                    "density": density,
                    "timestamp": datetime.utcnow().isoformat(),
                    "severity": severity
                }
                r.publish("crowd_alerts", json.dumps(alert))
                print(f"Triggered Alert: {severity} in {z}")

        # Publish frame data
        payload = {
            "timestamp": datetime.utcnow().isoformat(),
            "camera_id": cam_id,
            "zones": zone_data,
            "heatmap_b64": mock_heatmap
        }
        
        r.publish("crowd_frames", json.dumps(payload))
        
    # ~30 fps simulation
    time.sleep(0.05)

class StreamManager:
    def __init__(self):
        self.frames = {}
        self.analytics = {}
        
    def update(self, camera_id, frame_bytes, analytics):
        self.frames[camera_id] = frame_bytes
        self.analytics[camera_id] = analytics

    def get_frame(self, camera_id):
        return self.frames.get(camera_id, None)

    def get_analytics(self, camera_id):
        return self.analytics.get(camera_id, None)

    def get_all_analytics(self):
        return self.analytics

stream_manager = StreamManager()

import React from 'react';

export default function CameraFeed({ cameraId, zoneName, heatmapB64 }) {
  const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:8000' : '');
  const feedUrl = `${API_URL}/feeds/${cameraId}`;

  return (
    <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-dark-700 group">
      {/* Fallback pattern if feed isn't loading */}
      <div className="absolute inset-0 flex items-center justify-center text-dark-700">
        <span className="text-sm font-mono">NO SIGNAL</span>
      </div>
      
      {/* MJPEG Feed */}
      <img 
        src={feedUrl} 
        className="absolute inset-0 w-full h-full object-cover z-10" 
        alt={`Feed ${cameraId}`}
        onError={(e) => { e.target.style.display = 'none'; }}
      />
      
      {/* Heatmap Overlay */}
      {heatmapB64 && (
        <img 
          src={heatmapB64} 
          className="absolute inset-0 w-full h-full object-cover z-20 opacity-50 mix-blend-screen pointer-events-none" 
          alt="Heatmap" 
        />
      )}

      {/* Label Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 z-30">
        <div className="flex justify-between items-center text-white">
          <span className="font-semibold">{zoneName}</span>
          <span className="text-xs px-2 py-1 bg-dark-800 rounded-md border border-dark-700 font-mono text-primary">
            {cameraId.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
}

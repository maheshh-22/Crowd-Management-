import { useState, useEffect } from 'react';
import CameraFeed from '../components/CameraFeed';
import ZoneCard from '../components/ZoneCard';
import { AlertTriangle } from 'lucide-react';

// In production, use VITE_API_URL
const SOCKET_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:8000' : '');

export default function Dashboard() {
  const [cameraZones, setCameraZones] = useState({});
  const [heatmapBase64, setHeatmapBase64] = useState("");
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let wsUrl;
    if (SOCKET_URL) {
      wsUrl = SOCKET_URL.replace('http', 'ws') + '/ws/live';
    } else {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      wsUrl = `${protocol}//${window.location.host}/ws/live`;
    }
    const ws = new WebSocket(wsUrl);
    
    ws.onopen = () => setIsConnected(true);
    ws.onclose = () => setIsConnected(false);
    
    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.type === 'frame') {
        setCameraZones(prev => ({
          ...prev,
          [message.data.camera_id]: message.data.zones || {}
        }));
        if (message.data.heatmap_b64) {
          setHeatmapBase64(message.data.heatmap_b64);
        }
      }
    };

    return () => ws.close();
  }, []);

  const overallCount = Object.values(cameraZones).reduce((acc, cam) => {
    return acc + Object.values(cam).reduce((sum, z) => sum + z.count, 0);
  }, 0);

  const hasAnyCritical = Object.values(cameraZones).some(cam =>
    Object.values(cam).some(z => z.severity === 'HIGH')
  );

  return (
    <div className="p-6 h-full flex flex-col relative">
      {/* Floating Toast Alerts Container */}
      <div className="absolute top-6 right-6 z-50 flex flex-col pointer-events-none">
        {['cam1', 'cam2', 'cam3', 'cam4'].map(cam => {
          const zone = cameraZones[cam] ? Object.values(cameraZones[cam])[0] : null;
          const severity = zone?.severity || 'LOW';
          const count = zone?.count || 0;
          
          const isActive = severity === 'HIGH' || severity === 'MEDIUM';
          const isHigh = severity === 'HIGH';
          
          return (
            <div 
              key={cam} 
              className={`transform transition-all duration-1000 ease-in-out pointer-events-auto overflow-hidden
                ${isActive ? 'translate-x-0 opacity-100 mb-3' : 'translate-x-12 opacity-0 max-h-0 mb-0'}
                ${isHigh ? 'max-h-48' : 'max-h-32'}`}
            >
              <div className={`border-l-4 rounded-xl shadow-2xl flex items-start bg-dark-800
                ${isHigh 
                  ? 'border-danger p-5 space-x-5 w-96 ring-1 ring-danger/30 shadow-[0_0_30px_rgba(239,68,68,0.15)]' 
                  : 'border-warning p-4 space-x-4 w-80'}`}
              >
                <AlertTriangle className={`mt-0.5 shrink-0 ${isHigh ? 'text-danger w-8 h-8' : 'text-warning w-6 h-6'}`} />
                <div>
                  <h3 className={`font-bold ${isHigh ? 'text-danger text-lg' : 'text-warning text-sm'}`}>
                    {isHigh ? '🚨 CRITICAL DENSITY' : 'Approaching Limit'}
                  </h3>
                  <p className={`text-gray-300 ${isHigh ? 'text-base mt-1' : 'text-sm'}`}>
                    {cam.toUpperCase()} {isHigh ? 'exceeds threshold' : 'is filling up'} — <span className="font-mono text-white font-bold">{count}</span> people detected.
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">University Campus Live</h1>
          <p className="text-sm text-gray-400">{new Date().toLocaleString()}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className={`w-3 h-3 rounded-full ${isConnected ? 'bg-success' : 'bg-danger'}`}></span>
            <span className="text-sm text-gray-300">{isConnected ? 'Live' : 'Disconnected'}</span>
          </div>
          <div className={`px-4 py-2 rounded-full font-bold ${hasAnyCritical ? 'bg-danger/20 text-danger border border-danger' : 'bg-dark-800'}`}>
            Total Count: {overallCount}
          </div>
        </div>
      </header>

      <div className="flex-1 flex gap-6 min-h-0">
        <div className="flex-1 flex flex-col gap-6 overflow-auto pr-2">
          {/* Cameras Grid */}
          <div className="grid grid-cols-2 gap-4">
            {['cam1', 'cam2', 'cam3', 'cam4'].map((cam, i) => (
              <CameraFeed key={cam} cameraId={cam} zoneName={`Zone ${i+1}`} heatmapB64={heatmapBase64} />
            ))}
          </div>

          {/* Zones Grid (Aggregated per Camera) */}
          <div className="grid grid-cols-4 gap-4">
            {['cam1', 'cam2', 'cam3', 'cam4'].map((cam) => {
              const camTotal = Object.values(cameraZones[cam] || {}).reduce((sum, z) => sum + z.count, 0);
              const camMaxDensity = Math.max(0, ...Object.values(cameraZones[cam] || {}).map(z => z.density));
              return (
                <ZoneCard 
                  key={cam} 
                  zoneId={cam} 
                  zoneName={cam.toUpperCase()} 
                  count={camTotal}
                  density={camMaxDensity}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

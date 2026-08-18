import React, { useRef, useEffect } from 'react';
import { AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

export default function AlertFeed({ alerts, onClear }) {
  const feedRef = useRef(null);

  // Auto-scroll to latest (which are at the top, or bottom depending on sorting)
  // Our alerts are prepended, so latest is at the top. We just leave scroll at top.

  return (
    <div className="flex flex-col h-full bg-dark-800">
      <div className="flex justify-between items-center px-4 py-2 bg-dark-900/50 text-sm">
        <span className="text-gray-400">{alerts.length} alerts</span>
        {alerts.length > 0 && (
          <button onClick={onClear} className="text-gray-400 hover:text-white transition-colors">
            Clear
          </button>
        )}
      </div>
      
      <div 
        ref={feedRef}
        className="flex-1 overflow-y-auto p-4 space-y-3"
      >
        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-dark-700">
            <Info className="w-8 h-8 mb-2" />
            <p>No active alerts</p>
          </div>
        ) : (
          alerts.map((alert, i) => {
            const isHigh = alert.severity === 'HIGH';
            const isMed = alert.severity === 'MEDIUM';
            const colorClass = isHigh ? 'border-danger' : isMed ? 'border-warning' : 'border-success';
            const bgClass = isHigh ? 'bg-danger/10' : isMed ? 'bg-warning/10' : 'bg-success/10';
            const Icon = isHigh ? AlertCircle : isMed ? AlertTriangle : Info;
            const iconColor = isHigh ? 'text-danger' : isMed ? 'text-warning' : 'text-success';

            const timeAgo = Math.round((new Date() - new Date(alert.timestamp)) / 1000);
            const timeStr = timeAgo < 60 ? `${timeAgo}s ago` : `${Math.round(timeAgo/60)}m ago`;

            return (
              <div 
                key={i} 
                className={`relative pl-4 py-3 pr-3 rounded-r-lg border-l-4 ${colorClass} ${bgClass} flex items-start space-x-3`}
              >
                <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <p className={`font-semibold text-sm ${iconColor}`}>
                      {alert.camera_id ? alert.camera_id.toUpperCase() : alert.zone_id.replace('_', ' ').toUpperCase()}
                    </p>
                    <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                      {timeStr}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 mt-1">
                    Headcount threshold exceeded: <span className="font-mono text-xs bg-dark-900 px-1 py-0.5 rounded">{alert.count} people</span>
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

import React from 'react';

export default function ZoneCard({ zoneId, zoneName, count, density }) {
  const threshold = 0.0015; // default threshold
  
  let statusColor = 'bg-success';
  let textColor = 'text-success';
  let statusText = 'Normal';
  
  if (density > threshold * 2) {
    statusColor = 'bg-danger';
    textColor = 'text-danger';
    statusText = 'Critical';
  } else if (density > threshold * 1.5) {
    statusColor = 'bg-warning';
    textColor = 'text-warning';
    statusText = 'Warning';
  }

  const isPulse = density > threshold * 2;
  const fillPercentage = Math.min((density / (threshold * 3)) * 100, 100);

  return (
    <div className={`bg-dark-800 rounded-xl p-4 border ${isPulse ? 'border-danger/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'border-dark-700'} transition-all duration-300 relative overflow-hidden`}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-gray-400 font-medium">{zoneName}</h3>
        <span className={`text-xs px-2 py-0.5 rounded-full bg-dark-900 border border-dark-700 ${textColor}`}>
          {statusText}
        </span>
      </div>
      
      <div className="flex items-end space-x-2 my-4">
        <span className="text-4xl font-bold tracking-tight">{count}</span>
        <span className="text-sm text-gray-500 mb-1">persons</span>
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Density</span>
          <span className="font-mono">{density.toFixed(4)}</span>
        </div>
        <div className="h-2 w-full bg-dark-900 rounded-full overflow-hidden">
          <div 
            className={`h-full ${statusColor} transition-all duration-500`}
            style={{ width: `${fillPercentage}%` }}
          />
        </div>
      </div>
      
      {/* Background Pulse Effect for Critical Status */}
      {isPulse && (
        <div className="absolute inset-0 bg-danger/5 animate-pulse pointer-events-none" />
      )}
    </div>
  );
}

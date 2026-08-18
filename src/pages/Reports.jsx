import React, { useState } from 'react';
import AnalyticsChart from '../components/AnalyticsChart';
import { Calendar, Download, RefreshCw } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:8000' : '');

export default function Reports() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/analytics/density`);
      const json = await res.json();
      setData(json);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const handleExport = () => {
    window.open(`${API_URL}/analytics/export`, '_blank');
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Analytics Reports</h1>
        <p className="text-sm text-gray-400">Historical density data and trends</p>
      </header>

      <div className="bg-dark-800 rounded-xl border border-dark-700 p-6 flex-1 flex flex-col min-h-0">
        {/* Controls */}
        <div className="flex flex-wrap gap-4 mb-6 items-end">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Date Range</label>
            <div className="flex items-center space-x-2 bg-dark-900 border border-dark-700 rounded-lg p-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <input type="date" className="bg-transparent text-sm outline-none text-white" defaultValue="2024-05-01" />
              <span className="text-gray-500">-</span>
              <input type="date" className="bg-transparent text-sm outline-none text-white" defaultValue={new Date().toISOString().split('T')[0]} />
            </div>
          </div>

          <div className="flex gap-2 ml-auto">
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="flex items-center space-x-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Generate Report</span>
            </button>
            <button 
              onClick={handleExport}
              className="flex items-center space-x-2 bg-dark-700 hover:bg-dark-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Chart */}
        <div className="flex-1 min-h-[300px] border border-dark-700 rounded-xl bg-dark-900/50 p-4">
          {data.length > 0 ? (
            <AnalyticsChart data={data} />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              Click Generate Report to load data
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

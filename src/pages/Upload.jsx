import React, { useState } from 'react';
import { UploadCloud, CheckCircle, Video } from 'lucide-react';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [cameraId, setCameraId] = useState('cam1');
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setSuccess(false);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('camera_id', cameraId);

    try {
      const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:8000' : '');
      const res = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        setSuccess(true);
        setFile(null);
      }
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Upload Demonstration Video</h2>
        <p className="text-gray-400">Upload a custom `.mp4` file and stream real-time YOLOv8 inference.</p>
      </div>

      <div className="bg-[#1a1d27] p-8 rounded-xl border border-gray-800 shadow-xl">
        <form onSubmit={handleUpload} className="space-y-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Target Camera ID</label>
            <select 
              value={cameraId}
              onChange={(e) => setCameraId(e.target.value)}
              className="w-full bg-[#0f1117] border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            >
              <option value="cam1">Camera 1 (Main Entrance)</option>
              <option value="cam2">Camera 2 (Cafeteria)</option>
              <option value="cam3">Camera 3 (Library)</option>
              <option value="cam4">Camera 4 (Auditorium)</option>
            </select>
            <p className="text-xs text-gray-500 mt-2">The selected camera on the dashboard will switch to your uploaded video stream.</p>
          </div>

          <div className="border-2 border-dashed border-gray-700 rounded-xl p-10 flex flex-col items-center justify-center text-center hover:border-blue-500/50 hover:bg-blue-500/5 transition-all">
            <UploadCloud className="w-16 h-16 text-gray-400 mb-4" />
            <input 
              type="file" 
              accept="video/mp4" 
              onChange={(e) => setFile(e.target.files[0])}
              className="hidden" 
              id="file-upload" 
            />
            <label 
              htmlFor="file-upload" 
              className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
            >
              Select MP4 Video
            </label>
            <p className="mt-3 text-sm text-gray-400">
              {file ? file.name : "or drag and drop a file here"}
            </p>
          </div>

          <button 
            type="submit" 
            disabled={!file || uploading}
            className={`w-full py-4 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all ${
              !file || uploading 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]'
            }`}
          >
            {uploading ? (
              <span className="animate-pulse">Processing Video...</span>
            ) : success ? (
              <>
                <CheckCircle size={20} />
                <span>Upload Successful - Check Dashboard</span>
              </>
            ) : (
              <>
                <Video size={20} />
                <span>Start Real-Time Inference</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

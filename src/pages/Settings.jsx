import React, { useState } from 'react';
import { Save, Bell, Shield, Camera, Sliders } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('notifications');

  return (
    <div className="p-6 max-w-5xl mx-auto h-full overflow-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">System Configuration</h1>
        <p className="text-gray-400 mt-2">Manage your CrowdAI installation</p>
      </header>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Navigation */}
        <div className="w-64 shrink-0">
          <nav className="flex flex-col space-y-1">
            <button onClick={() => setActiveTab('notifications')} className={`flex items-center px-4 py-3 rounded-lg ${activeTab === 'notifications' ? 'bg-primary/10 text-primary font-medium' : 'text-gray-400 hover:bg-dark-800'}`}>
              <Bell className="w-5 h-5 mr-3" /> Alerts & SMS
            </button>
            <button onClick={() => setActiveTab('cameras')} className={`flex items-center px-4 py-3 rounded-lg ${activeTab === 'cameras' ? 'bg-primary/10 text-primary font-medium' : 'text-gray-400 hover:bg-dark-800'}`}>
              <Camera className="w-5 h-5 mr-3" /> Camera Setup
            </button>
            <button onClick={() => setActiveTab('ai')} className={`flex items-center px-4 py-3 rounded-lg ${activeTab === 'ai' ? 'bg-primary/10 text-primary font-medium' : 'text-gray-400 hover:bg-dark-800'}`}>
              <Sliders className="w-5 h-5 mr-3" /> AI Engine
            </button>
            <button onClick={() => setActiveTab('security')} className={`flex items-center px-4 py-3 rounded-lg ${activeTab === 'security' ? 'bg-primary/10 text-primary font-medium' : 'text-gray-400 hover:bg-dark-800'}`}>
              <Shield className="w-5 h-5 mr-3" /> Access & API
            </button>
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1 bg-dark-800 rounded-2xl border border-dark-700 p-8 shadow-xl">
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-b border-dark-700 pb-4">Notification Preferences</h2>
              
              <div className="flex items-center justify-between p-4 bg-dark-900/50 rounded-xl border border-dark-700/50">
                <div>
                  <h3 className="font-semibold">SMS Alerts</h3>
                  <p className="text-sm text-gray-400">Receive text messages for HIGH severity alerts.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-dark-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-dark-900/50 rounded-xl border border-dark-700/50">
                <div>
                  <h3 className="font-semibold">Email Digest</h3>
                  <p className="text-sm text-gray-400">Daily summary of crowd density events.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-dark-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="pt-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Emergency Contact Phone</label>
                <input type="text" defaultValue="+1 (555) 123-4567" className="w-full max-w-md bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary" />
              </div>

              <button className="mt-6 flex items-center px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors">
                <Save className="w-4 h-4 mr-2" /> Save Changes
              </button>
            </div>
          )}

          {activeTab === 'cameras' && (
             <div className="space-y-6">
               <h2 className="text-xl font-bold border-b border-dark-700 pb-4">Camera Configuration</h2>
               <p className="text-gray-400">Manage RTSP streams and zones. (Functionality mocked)</p>
               {['CAM1 - Main Gate', 'CAM2 - Cafeteria', 'CAM3 - Outdoor Path', 'CAM4 - Hallway'].map(cam => (
                 <div key={cam} className="flex items-center justify-between p-4 bg-dark-900/50 rounded-xl border border-dark-700/50">
                   <div className="flex items-center space-x-3">
                     <Camera className="text-gray-400" />
                     <h3 className="font-semibold">{cam}</h3>
                   </div>
                   <span className="text-xs font-mono bg-success/20 text-success px-2 py-1 rounded">ONLINE</span>
                 </div>
               ))}
             </div>
          )}

          {activeTab === 'ai' && (
             <div className="space-y-6">
               <h2 className="text-xl font-bold border-b border-dark-700 pb-4">AI Engine Settings</h2>
               <div>
                  <label className="block font-medium mb-2">YOLOv8 Confidence Threshold: <span className="text-primary">15%</span></label>
                  <input type="range" min="1" max="100" defaultValue="15" className="w-full max-w-md h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer" />
                  <p className="text-sm text-gray-400 mt-2">Lower confidence detects smaller people but may increase false positives.</p>
               </div>
             </div>
          )}

          {activeTab === 'security' && (
             <div className="space-y-6">
               <h2 className="text-xl font-bold border-b border-dark-700 pb-4">API & Integrations</h2>
               <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">REST API Key</label>
                  <div className="flex gap-4">
                    <input type="password" defaultValue="sk-crowd-ai-1234567890abcdef" readOnly className="flex-1 max-w-md bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-white outline-none" />
                    <button className="px-4 py-2 border border-dark-600 rounded-lg hover:bg-dark-700 transition-colors">Regenerate</button>
                  </div>
               </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}

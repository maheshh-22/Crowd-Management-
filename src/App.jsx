import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Upload from './pages/Upload';
import { Menu } from 'lucide-react';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="flex h-screen bg-[#0f1117] text-white overflow-hidden relative">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Navbar */}
          <header className="h-16 flex items-center px-6 bg-[#1a1d27] border-b border-dark-700 shrink-0 z-10 shadow-md">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-2 -ml-2 mr-4 hover:bg-dark-800 text-gray-400 hover:text-white rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center">
              <div className="w-6 h-6 rounded bg-primary mr-2 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
              <h1 className="text-lg font-bold tracking-wider text-gray-100">CROWD<span className="text-primary">AI</span></h1>
            </div>
          </header>
          
          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/upload" element={<Upload />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;

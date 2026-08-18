import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Settings as SettingsIcon, Video, X } from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const links = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/reports', icon: <FileText size={20} />, label: 'Reports' },
    { to: '/upload', icon: <Video size={20} />, label: 'Upload Video' },
    { to: '/settings', icon: <SettingsIcon size={20} />, label: 'Settings' },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar Drawer */}
      <aside className={`fixed top-0 left-0 bottom-0 w-72 bg-[#1a1d27] border-r border-dark-700 flex flex-col z-50 shadow-2xl transform transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-dark-700">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded bg-primary mr-3 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
            <h1 className="text-xl font-bold tracking-wider text-gray-100">CROWD<span className="text-primary">AI</span></h1>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-gray-400 hover:bg-dark-800 hover:text-gray-200'
                }`
              }
            >
              <span className="mr-3">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

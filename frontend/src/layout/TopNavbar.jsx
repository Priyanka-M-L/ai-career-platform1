import React, { useState } from 'react';
import { Bell, Search, User, LogOut, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import NotificationPanel from '../components/NotificationPanel';

export default function TopNavbar() {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  // Handle mock user logic securely
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className="h-20 px-8 flex items-center justify-between bg-surface/50 backdrop-blur-md sticky top-0 z-[100] border-b border-outline-variant/15">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex justify-center items-center pointer-events-none">
            <Search className="h-4 w-4 text-outline-variant group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            className="w-full bg-surface-container-low text-on-surface text-sm rounded-2rem pl-10 pr-4 py-2.5 border border-outline-variant/15 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 transition-all font-inter placeholder-outline-variant"
            placeholder="Search roles, interview questions, candidates..."
          />
        </div>
      </div>

      <div className="flex items-center gap-6 relative">
        <div className="relative">
          <button 
            onClick={() => setShowNotif(!showNotif)} 
            className="relative text-on-surface-variant hover:text-on-surface transition-colors p-2 rounded-full hover:bg-surface-container-high"
          >
            <Bell className="w-5 h-5 stroke-[1.5px]" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-tertiary rounded-full shadow-[0_0_8px_rgba(255,134,195,0.6)] animate-pulse"></span>
          </button>
          <NotificationPanel isOpen={showNotif} onClose={() => setShowNotif(false)} />
        </div>
        
        <div className="relative">
          <div 
            onClick={() => setShowProfile(!showProfile)} 
            className="flex items-center gap-3 pl-6 border-l border-outline-variant/30 cursor-pointer group"
          >
            <div className="text-right">
              <p className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors font-inter">{user.name || "Alex Rivera"}</p>
              <p className="text-xs text-on-surface-variant">User Tier</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/30 flex items-center justify-center overflow-hidden">
              <User className="w-5 h-5 text-on-surface-variant stroke-[1.5px]" />
            </div>
          </div>

          {showProfile && (
              <div className="absolute right-0 mt-3 w-56 glass-card !p-2 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 border border-outline-variant/20">
                <div className="px-4 py-3 border-b border-outline-variant/10 mb-2">
                  <p className="text-sm font-bold text-on-surface">{user.name || "Alex Rivera"}</p>
                  <p className="text-xs text-on-surface-variant truncate">{user.email || "alex@example.com"}</p>
                </div>
                <button 
                  onClick={() => { setShowProfile(false); navigate('/profile'); }} 
                  className="w-full text-left px-4 py-2 text-sm text-on-surface hover:bg-surface-container-high transition-colors rounded-lg flex items-center gap-2 font-medium mb-1"
                >
                  <User className="w-4 h-4" /> My Profile
                </button>
                <button 
                  onClick={() => { setShowProfile(false); navigate('/settings'); }} 
                  className="w-full text-left px-4 py-2 text-sm text-on-surface hover:bg-surface-container-high transition-colors rounded-lg flex items-center gap-2 font-medium mb-2"
                >
                  <Settings className="w-4 h-4" /> Account Settings
                </button>
                <div className="border-t border-outline-variant/10 pt-2">
                  <button 
                    onClick={handleLogout} 
                    className="w-full text-left px-4 py-2 text-sm text-error hover:bg-error/10 transition-colors rounded-lg flex items-center gap-2 font-medium"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
          )}
        </div>
      </div>
    </header>
  );
}

import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, MessageSquare, Briefcase, FileText, Settings, LogOut, ChevronRight } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Mock Interview', path: '/interview', icon: MessageSquare },
    { name: 'Role Match', path: '/role-suggestions', icon: Briefcase },
    { name: 'Resume Analyzer', path: '/resume', icon: FileText },
    { name: 'Profile', path: '/profile', icon: Users },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-surface-container-low/80 backdrop-blur-xl border-r border-outline-variant/15 flex flex-col pt-8 pb-6 shadow-2xl z-40 transition-all duration-300">
      <div className="px-8 pb-8">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-1">
          Lumina
        </h1>
        <p className="text-xs text-on-surface-variant font-inter uppercase tracking-wider">Intelligence</p>
      </div>

      <nav className="flex-1 px-4 space-y-2 font-inter">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? 'bg-surface-container-high text-primary-fixed border-l-4 border-primary'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`
            }
          >
            <div className="flex items-center gap-3">
              <item.icon className="w-5 h-5 stroke-[1.5px]" />
              <span className="font-medium">{item.name}</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </NavLink>
        ))}
      </nav>

      <div className="px-8 mt-auto">
        <div className="glass-card !p-4 !rounded-xl mb-6">
          <p className="text-xs text-on-surface-variant mb-2">Credits Remaining</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-primary m-0">2,450</h3>
            <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_var(--secondary)]"></span>
          </div>
        </div>
        
        <button className="flex items-center gap-3 text-on-surface-variant hover:text-error transition-colors font-medium px-4 py-2 w-full">
          <LogOut className="w-5 h-5 stroke-[1.5px]" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

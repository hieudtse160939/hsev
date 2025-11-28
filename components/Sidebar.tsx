
import React from 'react';
import { MessageSquare, BookOpen, CheckCircle, LayoutDashboard, Menu, X, LogOut, User as UserIcon, Mic } from 'lucide-react';
import { AppView, User } from '../types';

interface SidebarProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (isOpen: boolean) => void;
  user: User | null;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  onChangeView, 
  isMobileOpen, 
  setIsMobileOpen,
  user,
  onLogout
}) => {
  
  const navItems = [
    { view: AppView.DASHBOARD, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { view: AppView.CHAT, label: 'AI Tutor Chat', icon: <MessageSquare size={20} /> },
    { view: AppView.VOCABULARY, label: 'Vocabulary Builder', icon: <BookOpen size={20} /> },
    { view: AppView.GRAMMAR, label: 'Grammar Checker', icon: <CheckCircle size={20} /> },
    { view: AppView.PRONUNCIATION, label: 'Pronunciation Check', icon: <Mic size={20} /> },
  ];

  const handleNavClick = (view: AppView) => {
    onChangeView(view);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 z-30 h-full w-64 bg-white border-r border-slate-200 shadow-lg transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 flex flex-col
      `}>
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            {/* Logo Image Placeholder - Ensure hoasen.png is in the root directory */}
            <img 
              src="hoasen.png" 
              alt="Hoa Sen Logo" 
              className="w-10 h-10 object-contain"
              onError={(e) => {
                // Fallback if image is missing
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            {/* Fallback element in case image is not found yet */}
            <div className="hidden w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
               <span className="text-white font-bold text-lg">H</span>
            </div>

            <h1 className="text-xl font-bold text-slate-800">Hoa Sen EngApp</h1>
          </div>
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="md:hidden text-slate-500 hover:text-slate-700"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => handleNavClick(item.view)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                ${currentView === item.view 
                  ? 'bg-indigo-50 text-indigo-700 font-medium shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
              `}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* User Profile Section */}
        <div className="p-4 border-t border-slate-100 bg-slate-50">
          {user && (
            <div className="flex items-center gap-3 mb-4 px-2">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                <UserIcon size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800 truncate">{user.name}</p>
                <p className="text-xs text-slate-500 truncate">@{user.username}</p>
              </div>
            </div>
          )}
          
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors text-sm font-medium shadow-sm"
          >
            <LogOut size={16} />
            Log Out
          </button>

          {/* Author Credit */}
          <div className="mt-4 pt-2 text-center">
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
              Tác giả: Hoa Sen K12 School - Duhi
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

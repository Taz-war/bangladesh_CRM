import React from 'react';
import { NavigationItem } from '../types';
import { LayoutDashboard, Users, KanbanSquare, CalendarDays, GitBranch, Bot, Settings, LogOut, Star, Inbox, Megaphone } from 'lucide-react';

interface SidebarProps {
  activeTab: NavigationItem;
  onNavigate: (tab: NavigationItem) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onNavigate }) => {
  const navItems: { id: NavigationItem; label: string; icon: any }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'conversations', label: 'Inbox', icon: Inbox },
    { id: 'crm', label: 'Contacts', icon: Users },
    { id: 'pipelines', label: 'Pipelines', icon: KanbanSquare },
    { id: 'calendar', label: 'Calendar', icon: CalendarDays },
    { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'workflows', label: 'Workflows', icon: GitBranch },
    { id: 'ai-center', label: 'AI Center', icon: Bot },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-white dark:bg-slate-900 h-screen border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)] z-20 transition-colors">
      <div className="p-6 flex items-center gap-2 select-none">
        <div className="w-8 h-8 bg-lime-500 rounded-lg flex items-center justify-center transform hover:rotate-12 transition-transform duration-300">
            <Bot className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">LeadOps<span className="text-lime-600 dark:text-lime-500">AI</span></span>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative
                ${isActive 
                  ? 'bg-lime-50 dark:bg-lime-900/20 text-lime-700 dark:text-lime-400 shadow-sm translate-x-1' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 hover:translate-x-1 active:scale-95'}`}
            >
              <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'text-lime-600 dark:text-lime-400 scale-110' : 'text-slate-400 dark:text-slate-500 group-hover:scale-110'}`} />
              {item.label}
              {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-lime-500 rounded-r-full" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <button className="flex items-center gap-3 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 w-full transition-all active:scale-95">
            <LogOut className="w-5 h-5" />
            Sign Out
        </button>
      </div>
    </div>
  );
};
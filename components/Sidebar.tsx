'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, KanbanSquare, CalendarDays, GitBranch, Bot, Settings, LogOut, Star, Inbox, Megaphone } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/conversations', label: 'Inbox', icon: Inbox },
  { path: '/crm', label: 'Contacts', icon: Users },
  { path: '/pipelines', label: 'Pipelines', icon: KanbanSquare },
  { path: '/calendar', label: 'Calendar', icon: CalendarDays },
  { path: '/campaigns', label: 'Campaigns', icon: Megaphone },
  { path: '/reviews', label: 'Reviews', icon: Star },
  { path: '/workflows', label: 'Workflows', icon: GitBranch },
  { path: '/ai-center', label: 'AI Center', icon: Bot },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();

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
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative
                ${isActive
                  ? 'bg-lime-50 dark:bg-lime-900/20 text-lime-700 dark:text-lime-400 shadow-sm translate-x-1'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 hover:translate-x-1 active:scale-95'}`}
            >
              <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'text-lime-600 dark:text-lime-400 scale-110' : 'text-slate-400 dark:text-slate-500 group-hover:scale-110'}`} />
              {item.label}
              {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-lime-500 rounded-r-full" />}
            </Link>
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
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useApp } from '@/contexts/AppContext';
import { Sidebar } from './Sidebar';
import { NavigationItem, Notification } from '@/types';
import {
    Bell, Search, UserCircle, Moon, Sun, CheckCircle, AlertCircle, Info,
    LayoutDashboard, Users, KanbanSquare, CalendarDays, GitBranch, Bot,
    Star, Inbox, Megaphone, Settings as SettingsIcon,
} from 'lucide-react';

const NAV_ROUTES: Record<NavigationItem, string> = {
    dashboard: '/',
    crm: '/crm',
    pipelines: '/pipelines',
    conversations: '/conversations',
    calendar: '/calendar',
    campaigns: '/campaigns',
    workflows: '/workflows',
    reviews: '/reviews',
    'ai-center': '/ai-center',
    settings: '/settings',
};

const PAGE_TITLES: Record<string, string> = {
    '/': 'Dashboard',
    '/crm': 'Contacts',
    '/pipelines': 'Pipelines',
    '/conversations': 'Inbox',
    '/calendar': 'Calendar',
    '/campaigns': 'Campaigns',
    '/workflows': 'Workflows',
    '/reviews': 'Reviews',
    '/ai-center': 'AI Center',
    '/settings': 'Settings',
};

export function AppShell({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const {
        contacts, notifications, setNotifications,
        darkMode, toggleDarkMode, setCrmAction, unreadCount,
    } = useApp();

    const [showNotifications, setShowNotifications] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [showSearchDropdown, setShowSearchDropdown] = useState(false);

    const notificationRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setShowNotifications(false);
            }
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowSearchDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            setShowSearchDropdown(false);
            return;
        }
        const query = searchQuery.toLowerCase();
        const results: any[] = [];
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
            { id: 'settings', label: 'Settings', icon: SettingsIcon },
        ];
        navItems.forEach(item => {
            if (item.label.toLowerCase().includes(query)) {
                results.push({ type: 'nav', ...item });
            }
        });
        contacts.forEach(c => {
            const fullName = `${c.firstName} ${c.lastName}`.toLowerCase();
            if (fullName.includes(query) || c.email.toLowerCase().includes(query)) {
                results.push({ type: 'contact', ...c });
            }
        });
        setSearchResults(results.slice(0, 8));
        setShowSearchDropdown(true);
    }, [searchQuery, contacts]);

    const handleSearchResultClick = (result: any) => {
        if (result.type === 'nav') {
            router.push(NAV_ROUTES[result.id as NavigationItem]);
        } else if (result.type === 'contact') {
            router.push('/crm');
            setTimeout(() => {
                setCrmAction({ contactId: result.id, tab: 'activity', timestamp: Date.now() });
            }, 10);
        }
        setShowSearchDropdown(false);
        setSearchQuery('');
    };

    const handleNotificationClick = (notification: Notification) => {
        setNotifications(prev => prev.map(n => n.id === notification.id ? { ...n, read: true } : n));
        setShowNotifications(false);
        if (notification.linkTo) {
            router.push(NAV_ROUTES[notification.linkTo]);
        }
        if (notification.linkTo === 'crm' && notification.entityId) {
            setCrmAction({
                contactId: notification.entityId,
                tab: notification.subTab || 'activity',
                timestamp: Date.now(),
            });
        }
    };

    const pageTitle = PAGE_TITLES[pathname] || 'Dashboard';

    return (
        <div className={`flex h-screen font-sans transition-colors duration-300 ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors">
                <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 flex-shrink-0 z-10 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                        <h1 className="text-lg font-bold text-slate-700 dark:text-slate-200">{pageTitle}</h1>
                        <div className="hidden md:flex relative max-w-md w-full ml-8" ref={searchRef}>
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && searchResults.length > 0) handleSearchResultClick(searchResults[0]);
                                }}
                                placeholder="Global Search (Commands, Contacts, Actions)..."
                                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all placeholder-slate-400 dark:placeholder-slate-500"
                            />
                            {showSearchDropdown && searchResults.length > 0 && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50 animate-pop-in">
                                    {searchResults.map((result, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleSearchResultClick(result)}
                                            className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 last:border-0 transition-colors group"
                                        >
                                            {result.type === 'nav' ? (
                                                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 group-hover:text-lime-600 group-hover:bg-lime-50 dark:group-hover:bg-lime-900/20 transition-colors">
                                                    <result.icon className="w-4 h-4" />
                                                </div>
                                            ) : (
                                                <div className="w-8 h-8 rounded-full bg-lime-100 dark:bg-lime-900/30 text-lime-700 dark:text-lime-400 flex items-center justify-center font-bold text-xs border border-lime-200 dark:border-lime-800">
                                                    {result.firstName[0]}
                                                </div>
                                            )}
                                            <div>
                                                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                                                    {result.type === 'nav' ? result.label : `${result.firstName} ${result.lastName}`}
                                                </p>
                                                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                                    {result.type === 'nav' ? 'Navigate' : 'Contact'}
                                                </p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button onClick={toggleDarkMode} className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                        <div className="relative" ref={notificationRef}>
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className={`relative p-2 rounded-full transition-colors ${showNotifications ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                            >
                                <Bell className="w-5 h-5" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900 animate-pulse"></span>
                                )}
                            </button>
                            {showNotifications && (
                                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-50 animate-fade-in origin-top-right overflow-hidden">
                                    <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950">
                                        <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">Notifications</h3>
                                        <span className="text-xs text-slate-500 dark:text-slate-400">{unreadCount} unread</span>
                                    </div>
                                    <div className="max-h-80 overflow-y-auto">
                                        {notifications.length === 0 ? (
                                            <div className="p-8 text-center text-slate-500 text-sm">No new notifications.</div>
                                        ) : (
                                            notifications.map(n => (
                                                <div
                                                    key={n.id}
                                                    onClick={() => handleNotificationClick(n)}
                                                    className={`p-3 border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors flex gap-3 ${!n.read ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}
                                                >
                                                    <div className={`mt-1 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                            ${n.type === 'alert' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' :
                                                            n.type === 'success' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' :
                                                                'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                                                        {n.type === 'alert' ? <AlertCircle className="w-4 h-4" /> :
                                                            n.type === 'success' ? <CheckCircle className="w-4 h-4" /> :
                                                                <Info className="w-4 h-4" />}
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className={`text-sm ${!n.read ? 'font-bold text-slate-800 dark:text-slate-100' : 'font-medium text-slate-600 dark:text-slate-300'}`}>{n.title}</p>
                                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">{n.message}</p>
                                                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{n.time}</p>
                                                    </div>
                                                    {!n.read && <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>}
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="h-8 w-px bg-slate-200 dark:bg-slate-700"></div>
                        <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 p-1.5 rounded-lg transition-colors">
                            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300">
                                <UserCircle className="w-6 h-6" />
                            </div>
                            <div className="hidden md:block text-left">
                                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Dr. Smith</p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400">Pro Plan</p>
                            </div>
                        </div>
                    </div>
                </header>
                <main className="flex-1 overflow-y-auto p-6 relative">
                    {children}
                </main>
            </div>
        </div>
    );
}

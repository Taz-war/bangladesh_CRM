'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Contact, Notification, CRMActionRequest, Message, Pipeline, Deal } from '@/types';
import {
    INITIAL_CONTACTS,
    MOCK_MESSAGES,
    MOCK_PIPELINES,
    MOCK_DEALS,
    INITIAL_NOTIFICATIONS,
} from '@/data/mockData';

interface AppContextType {
    contacts: Contact[];
    addContact: (contact: Contact) => void;
    updateContact: (contact: Contact) => void;
    messages: Message[];
    pipelines: Pipeline[];
    deals: Deal[];
    notifications: Notification[];
    setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
    darkMode: boolean;
    toggleDarkMode: () => void;
    crmAction: CRMActionRequest | undefined;
    setCrmAction: (action: CRMActionRequest | undefined) => void;
    unreadCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
    const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
    const [darkMode, setDarkMode] = useState(false);
    const [crmAction, setCrmAction] = useState<CRMActionRequest | undefined>(undefined);

    const addContact = (contact: Contact) => setContacts(prev => [contact, ...prev]);
    const updateContact = (contact: Contact) =>
        setContacts(prev => prev.map(c => (c.id === contact.id ? contact : c)));
    const toggleDarkMode = () => setDarkMode(prev => !prev);
    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <AppContext.Provider
            value={{
                contacts,
                addContact,
                updateContact,
                messages: MOCK_MESSAGES,
                pipelines: MOCK_PIPELINES,
                deals: MOCK_DEALS,
                notifications,
                setNotifications,
                darkMode,
                toggleDarkMode,
                crmAction,
                setCrmAction,
                unreadCount,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within an AppProvider');
    return context;
}

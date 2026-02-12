'use client';

import React, { useState, useEffect } from 'react';
import { Appointment } from '@/types';
import { ChevronLeft, ChevronRight, Plus, Clock, User, CheckCircle, X, Calendar as CalendarIcon, MapPin } from 'lucide-react';

// Initialize with some data relative to today so it's always visible
const getInitialAppointments = (): Appointment[] => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return [
        {
            id: '1',
            title: 'Emergency Leak Repair',
            contactName: 'Alice Johnson',
            start: new Date(today.setHours(10, 0, 0, 0)),
            end: new Date(today.setHours(11, 30, 0, 0)),
            type: 'Service',
            status: 'Confirmed'
        },
        {
            id: '2',
            title: 'HVAC Consultation',
            contactName: 'Bob Smith',
            start: new Date(today.setHours(13, 0, 0, 0)),
            end: new Date(today.setHours(14, 0, 0, 0)),
            type: 'Consultation',
            status: 'Pending'
        },
        {
            id: '3',
            title: 'Annual Inspection',
            contactName: 'Carol White',
            start: new Date(tomorrow.setHours(9, 0, 0, 0)),
            end: new Date(tomorrow.setHours(10, 0, 0, 0)),
            type: 'Checkup',
            status: 'Confirmed'
        }
    ];
};

export const Calendar: React.FC = () => {
    const [view, setView] = useState<'Day' | 'Week' | 'Month'>('Week');
    const [currentDate, setCurrentDate] = useState(new Date());
    const [appointments, setAppointments] = useState<Appointment[]>(getInitialAppointments());

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newBooking, setNewBooking] = useState({
        title: '',
        contactName: '',
        date: new Date().toISOString().split('T')[0],
        startTime: '09:00',
        endTime: '10:00',
        type: 'Service' as const
    });

    const hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8 AM to 6 PM

    // --- Navigation Handlers ---
    const handlePrevious = () => {
        const newDate = new Date(currentDate);
        if (view === 'Day') newDate.setDate(currentDate.getDate() - 1);
        if (view === 'Week') newDate.setDate(currentDate.getDate() - 7);
        if (view === 'Month') newDate.setMonth(currentDate.getMonth() - 1);
        setCurrentDate(newDate);
    };

    const handleNext = () => {
        const newDate = new Date(currentDate);
        if (view === 'Day') newDate.setDate(currentDate.getDate() + 1);
        if (view === 'Week') newDate.setDate(currentDate.getDate() + 7);
        if (view === 'Month') newDate.setMonth(currentDate.getMonth() + 1);
        setCurrentDate(newDate);
    };

    const handleToday = () => {
        setCurrentDate(new Date());
    };

    const handleSaveBooking = (e: React.FormEvent) => {
        e.preventDefault();
        const start = new Date(`${newBooking.date}T${newBooking.startTime}`);
        const end = new Date(`${newBooking.date}T${newBooking.endTime}`);

        const newAppt: Appointment = {
            id: Date.now().toString(),
            title: newBooking.title || 'New Appointment',
            contactName: newBooking.contactName || 'Walk-in',
            start,
            end,
            type: newBooking.type as any,
            status: 'Pending'
        };

        setAppointments([...appointments, newAppt]);
        setIsModalOpen(false);
        // Reset form slightly but keep date
        setNewBooking(prev => ({ ...prev, title: '', contactName: '' }));
    };

    // --- Date Helpers ---
    const getWeekDays = (baseDate: Date) => {
        const days = [];
        const currentDay = baseDate.getDay(); // 0 is Sunday
        const startDate = new Date(baseDate);
        startDate.setDate(baseDate.getDate() - currentDay); // Go to Sunday

        for (let i = 0; i < 7; i++) {
            const d = new Date(startDate);
            d.setDate(startDate.getDate() + i);
            days.push(d);
        }
        return days;
    };

    const getMonthDays = (baseDate: Date) => {
        const year = baseDate.getFullYear();
        const month = baseDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const days = [];
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - startDate.getDay()); // Start on Sunday before 1st

        const endDate = new Date(lastDay);
        // Fill until the end of the week of the last day
        if (endDate.getDay() !== 6) {
            endDate.setDate(endDate.getDate() + (6 - endDate.getDay()));
        }

        let d = new Date(startDate);
        while (d <= endDate) {
            days.push(new Date(d));
            d.setDate(d.getDate() + 1);
        }
        return days;
    };

    const isSameDate = (d1: Date, d2: Date) => {
        return d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();
    };

    const getHeaderText = () => {
        if (view === 'Day') return currentDate.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
        if (view === 'Month') return currentDate.toLocaleDateString('default', { month: 'long', year: 'numeric' });

        // Week View Range
        const week = getWeekDays(currentDate);
        const start = week[0];
        const end = week[6];
        const startStr = start.toLocaleDateString('default', { month: 'short', day: 'numeric' });
        const endStr = end.toLocaleDateString('default', { month: 'short', day: 'numeric', year: 'numeric' });
        return `${startStr} - ${endStr}`;
    };

    const getAppointmentStyle = (appt: Appointment) => {
        const startHour = appt.start.getHours() + appt.start.getMinutes() / 60;
        const duration = (appt.end.getTime() - appt.start.getTime()) / (1000 * 60 * 60);

        // 8 AM is index 0
        const top = (startHour - 8) * 64;
        const height = duration * 64;

        let colorClass = 'bg-blue-100 border-blue-200 text-blue-700 dark:bg-blue-900/40 dark:border-blue-800 dark:text-blue-300';
        if (appt.type === 'Consultation') colorClass = 'bg-lime-100 border-lime-200 text-lime-700 dark:bg-lime-900/40 dark:border-lime-800 dark:text-lime-300';
        if (appt.type === 'Checkup') colorClass = 'bg-purple-100 border-purple-200 text-purple-700 dark:bg-purple-900/40 dark:border-purple-800 dark:text-purple-300';

        return {
            top: `${Math.max(0, top)}px`,
            height: `${Math.max(32, height)}px`, // Min height for visibility
            className: `absolute left-1 right-1 rounded-lg border p-2 text-xs shadow-sm hover:shadow-md transition-shadow cursor-pointer z-10 ${colorClass}`
        };
    };

    // --- View Renderers ---

    const renderMonthView = () => {
        const days = getMonthDays(currentDate);
        const today = new Date();

        return (
            <div className="flex-1 grid grid-cols-7 grid-rows-[auto_1fr] h-full overflow-hidden">
                {/* Weekday Headers */}
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center py-2 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 border-b border-r border-slate-200 dark:border-slate-800 last:border-r-0 bg-slate-50 dark:bg-slate-900">
                        {day}
                    </div>
                ))}

                {/* Days Grid */}
                <div className="col-span-7 grid grid-cols-7 auto-rows-fr overflow-y-auto">
                    {days.map((day, i) => {
                        const isCurrentMonth = day.getMonth() === currentDate.getMonth();
                        const isToday = isSameDate(day, today);
                        const dayAppts = appointments.filter(a => isSameDate(a.start, day));

                        return (
                            <div key={i} className={`min-h-[100px] border-b border-r border-slate-200 dark:border-slate-800 p-2 relative group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${!isCurrentMonth ? 'bg-slate-50/50 dark:bg-slate-950/50 text-slate-400' : 'bg-white dark:bg-slate-900'}`}>
                                <div className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full mb-1 ${isToday ? 'bg-lime-600 text-white' : ''}`}>
                                    {day.getDate()}
                                </div>

                                <div className="space-y-1">
                                    {dayAppts.map(appt => (
                                        <div key={appt.id} className="text-[10px] truncate px-1.5 py-0.5 rounded bg-lime-100 dark:bg-lime-900/30 text-lime-800 dark:text-lime-300 border border-lime-200 dark:border-lime-800/50">
                                            {appt.start.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase()} {appt.title}
                                        </div>
                                    ))}
                                </div>
                                {/* Add Button on Hover */}
                                <button
                                    onClick={() => {
                                        setNewBooking(prev => ({ ...prev, date: day.toISOString().split('T')[0] }));
                                        setIsModalOpen(true);
                                    }}
                                    className="absolute top-2 right-2 p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Plus className="w-3 h-3 text-slate-600 dark:text-slate-400" />
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    const renderDayView = () => {
        const day = currentDate;
        const dayAppts = appointments.filter(a => isSameDate(a.start, day));

        return (
            <div className="flex-1 flex overflow-y-auto">
                {/* Time Column */}
                <div className="w-20 flex-shrink-0 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 sticky left-0 z-20">
                    {hours.map(hour => (
                        <div key={hour} className="h-16 border-b border-slate-100 dark:border-slate-800 relative">
                            <span className="absolute -top-2.5 right-2 text-xs text-slate-400 font-medium">
                                {hour > 12 ? hour - 12 : hour} {hour >= 12 ? 'PM' : 'AM'}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Slots */}
                <div className="flex-1 relative min-w-[300px]">
                    {hours.map(hour => (
                        <div key={hour} className="h-16 border-b border-slate-50 dark:border-slate-800/50"></div>
                    ))}

                    {dayAppts.map(appt => {
                        const style = getAppointmentStyle(appt);
                        return (
                            <div key={appt.id} style={{ top: style.top, height: style.height }} className={style.className}>
                                <div className="flex justify-between items-start">
                                    <span className="font-bold truncate text-sm">{appt.title}</span>
                                    {appt.status === 'Confirmed' && <CheckCircle className="w-4 h-4" />}
                                </div>
                                <div className="flex items-center gap-2 mt-1 opacity-90 truncate">
                                    <Clock className="w-3 h-3" />
                                    <span>{appt.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {appt.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    <span className="mx-1">•</span>
                                    <User className="w-3 h-3" />
                                    <span>{appt.contactName}</span>
                                </div>
                                <div className="mt-2 text-xs opacity-75">{appt.type}</div>
                            </div>
                        );
                    })}

                    {/* Current Time Line (if today) */}
                    {isSameDate(day, new Date()) && (
                        <div className="absolute left-0 right-0 border-t-2 border-red-400 z-20 pointer-events-none" style={{ top: `${((new Date().getHours() + new Date().getMinutes() / 60) - 8) * 64}px` }}>
                            <div className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-red-400"></div>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    const renderWeekView = () => {
        const weekDays = getWeekDays(currentDate);

        return (
            <div className="flex-1 flex flex-col h-full overflow-hidden">
                {/* Week Header */}
                <div className="flex border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-10 flex-shrink-0">
                    <div className="w-16 border-r border-slate-200 dark:border-slate-800 flex-shrink-0 bg-slate-50 dark:bg-slate-950/50"></div>
                    {weekDays.map((date, i) => (
                        <div key={i} className={`flex-1 py-3 text-center border-r border-slate-200 dark:border-slate-800 last:border-r-0 ${isSameDate(date, new Date()) ? 'bg-lime-50/50 dark:bg-lime-900/10' : ''}`}>
                            <div className={`text-xs font-medium uppercase mb-1 ${isSameDate(date, new Date()) ? 'text-lime-600' : 'text-slate-500 dark:text-slate-400'}`}>
                                {date.toLocaleString('default', { weekday: 'short' })}
                            </div>
                            <div className={`inline-flex w-8 h-8 items-center justify-center rounded-full text-lg font-bold ${isSameDate(date, new Date()) ? 'bg-lime-600 text-white' : 'text-slate-800 dark:text-slate-200'}`}>
                                {date.getDate()}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex-1 flex overflow-y-auto">
                    {/* Time Column */}
                    <div className="w-16 flex-shrink-0 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 sticky left-0 z-10">
                        {hours.map(hour => (
                            <div key={hour} className="h-16 border-b border-slate-100 dark:border-slate-800 relative">
                                <span className="absolute -top-2.5 right-2 text-xs text-slate-400 font-medium">
                                    {hour > 12 ? hour - 12 : hour} {hour >= 12 ? 'PM' : 'AM'}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Days Columns */}
                    {weekDays.map((date, i) => {
                        const dayAppts = appointments.filter(a => isSameDate(a.start, date));

                        return (
                            <div key={i} className="flex-1 border-r border-slate-100 dark:border-slate-800 last:border-r-0 relative group min-w-[100px]">
                                {/* Background Grid Lines */}
                                {hours.map(hour => (
                                    <div key={hour} className="h-16 border-b border-slate-50 dark:border-slate-800/50"></div>
                                ))}

                                {/* Current Time Indicator (mock) */}
                                {isSameDate(date, new Date()) && (
                                    <div className="absolute left-0 right-0 border-t-2 border-red-400 z-10 pointer-events-none" style={{ top: `${((new Date().getHours() + new Date().getMinutes() / 60) - 8) * 64}px` }}>
                                        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-red-400"></div>
                                    </div>
                                )}

                                {/* Appointments */}
                                {dayAppts.map(appt => {
                                    const style = getAppointmentStyle(appt);
                                    return (
                                        <div key={appt.id} style={{ top: style.top, height: style.height }} className={style.className}>
                                            <div className="flex justify-between items-start">
                                                <span className="font-bold truncate">{appt.title}</span>
                                                {appt.status === 'Confirmed' && <CheckCircle className="w-3 h-3 flex-shrink-0" />}
                                            </div>
                                            <div className="flex items-center gap-1 mt-1 opacity-90 truncate">
                                                <Clock className="w-3 h-3 flex-shrink-0" />
                                                <span>{appt.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                            <div className="flex items-center gap-1 mt-0.5 opacity-90 truncate">
                                                <User className="w-3 h-3 flex-shrink-0" />
                                                <span>{appt.contactName}</span>
                                            </div>
                                        </div>
                                    );
                                })}

                                {/* Hover "Add Slot" effect */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none bg-lime-50/10 dark:bg-lime-900/5 transition-opacity"></div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <>
            <div className="h-full flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                {/* Header */}
                <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center bg-white dark:bg-slate-900 gap-4">
                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 min-w-[200px]">
                            {getHeaderText()}
                        </h2>
                        <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                            <button onClick={handlePrevious} className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded shadow-sm text-slate-600 dark:text-slate-400 transition-colors">
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button onClick={handleNext} className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded shadow-sm text-slate-600 dark:text-slate-400 transition-colors">
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        <button onClick={handleToday} className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-lime-600 px-3 py-1 rounded-lg hover:bg-lime-50 dark:hover:bg-lime-900/10 transition-colors">Today</button>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg flex-1 sm:flex-none">
                            {['Day', 'Week', 'Month'].map(v => (
                                <button
                                    key={v}
                                    onClick={() => setView(v as any)}
                                    className={`flex-1 sm:flex-none px-3 py-1.5 text-xs font-medium rounded-md transition-all ${view === v ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'}`}
                                >
                                    {v}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center justify-center gap-2 bg-lime-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-lime-700 transition-colors shadow-sm whitespace-nowrap"
                        >
                            <Plus className="w-4 h-4" /> <span className="hidden sm:inline">New Booking</span><span className="sm:hidden">New</span>
                        </button>
                    </div>
                </div>

                {/* Dynamic View Content */}
                {view === 'Day' && renderDayView()}
                {view === 'Week' && renderWeekView()}
                {view === 'Month' && renderMonthView()}
            </div>

            {/* New Booking Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                        <div className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                            <h3 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                <CalendarIcon className="w-4 h-4 text-lime-600" /> New Appointment
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSaveBooking} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Title / Service</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. Plumbing Checkup"
                                    value={newBooking.title}
                                    onChange={e => setNewBooking({ ...newBooking, title: e.target.value })}
                                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-lime-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Contact Name</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. John Doe"
                                    value={newBooking.contactName}
                                    onChange={e => setNewBooking({ ...newBooking, contactName: e.target.value })}
                                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-lime-500 focus:outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Date</label>
                                    <input
                                        required
                                        type="date"
                                        value={newBooking.date}
                                        onChange={e => setNewBooking({ ...newBooking, date: e.target.value })}
                                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-lime-500 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Type</label>
                                    <select
                                        value={newBooking.type}
                                        onChange={e => setNewBooking({ ...newBooking, type: e.target.value as any })}
                                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-lime-500 focus:outline-none"
                                    >
                                        <option value="Service">Service</option>
                                        <option value="Consultation">Consultation</option>
                                        <option value="Checkup">Checkup</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Start Time</label>
                                    <input
                                        required
                                        type="time"
                                        value={newBooking.startTime}
                                        onChange={e => setNewBooking({ ...newBooking, startTime: e.target.value })}
                                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-lime-500 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">End Time</label>
                                    <input
                                        required
                                        type="time"
                                        value={newBooking.endTime}
                                        onChange={e => setNewBooking({ ...newBooking, endTime: e.target.value })}
                                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-lime-500 focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 py-2.5 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-2.5 bg-lime-600 text-white rounded-lg text-sm font-bold hover:bg-lime-700 transition-colors shadow-sm"
                                >
                                    Create Booking
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};
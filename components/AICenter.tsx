'use client';

import React, { useState } from 'react';
import { Bot, Mic, MessageSquare, Save, Play, Settings, Upload, FileText, CheckCircle, Smartphone, Star, Zap, Volume2, Clock, Trash2, Sliders } from 'lucide-react';
import { AIVoiceConfig, AIReviewConfig, AIChatConfig } from '@/types';

export const AICenter: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'voice' | 'chat' | 'reviews' | 'knowledge'>('voice');

    // Simulated State for Voice AI
    const [voiceConfig, setVoiceConfig] = useState<AIVoiceConfig>({
        enabled: true,
        name: 'Sarah',
        voiceId: 'female-1',
        speed: 1.0,
        businessHoursOnly: false,
        forwardingNumber: '+1 (555) 000-0000'
    });

    // Simulated State for Reviews AI
    const [reviewConfig, setReviewConfig] = useState<AIReviewConfig>({
        enabled: false,
        autoReply5Star: true,
        autoReply4Star: false,
        delayHours: 2
    });

    // Simulated State for Chat AI
    const [chatConfig, setChatConfig] = useState<AIChatConfig>({
        enabled: true,
        tone: 'Friendly',
        knowledgeBaseFiles: ['Pricing_2026.pdf', 'Service_Menu.docx']
    });

    const [isPlayingAudio, setIsPlayingAudio] = useState(false);
    const [isTraining, setIsTraining] = useState(false);

    const toggleAudio = () => {
        setIsPlayingAudio(!isPlayingAudio);
        if (!isPlayingAudio) setTimeout(() => setIsPlayingAudio(false), 3000); // Auto stop mock
    };

    const handleTrainAI = () => {
        setIsTraining(true);
        setTimeout(() => setIsTraining(false), 2000);
    };

    return (
        <div className="max-w-6xl mx-auto h-[calc(100vh-80px)] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-6 flex-shrink-0 px-2">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-lime-100 dark:bg-lime-900/20 rounded-xl text-lime-700 dark:text-lime-400">
                        <Bot className="w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">AI Employee Suite</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">Manage your digital workforce.</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {isTraining ? (
                        <span className="flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-bold animate-pulse">
                            <Zap className="w-3 h-3" /> Training...
                        </span>
                    ) : (
                        <span className="flex items-center gap-2 px-3 py-1 bg-lime-100 dark:bg-lime-900/30 text-lime-700 dark:text-lime-300 rounded-full text-xs font-bold">
                            <CheckCircle className="w-3 h-3" /> Brain Active
                        </span>
                    )}
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:flex-row flex-1 min-h-0 transition-colors">
                {/* Sidebar Nav */}
                <div className="w-full md:w-64 bg-slate-50 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 p-4 space-y-2 flex-shrink-0">
                    <button
                        onClick={() => setActiveTab('voice')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'voice' ? 'bg-white dark:bg-slate-800 text-lime-700 dark:text-lime-400 shadow-sm border border-slate-100 dark:border-slate-700' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                        <Mic className="w-4 h-4" />
                        Voice Receptionist
                    </button>
                    <button
                        onClick={() => setActiveTab('chat')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'chat' ? 'bg-white dark:bg-slate-800 text-lime-700 dark:text-lime-400 shadow-sm border border-slate-100 dark:border-slate-700' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                        <MessageSquare className="w-4 h-4" />
                        Conversation AI
                    </button>
                    <button
                        onClick={() => setActiveTab('reviews')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'reviews' ? 'bg-white dark:bg-slate-800 text-lime-700 dark:text-lime-400 shadow-sm border border-slate-100 dark:border-slate-700' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                        <Star className="w-4 h-4" />
                        Reviews AI
                    </button>
                    <button
                        onClick={() => setActiveTab('knowledge')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'knowledge' ? 'bg-white dark:bg-slate-800 text-lime-700 dark:text-lime-400 shadow-sm border border-slate-100 dark:border-slate-700' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                        <FileText className="w-4 h-4" />
                        Knowledge Base
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 p-8 overflow-y-auto bg-slate-50/50 dark:bg-slate-900">
                    {/* --- VOICE TAB --- */}
                    {activeTab === 'voice' && (
                        <div className="space-y-8 animate-fade-in max-w-3xl">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Voice Receptionist</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Answers missed calls, books appointments, and qualifies leads 24/7.</p>
                                </div>
                                <div className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" checked={voiceConfig.enabled} onChange={() => setVoiceConfig({ ...voiceConfig, enabled: !voiceConfig.enabled })} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-lime-300 dark:peer-focus:ring-lime-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-lime-600"></div>
                                    <span className="ml-3 text-sm font-medium text-slate-900 dark:text-slate-300">{voiceConfig.enabled ? 'Active' : 'Paused'}</span>
                                </div>
                            </div>

                            {/* Voice Persona Card */}
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-4 flex items-center gap-2">
                                    <Volume2 className="w-4 h-4 text-lime-600" /> Audio Persona
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Agent Name</label>
                                        <input type="text" value={voiceConfig.name} onChange={(e) => setVoiceConfig({ ...voiceConfig, name: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Voice Model</label>
                                        <select
                                            value={voiceConfig.voiceId}
                                            onChange={(e) => setVoiceConfig({ ...voiceConfig, voiceId: e.target.value })}
                                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm"
                                        >
                                            <option value="female-1">Sarah (Warm & Professional)</option>
                                            <option value="male-1">Mike (Direct & Clear)</option>
                                            <option value="female-2">Emma (British Accent)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center gap-4">
                                    <button
                                        onClick={toggleAudio}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${isPlayingAudio ? 'bg-lime-100 text-lime-700' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'}`}
                                    >
                                        {isPlayingAudio ? <div className="flex gap-1 h-4 items-center"><span className="w-1 h-2 bg-lime-500 animate-[bounce_0.5s_infinite]"></span><span className="w-1 h-4 bg-lime-500 animate-[bounce_0.7s_infinite]"></span><span className="w-1 h-3 bg-lime-500 animate-[bounce_0.6s_infinite]"></span></div> : <Play className="w-4 h-4" />}
                                        {isPlayingAudio ? 'Playing Sample...' : 'Test Voice'}
                                    </button>
                                    <div className="flex-1">
                                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Speed</label>
                                        <input type="range" min="0.5" max="2" step="0.1" value={voiceConfig.speed} onChange={(e) => setVoiceConfig({ ...voiceConfig, speed: parseFloat(e.target.value) })} className="w-full accent-lime-600 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
                                    </div>
                                </div>
                            </div>

                            {/* Routing Rules */}
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-4 flex items-center gap-2">
                                    <Smartphone className="w-4 h-4 text-lime-600" /> Call Handling
                                </h4>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-3 border border-slate-100 dark:border-slate-800 rounded-lg">
                                        <div>
                                            <p className="text-sm font-medium text-slate-800 dark:text-slate-100">Only answer after hours</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">If disabled, AI answers all missed calls 24/7.</p>
                                        </div>
                                        <div className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" checked={voiceConfig.businessHoursOnly} onChange={() => setVoiceConfig({ ...voiceConfig, businessHoursOnly: !voiceConfig.businessHoursOnly })} className="sr-only peer" />
                                            <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-lime-600"></div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Live Transfer Number</label>
                                        <div className="flex gap-2">
                                            <input type="text" value={voiceConfig.forwardingNumber} onChange={(e) => setVoiceConfig({ ...voiceConfig, forwardingNumber: e.target.value })} className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm" />
                                            <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-bold rounded-lg hover:bg-slate-200">Verify</button>
                                        </div>
                                        <p className="text-[10px] text-slate-400 mt-1">If the AI cannot answer a query, it will attempt to transfer the call here.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- CHAT TAB --- */}
                    {activeTab === 'chat' && (
                        <div className="space-y-8 animate-fade-in max-w-3xl">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Conversation AI</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Handles SMS, Email, and Webchat inquiries automatically.</p>
                                </div>
                                <div className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" checked={chatConfig.enabled} onChange={() => setChatConfig({ ...chatConfig, enabled: !chatConfig.enabled })} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-lime-300 dark:peer-focus:ring-lime-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-lime-600"></div>
                                    <span className="ml-3 text-sm font-medium text-slate-900 dark:text-slate-300">{chatConfig.enabled ? 'Active' : 'Paused'}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-lime-500 transition-colors cursor-pointer group" onClick={() => setChatConfig({ ...chatConfig, tone: 'Professional' })}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-slate-700 dark:text-slate-200">Professional</h4>
                                        {chatConfig.tone === 'Professional' && <CheckCircle className="w-5 h-5 text-lime-600" />}
                                    </div>
                                    <p className="text-sm text-slate-500">Concise, polite, and strictly business-focused.</p>
                                </div>
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-lime-500 transition-colors cursor-pointer group" onClick={() => setChatConfig({ ...chatConfig, tone: 'Friendly' })}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-slate-700 dark:text-slate-200">Friendly & Casual</h4>
                                        {chatConfig.tone === 'Friendly' && <CheckCircle className="w-5 h-5 text-lime-600" />}
                                    </div>
                                    <p className="text-sm text-slate-500">Uses emojis, warmer language, and exclamation points.</p>
                                </div>
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-lime-500 transition-colors cursor-pointer group" onClick={() => setChatConfig({ ...chatConfig, tone: 'Empathetic' })}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-slate-700 dark:text-slate-200">Empathetic</h4>
                                        {chatConfig.tone === 'Empathetic' && <CheckCircle className="w-5 h-5 text-lime-600" />}
                                    </div>
                                    <p className="text-sm text-slate-500">Best for healthcare. Patient, understanding, and soft.</p>
                                </div>
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-lime-500 transition-colors cursor-pointer group" onClick={() => setChatConfig({ ...chatConfig, tone: 'Funny' })}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-slate-700 dark:text-slate-200">Witty</h4>
                                        {chatConfig.tone === 'Funny' && <CheckCircle className="w-5 h-5 text-lime-600" />}
                                    </div>
                                    <p className="text-sm text-slate-500">Uses humor and slang. Good for modern lifestyle brands.</p>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-4 flex items-center gap-2">
                                    <Sliders className="w-4 h-4 text-lime-600" /> Advanced Settings
                                </h4>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-slate-700 dark:text-slate-300">Minimum Confidence Score</span>
                                        <span className="text-sm font-bold text-lime-600">90%</span>
                                    </div>
                                    <input type="range" className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-lime-600" defaultValue="90" />
                                    <p className="text-xs text-slate-500">If AI confidence is below 90%, it will draft a reply for your approval instead of sending.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- REVIEWS TAB --- */}
                    {activeTab === 'reviews' && (
                        <div className="space-y-8 animate-fade-in max-w-3xl">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Reviews AI</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Auto-respond to customer feedback on Google, Facebook, etc.</p>
                                </div>
                                <div className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" checked={reviewConfig.enabled} onChange={() => setReviewConfig({ ...reviewConfig, enabled: !reviewConfig.enabled })} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-lime-300 dark:peer-focus:ring-lime-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-lime-600"></div>
                                    <span className="ml-3 text-sm font-medium text-slate-900 dark:text-slate-300">{reviewConfig.enabled ? 'Active' : 'Paused'}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className={`p-4 rounded-xl border flex items-start gap-4 transition-all ${reviewConfig.autoReply5Star ? 'bg-lime-50 border-lime-200 dark:bg-lime-900/10 dark:border-lime-900' : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800'}`}>
                                    <div className="pt-1">
                                        <input type="checkbox" checked={reviewConfig.autoReply5Star} onChange={() => setReviewConfig({ ...reviewConfig, autoReply5Star: !reviewConfig.autoReply5Star })} className="w-5 h-5 text-lime-600 rounded focus:ring-lime-500 border-gray-300" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 dark:text-slate-200">Auto-Reply to 5-Star Reviews</h4>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">AI will post a "Thank You" message immediately. It varies the language to avoid looking robotic.</p>
                                    </div>
                                </div>

                                <div className={`p-4 rounded-xl border flex items-start gap-4 transition-all ${reviewConfig.autoReply4Star ? 'bg-lime-50 border-lime-200 dark:bg-lime-900/10 dark:border-lime-900' : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800'}`}>
                                    <div className="pt-1">
                                        <input type="checkbox" checked={reviewConfig.autoReply4Star} onChange={() => setReviewConfig({ ...reviewConfig, autoReply4Star: !reviewConfig.autoReply4Star })} className="w-5 h-5 text-lime-600 rounded focus:ring-lime-500 border-gray-300" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 dark:text-slate-200">Auto-Reply to 4-Star Reviews</h4>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">AI will thank them and gently ask what could make it 5 stars.</p>
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl border bg-slate-100 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 flex items-start gap-4 opacity-75">
                                    <div className="pt-1">
                                        <input type="checkbox" disabled className="w-5 h-5 text-slate-400 rounded bg-slate-200 border-gray-300" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-600 dark:text-slate-400">Auto-Reply to Negative Reviews (1-3 Stars)</h4>
                                        <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">Disabled for safety. AI will draft a reply for your approval in the Reviews Dashboard.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <div className="flex items-center gap-2 mb-4">
                                    <Clock className="w-4 h-4 text-slate-500" />
                                    <h4 className="font-bold text-slate-700 dark:text-slate-200">Response Delay</h4>
                                </div>
                                <div className="flex items-center gap-4">
                                    <input type="range" min="0" max="24" value={reviewConfig.delayHours} onChange={(e) => setReviewConfig({ ...reviewConfig, delayHours: parseInt(e.target.value) })} className="flex-1 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-lime-600" />
                                    <span className="text-sm font-bold min-w-[60px]">{reviewConfig.delayHours} Hours</span>
                                </div>
                                <p className="text-xs text-slate-500 mt-2">Adding a delay makes the response feel more human.</p>
                            </div>
                        </div>
                    )}

                    {/* --- KNOWLEDGE TAB --- */}
                    {activeTab === 'knowledge' && (
                        <div className="space-y-6 animate-fade-in max-w-3xl">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Knowledge Base</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Upload documents to train your AI Employee.</p>
                                </div>
                                <button onClick={handleTrainAI} className="px-4 py-2 bg-lime-600 text-white rounded-lg text-sm font-bold hover:bg-lime-700 transition-colors shadow-sm">
                                    Retrain AI
                                </button>
                            </div>

                            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center bg-white dark:bg-slate-900 transition-colors cursor-pointer hover:border-lime-500 group">
                                <div className="mx-auto w-12 h-12 bg-slate-100 dark:bg-slate-800 group-hover:bg-lime-50 dark:group-hover:bg-lime-900/20 rounded-full flex items-center justify-center shadow-sm mb-3 transition-colors">
                                    <Upload className="w-6 h-6 text-slate-400 dark:text-slate-300 group-hover:text-lime-600" />
                                </div>
                                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-lime-600 transition-colors">Click to upload Price Lists, FAQs, or Service Menus</p>
                                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">PDF, DOCX, TXT supported (Max 10MB)</p>
                            </div>

                            <div>
                                <h4 className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase mb-3">Active Documents</h4>
                                <div className="space-y-2">
                                    {chatConfig.knowledgeBaseFiles.map((file, i) => (
                                        <div key={i} className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg group hover:shadow-sm transition-all">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-lime-100 dark:bg-lime-900/30 text-lime-600 dark:text-lime-400 rounded-lg">
                                                    <FileText className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{file}</p>
                                                    <p className="text-[10px] text-slate-400">Synced just now</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => setChatConfig({ ...chatConfig, knowledgeBaseFiles: chatConfig.knowledgeBaseFiles.filter(f => f !== file) })}
                                                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
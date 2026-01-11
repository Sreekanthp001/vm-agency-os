"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Folder, Shield, Globe, X, Minus, Square, Settings } from 'lucide-react';

export default function VenturemondOS() {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const apps = [
    { id: 'about', title: 'System_Info.pkg', icon: <Terminal className="text-teal-400" />, content: 'Venturemond: A premium tech agency building robust DevOps pipelines and high-end Web/Mobile interfaces.' },
    { id: 'projects', title: 'Live_Projects', icon: <Folder className="text-amber-500" />, content: 'Current builds: Edge API Gateway, Auth Sentinel, Cloud Vault, and now Agency OS.' },
    { id: 'network', title: 'Network_Status', icon: <Globe className="text-blue-400" />, content: 'Connection: Secure. All global nodes operational. Deployment sync active with AWS & Vercel.' },
  ];

  return (
    <main className="h-screen w-full relative p-12 overflow-hidden bg-transparent">
      {/* Desktop Icons */}
      <div className="flex flex-col gap-10">
        {apps.map((app) => (
          <motion.div 
            whileHover={{ scale: 1.1 }}
            key={app.id}
            onClick={() => setActiveTab(app.id)}
            className="flex flex-col items-center gap-2 cursor-pointer w-24 group"
          >
            <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center group-hover:bg-teal-500/10 transition-colors shadow-2xl">
              {app.icon}
            </div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-400 group-hover:text-teal-400 transition-colors">
              {app.id}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Floating Window */}
      <AnimatePresence>
        {activeTab && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] glass rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            <div className="bg-white/5 p-3 flex justify-between items-center border-b border-white/10">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest pl-2">Venturemond_System_v1.0.4::{activeTab}</span>
              <div className="flex gap-2 pr-2">
                <Minus size={14} className="text-zinc-600" />
                <Square size={12} className="text-zinc-600" />
                <X size={16} className="text-red-500 cursor-pointer hover:bg-red-500/20 rounded" onClick={() => setActiveTab(null)} />
              </div>
            </div>
            <div className="p-10 font-mono text-sm text-zinc-300 leading-relaxed">
              <p className="mb-4 text-teal-500 font-bold tracking-tighter">{"> "} VENTUREMOND_OS_EXECUTING...</p>
              {apps.find(a => a.id === activeTab)?.content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Futuristic Taskbar */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[95%] max-w-3xl h-16 glass rounded-2xl flex items-center px-8 justify-between shadow-2xl">
         <div className="flex items-center gap-4">
            <Settings size={20} className="text-zinc-500 hover:rotate-90 transition-transform cursor-pointer" />
            <div className="h-6 w-px bg-white/10" />
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.3em]">Venturemond Edge OS</span>
         </div>
         <div className="flex items-center gap-6">
            <span className="text-[10px] text-teal-500 font-mono animate-pulse">● SYSTEM LIVE</span>
            <div className="text-xs text-zinc-400 font-mono font-medium tracking-widest bg-white/5 px-3 py-1 rounded-lg">
               {new Date().toLocaleTimeString()}
            </div>
         </div>
      </div>
    </main>
  );
}
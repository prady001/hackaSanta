'use client';

import { Sparkles, Zap, TrendingUp, Info } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import NotificationDropdown from './NotificationDropdown';

export default function Header() {
  return (
    <header className="relative bg-slate-950 shadow-2xl border-b border-cyan-500/20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 animate-pulse"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.3),transparent_50%)]"></div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="relative z-10 cursor-pointer flex items-center gap-4 hover:opacity-90 transition-all group">
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden shadow-2xl transform group-hover:scale-105 transition-transform bg-gradient-to-br from-cyan-400/20 to-purple-600/20 p-1">
                  <Image src="/logo.png" alt="VigIA" width={56} height={56} className="object-contain" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-[3px] border-slate-950 shadow-xl animate-pulse">
                  <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-75"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl font-black text-white tracking-tight">VigIA</h1>
                  <div className="px-2 py-0.5 bg-cyan-500/20 border border-cyan-400/30 rounded-lg">
                    <span className="text-xs font-bold text-cyan-300">AI</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-3 h-3 text-cyan-400" />
                  <p className="text-xs text-slate-400 font-medium">UBS Vila Mariana</p>
                  <span className="text-slate-600">•</span>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-400 font-bold">LIVE</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
          
          <div className="flex items-center gap-3">
            <Link 
              href="/sobre"
              className="relative z-10 hidden sm:flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-cyan-500/30 hover:border-cyan-500/50 transition-all backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-500/20 group"
            >
              <Info className="w-4 h-4 text-cyan-400 group-hover:animate-pulse" />
              <span className="text-sm font-bold text-white">Sobre</span>
            </Link>
            <Link 
              href="/analytics"
              className="relative z-10 hidden sm:flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-cyan-500/30 hover:border-cyan-500/50 transition-all backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-500/20 group"
            >
              <Zap className="w-4 h-4 text-cyan-400 group-hover:animate-pulse" />
              <span className="text-sm font-bold text-white">Analytics</span>
            </Link>
            <div className="hidden sm:block text-right pr-4 border-r border-slate-800">
              <p className="text-sm font-bold text-white">Olá, Maria</p>
              <p className="text-xs text-slate-400">ACS • Ativo</p>
            </div>
            <NotificationDropdown />
          </div>
        </div>
      </div>
    </header>
  );
}


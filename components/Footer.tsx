'use client';

import { Heart } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t-2 border-cyan-500/20 mt-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5"></div>
      <div className="relative max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl overflow-hidden shadow-2xl border-2 border-cyan-500/30 bg-slate-900 p-1 flex items-center justify-center">
              <Image src="/logo.png" alt="VigIA" width={40} height={40} className="object-contain" />
            </div>
            <div>
              <h3 className="font-black text-white">VigIA</h3>
              <p className="text-xs text-cyan-400 font-medium">Monitoramento Inteligente</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>Feito com</span>
            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
            <span>para a saúde pública</span>
          </div>

          <div className="text-xs text-slate-400 text-center md:text-right">
            <p className="font-bold text-white">© 2024 VigIA</p>
            <p>Hackathon Santa Casa • São Paulo</p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
          <p className="font-medium">Sistema de monitoramento de pacientes crônicos com IA • Reduzindo internações e salvando vidas</p>
        </div>
      </div>
    </footer>
  );
}


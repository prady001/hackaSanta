'use client';

import { TrendingUp, TrendingDown, Users, AlertTriangle, Clock, Hospital, DollarSign } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: 'users' | 'alert' | 'clock' | 'hospital' | 'dollar' | 'trend-up' | 'trend-down';
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  onClick?: () => void;
  isSelected?: boolean;
}

export default function StatsCard({ title, value, subtitle, icon, trend, color = 'blue', onClick, isSelected = false }: StatsCardProps) {

  const iconClasses = {
    users: <Users className="w-6 h-6" />,
    alert: <AlertTriangle className="w-6 h-6" />,
    clock: <Clock className="w-6 h-6" />,
    hospital: <Hospital className="w-6 h-6" />,
    dollar: <DollarSign className="w-6 h-6" />,
    'trend-up': <TrendingUp className="w-6 h-6" />,
    'trend-down': <TrendingDown className="w-6 h-6" />,
  };

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    yellow: 'from-yellow-500 to-yellow-600',
    red: 'from-red-500 to-red-600',
    purple: 'from-purple-500 to-purple-600',
  };

  return (
    <div 
      onClick={onClick}
      className={`group relative bg-gradient-to-br ${isSelected ? 'from-cyan-900 to-cyan-800 border-cyan-500' : 'from-slate-900 to-slate-800 border-cyan-500/20'} rounded-2xl p-6 shadow-xl border-2 transition-all duration-300 hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/10 hover:scale-[1.02] overflow-hidden ${onClick ? 'cursor-pointer' : ''}`}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative flex items-start justify-between mb-4">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colorClasses[color]} shadow-2xl flex items-center justify-center transform group-hover:rotate-3 transition-transform duration-300`}>
          <div className="text-white">
            {iconClasses[icon]}
          </div>
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border ${
            trend.isPositive 
              ? 'bg-green-500/20 border-green-500/30 text-green-400' 
              : 'bg-red-500/20 border-red-500/30 text-red-400'
          } backdrop-blur-sm`}>
            <span className="text-xs font-black">
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </span>
          </div>
        )}
      </div>
      
      <div className="relative">
        <h3 className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-wider">{title}</h3>
        <p className="text-4xl font-black text-white mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{value}</p>
        {subtitle && (
          <p className="text-xs text-slate-500 font-medium">{subtitle}</p>
        )}
      </div>

      {/* Glow effect */}
      <div className="absolute -bottom-1 -right-1 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Click indicator */}
      {onClick && (
        <div className={`absolute bottom-4 right-4 w-6 h-6 bg-cyan-500/20 rounded-full flex items-center justify-center ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`}>
          <TrendingUp className="w-3 h-3 text-cyan-400" />
        </div>
      )}
    </div>
  );
}

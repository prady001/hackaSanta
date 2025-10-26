'use client';

import { Patient } from '@/lib/mockData';
import { AlertCircle, Clock } from 'lucide-react';
import Link from 'next/link';

interface PatientCardProps {
  patient: Patient;
}

const getRiskColor = (risk: string) => {
  switch (risk) {
    case 'urgent':
      return 'border-l-red-600 bg-red-50';
    case 'attention':
      return 'border-l-yellow-500 bg-yellow-50';
    default:
      return 'border-l-green-500 bg-green-50';
  }
};

const getRiskBadge = (risk: string) => {
  switch (risk) {
    case 'urgent':
      return 'bg-red-100 text-red-800 border-red-300';
    case 'attention':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    default:
      return 'bg-green-100 text-green-800 border-green-300';
  }
};

export default function PatientCard({ patient }: PatientCardProps) {
  const riskBg = getRiskColor(patient.risk);
  const badgeColor = getRiskBadge(patient.risk);
  const riskLabel = patient.risk === 'urgent' ? 'Urgente' : patient.risk === 'attention' ? 'Atenção' : 'Estável';

  const borderColorClass = patient.risk === 'urgent' ? 'border-l-red-500' : 
                           patient.risk === 'attention' ? 'border-l-yellow-500' : 
                           'border-l-green-500';

  const glowColor = patient.risk === 'urgent' ? 'from-red-500/20 to-orange-500/20' : 
                     patient.risk === 'attention' ? 'from-yellow-500/20 to-amber-500/20' : 
                     'from-green-500/20 to-emerald-500/20';

  const borderColorClasses = patient.risk === 'urgent' ? 'border-red-500/50' : 
                             patient.risk === 'attention' ? 'border-yellow-500/50' : 
                             'border-green-500/50';

  return (
    <div className={`${borderColorClass} border-l-4 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-slate-900 to-slate-800 ${borderColorClasses} group animate-in fade-in slide-in-from-bottom hover:scale-[1.01] overflow-hidden relative`}>
      {/* Glow effect */}
      <div className={`absolute inset-0 bg-gradient-to-r ${glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
      <div className="relative flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${patient.risk === 'urgent' ? 'from-red-500 to-red-600' : patient.risk === 'attention' ? 'from-yellow-400 to-yellow-500' : 'from-green-500 to-green-600'} flex items-center justify-center text-white font-black text-xl shadow-2xl transform group-hover:rotate-3 transition-transform`}>
            {patient.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h3 className="font-black text-xl text-white mb-1">{patient.name}</h3>
            <p className="text-sm text-slate-400 font-medium">{patient.age} anos • Paciente crônico</p>
          </div>
        </div>
        <span className={`px-4 py-2 rounded-xl text-xs font-black border-2 backdrop-blur-sm ${badgeColor.replace('bg-red-100', 'bg-red-500/20').replace('text-red-800', 'text-red-400').replace('border-red-300', 'border-red-500/50').replace('bg-yellow-100', 'bg-yellow-500/20').replace('text-yellow-800', 'text-yellow-400').replace('border-yellow-300', 'border-yellow-500/50').replace('bg-green-100', 'bg-green-500/20').replace('text-green-800', 'text-green-400').replace('border-green-300', 'border-green-500/50')} shadow-lg`}>
          {riskLabel}
        </span>
      </div>

      <div className={`mb-4 p-4 rounded-xl border-2 bg-gradient-to-r backdrop-blur-sm ${
        patient.risk === 'urgent' ? 'from-red-500/10 to-red-600/10 border-red-500/30' : 
        patient.risk === 'attention' ? 'from-yellow-500/10 to-yellow-600/10 border-yellow-500/30' : 
        'from-green-500/10 to-green-600/10 border-green-500/30'
      }`}>
        <div className="flex items-start gap-3">
          <AlertCircle className={`w-5 h-5 ${patient.risk === 'urgent' ? 'text-red-400' : patient.risk === 'attention' ? 'text-yellow-400' : 'text-green-400'} mt-0.5 flex-shrink-0 animate-pulse`} />
          <p className="text-sm text-slate-300 leading-relaxed font-semibold">{patient.aiInsight}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500 mb-4 bg-slate-900/50 px-3 py-2.5 rounded-xl border border-slate-800">
        <Clock className="w-3.5 h-3.5 text-cyan-400" />
        <span className="font-bold">Última interação: <span className="text-cyan-400">{patient.lastInteraction}</span></span>
      </div>

      <div className="relative flex gap-3">
        <Link
          href={`/paciente/${patient.id}`}
          className="flex-1 px-5 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl text-sm font-black transition-all duration-200 text-center shadow-xl hover:shadow-2xl transform hover:scale-105 border border-cyan-400/50"
        >
          Ver Detalhes
        </Link>
        <button className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-black transition-all whitespace-nowrap border-2 border-slate-700 hover:border-slate-600 shadow-lg">
          Registrar Ação
        </button>
      </div>
    </div>
  );
}


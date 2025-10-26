'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { getPatientById } from '@/lib/mockData';
import WeightChart from '@/components/WeightChart';
import SymptomsChart from '@/components/SymptomsChart';
import ActionModal from '@/components/ActionModal';
import Header from '@/components/Header';
import { Phone, MapPin, Calendar, Clock, AlertCircle, ArrowLeft } from 'lucide-react';

export default function PatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  const patient = getPatientById(params.id as string);

  if (!patient) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-black text-white mb-2">Paciente não encontrado</h2>
          <button 
            onClick={() => router.push('/')}
            className="text-cyan-400 hover:text-cyan-300 font-bold"
          >
            Voltar ao dashboard
          </button>
        </div>
      </div>
    );
  }

  const riskColor = patient.risk === 'urgent' ? 'bg-red-600' : patient.risk === 'attention' ? 'bg-yellow-500' : 'bg-green-600';
  const riskLabel = patient.risk === 'urgent' ? '🔴 ALERTA URGENTE' : patient.risk === 'attention' ? '🟡 ATENÇÃO' : '🟢 ESTÁVEL';

  return (
    <div className="min-h-screen bg-slate-950 relative z-0">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.1),transparent_50%),radial-gradient(circle_at_75%_75%,rgba(139,92,246,0.1),transparent_50%)] pointer-events-none z-0"></div>
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-6 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" />
          <span className="text-sm font-bold">Voltar para Fila de Prioridades</span>
        </button>

        {/* Patient Header */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl shadow-2xl border-2 border-cyan-500/20 p-6 mb-6 backdrop-blur-xl">
          <div className="flex items-start gap-4">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-xl">
                {patient.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-4 border-slate-950 shadow-lg animate-pulse"></div>
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-black text-white mb-2">{patient.name}</h1>
              <p className="text-slate-400 mb-5 font-medium">{patient.age} anos • Paciente Crônico</p>
              
              <div className="flex flex-wrap gap-4 text-sm">
                {patient.contact && (
                  <div className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
                    <Phone className="w-4 h-4 text-cyan-400" />
                    <a href={`tel:${patient.contact?.replace(/\D/g, '')}`} className="hover:underline">{patient.contact}</a>
                  </div>
                )}
                {patient.address && (
                  <div className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span className="hover:underline cursor-pointer">{patient.address}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Alert Box */}
        {patient.risk !== 'stable' && (
          <div className={`${riskColor} text-white p-5 rounded-xl mb-6 shadow-2xl flex items-start gap-4 border-2 border-white/20 animate-pulse`}>
            <div className="flex-shrink-0">
              <AlertCircle className="w-7 h-7" />
            </div>
            <div>
              <div className="font-black text-lg mb-2">{riskLabel}</div>
              <p className="text-sm opacity-95 leading-relaxed">{patient.aiInsight}</p>
            </div>
          </div>
        )}

        {/* Charts */}
        <div className="grid gap-6 mb-6">
          <div className="animate-in fade-in">
            <WeightChart patient={patient} />
          </div>
          <div className="animate-in fade-in" style={{ animationDelay: '100ms' }}>
            <SymptomsChart patient={patient} />
          </div>
        </div>

        {/* Interaction History */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border-2 border-cyan-500/20 shadow-2xl p-6 mb-6 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-cyan-600 to-blue-400 rounded-full"></div>
            <h3 className="font-black text-xl text-white">Histórico de Interações</h3>
          </div>
          <div className="space-y-4">
            {patient.interactions.map((interaction, index) => (
              <div key={index} className="flex gap-4 pb-5 border-b-2 border-slate-800 last:border-0 hover:bg-slate-800/50 p-3 rounded-xl transition-colors">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-white">{interaction.date}</span>
                    <span className="text-xs text-slate-500">{interaction.time}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      interaction.type === 'check-in' ? 'bg-green-500/20 text-green-400' :
                      interaction.type === 'alert' ? 'bg-red-500/20 text-red-400' :
                      'bg-cyan-500/20 text-cyan-400'
                    }`}>
                      {interaction.type === 'check-in' ? 'Check-in' : interaction.type === 'alert' ? 'Alerta' : 'Chat'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300">{interaction.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          {patient.contact && (
            <a
              href={`tel:${patient.contact.replace(/\D/g, '')}`}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transform hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Ligar para Paciente
            </a>
          )}
          <button
            onClick={() => setShowModal(true)}
            className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Registrar Ação
          </button>
        </div>
      </main>

      <ActionModal 
        patientName={patient.name}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}


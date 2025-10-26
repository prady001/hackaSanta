'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import RiskBadge from '@/components/RiskBadge';
import PatientCard from '@/components/PatientCard';
import StatsCard from '@/components/StatsCard';
import TimelineChart from '@/components/TimelineChart';
import RiskDistributionChart from '@/components/RiskDistributionChart';
import SearchBar from '@/components/SearchBar';
import Footer from '@/components/Footer';
import { mockPatients, getUrgentCount, getAttentionCount } from '@/lib/mockData';

type CardType = 'pacientes' | 'alertas' | 'resposta' | 'internacoes' | 'economia' | null;

export default function Home() {
  const [selectedRisk, setSelectedRisk] = useState<'urgent' | 'attention' | 'stable'>('urgent');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCard, setSelectedCard] = useState<CardType>(null);

  const urgentCount = getUrgentCount();
  const attentionCount = getAttentionCount();
  const stableCount = 189;
  const totalPatients = 200;

  const filteredByRisk = mockPatients.filter(p => p.risk === selectedRisk);
  const filteredPatients = filteredByRisk.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const timelineData = [
    { day: 'Seg', alertas: 3 },
    { day: 'Ter', alertas: 5 },
    { day: 'Qua', alertas: 2 },
    { day: 'Qui', alertas: 4 },
    { day: 'Sex', alertas: 6 },
    { day: 'Sáb', alertas: 3 },
  ];

  return (
    <div className="min-h-screen bg-slate-950 relative z-0">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.1),transparent_50%),radial-gradient(circle_at_75%_75%,rgba(139,92,246,0.1),transparent_50%)] pointer-events-none z-0"></div>
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <StatsCard
            title="Pacientes Monitorados"
            value={totalPatients}
            subtitle="Ativos hoje"
            icon="users"
            color="blue"
            trend={{ value: 12, isPositive: true }}
            onClick={() => setSelectedCard(selectedCard === 'pacientes' ? null : 'pacientes')}
            isSelected={selectedCard === 'pacientes'}
          />
          <StatsCard
            title="Alertas Hoje"
            value="11"
            subtitle="3 urgentes, 8 atenção"
            icon="alert"
            color="red"
            onClick={() => setSelectedCard(selectedCard === 'alertas' ? null : 'alertas')}
            isSelected={selectedCard === 'alertas'}
          />
          <StatsCard
            title="Taxa de Resposta"
            value="94%"
            subtitle="Resolvidos em <2h"
            icon="clock"
            color="green"
            trend={{ value: 8, isPositive: true }}
            onClick={() => setSelectedCard(selectedCard === 'resposta' ? null : 'resposta')}
            isSelected={selectedCard === 'resposta'}
          />
          <StatsCard
            title="Internações Evitadas"
            value="~25"
            subtitle="Este mês"
            icon="hospital"
            color="purple"
            trend={{ value: 15, isPositive: true }}
            onClick={() => setSelectedCard(selectedCard === 'internacoes' ? null : 'internacoes')}
            isSelected={selectedCard === 'internacoes'}
          />
          <StatsCard
            title="Economia Estimada"
            value="R$ 525k"
            subtitle="Economia mensal SUS"
            icon="dollar"
            color="green"
            trend={{ value: 22, isPositive: true }}
            onClick={() => setSelectedCard(selectedCard === 'economia' ? null : 'economia')}
            isSelected={selectedCard === 'economia'}
          />
        </div>

        {/* Conditional Content Based on Selected Card */}
        {selectedCard && (
          <div className="mb-8 animate-in fade-in slide-in-from-top">
            <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/30 rounded-2xl p-8 backdrop-blur-xl">
              {selectedCard === 'pacientes' && (
                <div>
                  <h2 className="text-3xl font-black text-white mb-4">📊 Detalhes de Pacientes</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/20">
                      <p className="text-sm text-slate-400 font-bold mb-1">Total de Pacientes</p>
                      <p className="text-3xl font-black text-cyan-400">{totalPatients}</p>
                    </div>
                    <div className="bg-slate-900/50 rounded-xl p-4 border border-red-500/20">
                      <p className="text-sm text-slate-400 font-bold mb-1">Alertas Urgentes</p>
                      <p className="text-3xl font-black text-red-400">{urgentCount}</p>
                    </div>
                    <div className="bg-slate-900/50 rounded-xl p-4 border border-yellow-500/20">
                      <p className="text-sm text-slate-400 font-bold mb-1">Em Atenção</p>
                      <p className="text-3xl font-black text-yellow-400">{attentionCount}</p>
                    </div>
                  </div>
                  <p className="text-slate-300">Visualize e gerencie todos os pacientes monitorados pelo VigIA. Use os filtros abaixo para encontrar pacientes específicos.</p>
                </div>
              )}

              {selectedCard === 'alertas' && (
                <div>
                  <h2 className="text-3xl font-black text-white mb-4">🚨 Alertas do Dia</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-red-500/20 rounded-xl p-4 border border-red-500/30">
                      <p className="text-sm text-red-400 font-bold mb-1">Urgentes</p>
                      <p className="text-3xl font-black text-red-400">{urgentCount}</p>
                      <p className="text-xs text-red-300 mt-2">Requerem ação imediata</p>
                    </div>
                    <div className="bg-yellow-500/20 rounded-xl p-4 border border-yellow-500/30">
                      <p className="text-sm text-yellow-400 font-bold mb-1">Atenção</p>
                      <p className="text-3xl font-black text-yellow-400">{attentionCount}</p>
                      <p className="text-xs text-yellow-300 mt-2">Monitoramento recomendado</p>
                    </div>
                  </div>
                  <p className="text-slate-300">⚠️ A IA detectou <span className="font-black text-cyan-400">11 alertas</span> hoje que precisam da atenção da equipe.</p>
                </div>
              )}

              {selectedCard === 'resposta' && (
                <div>
                  <h2 className="text-3xl font-black text-white mb-4">⏱️ Taxa de Resposta</h2>
                  <div className="bg-green-500/20 rounded-xl p-6 border border-green-500/30 mb-6">
                    <p className="text-5xl font-black text-green-400 mb-2">94%</p>
                    <p className="text-sm text-green-300 font-bold mb-4">Resolvidos em menos de 2 horas</p>
                    <div className="w-full bg-slate-900/50 rounded-full h-3">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                  </div>
                  <p className="text-slate-300">✅ A equipe está respondendo com <span className="font-black text-cyan-400">excelência</span> aos alertas gerados pela IA.</p>
                </div>
              )}

              {selectedCard === 'internacoes' && (
                <div>
                  <h2 className="text-3xl font-black text-white mb-4">🏥 Internações Evitadas</h2>
                  <div className="bg-purple-500/20 rounded-xl p-6 border border-purple-500/30 mb-6">
                    <p className="text-5xl font-black text-purple-400 mb-2">~25</p>
                    <p className="text-sm text-purple-300 font-bold mb-4">Neste mês</p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-black">↑</span>
                      </div>
                      <span className="text-green-400 font-black">15% de aumento vs mês anterior</span>
                    </div>
                  </div>
                  <p className="text-slate-300">💡 Com a detecção precoce, aproximadamente <span className="font-black text-cyan-400">25 internações</span> foram evitadas este mês, economizando recursos críticos.</p>
                </div>
              )}

              {selectedCard === 'economia' && (
                <div>
                  <h2 className="text-3xl font-black text-white mb-4">💰 Economia Estimada</h2>
                  <div className="bg-green-500/20 rounded-xl p-6 border border-green-500/30 mb-6">
                    <p className="text-5xl font-black text-green-400 mb-2">R$ 525.000</p>
                    <p className="text-sm text-green-300 font-bold mb-4">Economia mensal no SUS</p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-black">↑</span>
                      </div>
                      <span className="text-emerald-400 font-black">22% de aumento vs mês anterior</span>
                    </div>
                  </div>
                  <p className="text-slate-300">📊 Com <span className="font-black text-cyan-400">~25 internações evitadas</span> e custo médio de R$ 21.000 por internação, a economia projetada é de R$ 525.000 mensais.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Charts Section - Only show when no card is selected */}
        {!selectedCard && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 animate-in fade-in">
            <TimelineChart data={timelineData} />
            <RiskDistributionChart 
              urgentCount={urgentCount}
              attentionCount={attentionCount}
              stableCount={stableCount}
            />
          </div>
        )}

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-cyan-600 to-blue-400 rounded-full"></div>
            <div>
              <h2 className="text-3xl font-black text-white">Fila de Prioridades</h2>
              <p className="text-sm text-slate-400 font-medium">Pacientes que precisam da sua atenção agora</p>
            </div>
          </div>

          <SearchBar 
            onSearch={setSearchQuery}
            onClear={() => setSearchQuery('')}
          />
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          <RiskBadge 
            count={urgentCount}
            type="urgent"
            isActive={selectedRisk === 'urgent'}
            onClick={() => setSelectedRisk('urgent')}
          />
          <RiskBadge 
            count={attentionCount}
            type="attention"
            isActive={selectedRisk === 'attention'}
            onClick={() => setSelectedRisk('attention')}
          />
          <RiskBadge 
            count={stableCount}
            type="stable"
            isActive={selectedRisk === 'stable'}
            onClick={() => setSelectedRisk('stable')}
          />
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-medium text-slate-400">
            Mostrando <span className="font-bold text-white">{filteredPatients.length}</span> pacientes
          </p>
        </div>

        <div className="space-y-4">
          {filteredPatients.map((patient, index) => (
            <div key={patient.id} style={{ animationDelay: `${index * 100}ms` }}>
              <PatientCard patient={patient} />
            </div>
          ))}
          
          {selectedRisk === 'stable' && (
            <div className="bg-white p-10 rounded-xl border-2 border-green-200 text-center shadow-lg bg-gradient-to-br from-green-50 to-white">
              <div className="text-green-600 mb-4">
                <svg className="w-20 h-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Todos os pacientes estáveis</h3>
              <p className="text-sm text-gray-600">189 pacientes sob monitoramento ativo sem necessidade de intervenção imediata</p>
            </div>
          )}

          {filteredPatients.length === 0 && selectedRisk !== 'stable' && (
            <div className="bg-white p-10 rounded-xl border border-gray-200 text-center shadow-lg">
              <p className="text-gray-500">Nenhum paciente nesta categoria no momento</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}


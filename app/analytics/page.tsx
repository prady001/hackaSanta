'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StatsCard from '@/components/StatsCard';
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ArrowLeft, TrendingUp, DollarSign, Users, Hospital } from 'lucide-react';

export default function AnalyticsPage() {
  const router = useRouter();

  const monthlyData = [
    { month: 'Jan', evitadas: 12, custos: 252 },
    { month: 'Fev', evitadas: 15, custos: 315 },
    { month: 'Mar', evitadas: 18, custos: 378 },
    { month: 'Abr', evitadas: 22, custos: 462 },
    { month: 'Mai', evitadas: 25, custos: 525 },
  ];

  const weeklyDistribution = [
    { dia: 'Segunda', alertas: 14, visitas: 8 },
    { dia: 'Terça', alertas: 12, visitas: 7 },
    { dia: 'Quarta', alertas: 16, visitas: 10 },
    { dia: 'Quinta', alertas: 18, visitas: 9 },
    { dia: 'Sexta', alertas: 22, visitas: 12 },
    { dia: 'Sábado', alertas: 8, visitas: 5 },
    { dia: 'Domingo', alertas: 6, visitas: 3 },
  ];

  const sintomaData = [
    { sintoma: 'Falta de Ar', ocorrencias: 45, percentual: 35 },
    { sintoma: 'Edema', ocorrencias: 38, percentual: 30 },
    { sintoma: 'Cansaço', ocorrencias: 32, percentual: 25 },
    { sintoma: 'Outros', ocorrencias: 13, percentual: 10 },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.1),transparent_50%),radial-gradient(circle_at_75%_75%,rgba(139,92,246,0.1),transparent_50%)] pointer-events-none z-0"></div>
      
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-6 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" />
          <span className="text-sm font-bold">Voltar para Dashboard</span>
        </button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-10 bg-gradient-to-b from-purple-600 to-purple-400 rounded-full"></div>
            <div>
              <h1 className="text-4xl font-black text-white">Analytics Executivo</h1>
              <p className="text-sm text-slate-400 font-medium">Visão estratégica para gestores de saúde</p>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Internações Evitadas"
            value="92"
            subtitle="Total acumulado em 5 meses"
            icon="hospital"
            color="purple"
            trend={{ value: 35, isPositive: true }}
          />
          <StatsCard
            title="Economia Total"
            value="R$ 1.9M"
            subtitle="Economia acumulada"
            icon="dollar"
            color="green"
            trend={{ value: 42, isPositive: true }}
          />
          <StatsCard
            title="Taxa de Adesão"
            value="87%"
            subtitle="Pacientes ativos"
            icon="users"
            color="blue"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="ROI"
            value="450%"
            subtitle="Retorno sobre investimento"
            icon="trend-up"
            color="green"
            trend={{ value: 28, isPositive: true }}
          />
        </div>

        {/* Main Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Internações Evitadas Trend */}
          <div id="impact" className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-6 border-2 border-cyan-500/20 shadow-2xl scroll-mt-8">
            <div className="mb-6">
              <h3 className="font-black text-xl text-white mb-1">Internações Evitadas (Mensal)</h3>
              <p className="text-sm text-slate-400">Crescimento mensal sustentável</p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorEvitadas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} fontWeight={600} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgb(15 23 42)', 
                    border: '2px solid rgb(6 182 212)',
                    borderRadius: '12px',
                    fontSize: '13px',
                    fontWeight: 600,
                    padding: '12px',
                    color: '#f1f5f9'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="evitadas" 
                  stroke="#a855f7" 
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorEvitadas)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Distribuição por Dia da Semana */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-6 border-2 border-cyan-500/20 shadow-2xl">
            <div className="mb-6">
              <h3 className="font-black text-xl text-white mb-1">Distribuição Semanal</h3>
              <p className="text-sm text-slate-400">Alertas vs Visitas por dia</p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="dia" stroke="#94a3b8" fontSize={12} fontWeight={600} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgb(15 23 42)', 
                    border: '2px solid rgb(6 182 212)',
                    borderRadius: '12px',
                    fontSize: '13px',
                    fontWeight: 600,
                    padding: '12px',
                    color: '#f1f5f9'
                  }}
                />
                <Legend />
                <Bar dataKey="alertas" fill="#dc2626" radius={[4, 4, 0, 0]} name="Alertas" />
                <Bar dataKey="visitas" fill="#10b981" radius={[4, 4, 0, 0]} name="Visitas" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Symptom Distribution */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-6 border-2 border-cyan-500/20 shadow-2xl mb-8">
          <div className="mb-6">
            <h3 className="font-black text-xl text-white mb-1">Descompensação por Sintoma</h3>
            <p className="text-sm text-slate-400">Principais sinais de risco detectados pela IA</p>
          </div>
          <div className="space-y-4">
            {sintomaData.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white">{item.sintoma}</span>
                  <span className="text-sm text-slate-400 font-medium">{item.ocorrencias} ocorrências ({item.percentual}%)</span>
                </div>
                <div className="w-full bg-slate-900/50 rounded-full h-4 border border-slate-800">
                  <div 
                    className="h-4 rounded-full bg-gradient-to-r from-red-500 to-red-600 shadow-md"
                    style={{ width: `${item.percentual}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROI Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div id="roi" className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-xl scroll-mt-8">
            <div className="flex items-center gap-3 mb-4">
              <DollarSign className="w-10 h-10" />
              <div>
                <h3 className="font-black text-2xl">ROI de 450%</h3>
                <p className="text-green-100">Para cada R$ 1 investido</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-green-100">Investimento em VigIA:</span>
                <span className="font-black text-xl">R$ 420.000</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-green-100">Economia gerada:</span>
                <span className="font-black text-xl">R$ 1.932.000</span>
              </div>
              <div className="border-t-2 border-green-400 pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="font-black">Retorno líquido:</span>
                  <span className="font-black text-2xl">R$ 1.512.000</span>
                </div>
              </div>
            </div>
          </div>

          <div id="performance" className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-xl scroll-mt-8">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-10 h-10" />
              <div>
                <h3 className="font-black text-2xl">Impacto Mensurável</h3>
                <p className="text-blue-100">Métricas de sucesso</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Pacientes monitorados:</span>
                <span className="font-black text-xl">200</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Tempo médio de resposta:</span>
                <span className="font-black text-xl">47 min</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Taxa de adesão:</span>
                <span className="font-black text-xl">87%</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Patient } from '@/lib/mockData';

interface SymptomsChartProps {
  patient: Patient;
}

export default function SymptomsChart({ patient }: SymptomsChartProps) {
  const data = patient.weightHistory.map((item, index) => ({
    date: `${index + 1}º`,
    cansaço: Math.round(((patient.symptoms.fatigue / 5) * (1 + index * 0.1)) * 10) / 10,
    'falta de ar': Math.round(((patient.symptoms.breathlessness / 5) * (1 + index * 0.15)) * 10) / 10,
  }));

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-4 rounded-2xl border-2 border-cyan-500/20 shadow-xl backdrop-blur-xl">
      <div className="mb-4">
        <h3 className="font-bold text-white">Sintomas</h3>
        <p className="text-xs text-slate-400">Últimos 7 dias - Intensidade (1-5)</p>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis 
            dataKey="date" 
            stroke="#94a3b8"
            fontSize={11}
          />
          <YAxis 
            stroke="#94a3b8"
            fontSize={11}
            domain={[0, 5]}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgb(15 23 42)', 
              border: '2px solid rgb(6 182 212)',
              borderRadius: '12px',
              fontSize: '12px',
              color: '#f1f5f9'
            }}
          />
          <Bar 
            dataKey="cansaço" 
            fill="#f59e0b" 
            radius={[4, 4, 0, 0]}
            name="Cansaço"
          />
          <Bar 
            dataKey="falta de ar" 
            fill="#ef4444" 
            radius={[4, 4, 0, 0]}
            name="Falta de Ar"
          />
        </BarChart>
      </ResponsiveContainer>
      
      <div className="flex gap-4 mt-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span className="text-slate-400 font-bold">Cansaço</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span className="text-slate-400 font-bold">Falta de Ar</span>
        </div>
      </div>
    </div>
  );
}


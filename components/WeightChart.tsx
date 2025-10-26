'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Patient } from '@/lib/mockData';

interface WeightChartProps {
  patient: Patient;
}

export default function WeightChart({ patient }: WeightChartProps) {
  const formattedData = patient.weightHistory.map((item, index) => ({
    ...item,
    date: item.date,
    displayDate: `${index + 1}º dia`
  }));

  const avgWeight = patient.weightHistory.reduce((acc, item) => acc + item.weight, 0) / patient.weightHistory.length;
  const currentWeight = patient.weightHistory[patient.weightHistory.length - 1].weight;
  const weightChange = currentWeight - patient.weightHistory[0].weight;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-4 rounded-2xl border-2 border-cyan-500/20 shadow-xl backdrop-blur-xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-white">Peso (kg)</h3>
          <p className="text-xs text-slate-400">Últimos 7 dias</p>
        </div>
        <div className="text-right">
          <div className="text-lg font-black text-cyan-400">
            {currentWeight.toFixed(1)} kg
          </div>
          <div className={`text-xs font-bold ${weightChange > 0 ? 'text-red-400' : 'text-green-400'}`}>
            {weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)} kg
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={formattedData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis 
            dataKey="displayDate" 
            stroke="#94a3b8"
            fontSize={11}
          />
          <YAxis 
            stroke="#94a3b8"
            fontSize={11}
            domain={['dataMin - 1', 'dataMax + 1']}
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
          <ReferenceLine y={avgWeight} stroke="#f59e0b" strokeDasharray="5 5" />
          <Line 
            type="monotone" 
            dataKey="weight" 
            stroke="#dc2626" 
            strokeWidth={2}
            dot={{ fill: '#dc2626', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
      
      <div className="mt-2 text-xs text-center text-slate-400">
        ⚠️ <span className="text-yellow-400">Linha amarela: peso médio</span> | <span className="text-red-400">Variação indicada em vermelho</span>
      </div>
    </div>
  );
}


'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface RiskDistributionChartProps {
  urgentCount: number;
  attentionCount: number;
  stableCount: number;
}

export default function RiskDistributionChart({ urgentCount, attentionCount, stableCount }: RiskDistributionChartProps) {
  const data = [
    { name: 'Urgentes', value: urgentCount, color: '#dc2626' },
    { name: 'Atenção', value: attentionCount, color: '#f59e0b' },
    { name: 'Estáveis', value: stableCount, color: '#10b981' },
  ];

  const total = urgentCount + attentionCount + stableCount;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-6 border-2 border-cyan-500/20 shadow-2xl backdrop-blur-xl">
      <div className="mb-6">
        <h3 className="font-black text-xl text-white mb-1">Distribuição por Risco</h3>
        <p className="text-sm text-slate-400">Total de pacientes: <span className="font-bold text-cyan-400">{total}</span></p>
      </div>

      <div className="flex items-center gap-6">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: 600,
                padding: '12px'
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="flex flex-col gap-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div 
                className="w-5 h-5 rounded-full shadow-sm border-2 border-white" 
                style={{ backgroundColor: item.color }}
              ></div>
              <div>
                <p className="font-bold text-white">{item.name}</p>
                <p className="text-sm text-slate-400">{item.value} pacientes</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


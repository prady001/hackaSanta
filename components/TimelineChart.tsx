'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface TimelineChartProps {
  data: Array<{ day: string; alertas: number }>;
}

export default function TimelineChart({ data }: TimelineChartProps) {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-6 border-2 border-cyan-500/20 shadow-2xl backdrop-blur-xl">
      <div className="mb-6">
        <h3 className="font-black text-xl text-white mb-1">Alertas na Última Semana</h3>
        <p className="text-sm text-slate-400">Timeline de descompensações detectadas</p>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis 
            dataKey="day" 
            stroke="#94a3b8"
            fontSize={12}
            fontWeight={600}
          />
          <YAxis 
            stroke="#94a3b8"
            fontSize={12}
          />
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
            cursor={{ stroke: '#06b6d4', strokeWidth: 2 }}
          />
          <Line 
            type="monotone" 
            dataKey="alertas" 
            stroke="#dc2626" 
            strokeWidth={3}
            dot={{ fill: '#dc2626', r: 5, strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 7, stroke: '#dc2626', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
      
      <div className="mt-4 flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-red-500"></div>
          <span className="text-slate-400 font-bold">Descompensações detectadas</span>
        </div>
        <div className="text-slate-700">|</div>
        <div className="text-slate-400">
          Total da semana: <span className="font-black text-cyan-400">{data.reduce((acc, d) => acc + d.alertas, 0)} alertas</span>
        </div>
      </div>
    </div>
  );
}


'use client';

interface RiskBadgeProps {
  count: number;
  type: 'urgent' | 'attention' | 'stable';
  isActive: boolean;
  onClick: () => void;
}

const getStyles = (type: string, isActive: boolean) => {
  const base = 'px-4 py-2 rounded-lg font-semibold transition-all duration-200';
  
  if (isActive) {
    switch (type) {
      case 'urgent':
        return `${base} bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-xl border-2 border-red-400/50`;
      case 'attention':
        return `${base} bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-xl border-2 border-yellow-400/50`;
      case 'stable':
        return `${base} bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-xl border-2 border-green-400/50`;
    }
  }
  
  switch (type) {
    case 'urgent':
      return `${base} bg-red-500/20 text-red-400 hover:bg-red-500/30 border-2 border-red-500/30 hover:border-red-500/50`;
    case 'attention':
      return `${base} bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 border-2 border-yellow-500/30 hover:border-yellow-500/50`;
    case 'stable':
      return `${base} bg-green-500/20 text-green-400 hover:bg-green-500/30 border-2 border-green-500/30 hover:border-green-500/50`;
  }
};

export default function RiskBadge({ count, type, isActive, onClick }: RiskBadgeProps) {
  const styles = getStyles(type, isActive);
  const emoji = type === 'urgent' ? '🔴' : type === 'attention' ? '🟡' : '🟢';
  const label = type === 'urgent' ? 'URGENTE' : type === 'attention' ? 'ATENÇÃO' : 'ESTÁVEIS';

  return (
    <button onClick={onClick} className={`${styles} transform hover:scale-105 transition-all duration-200`}>
      <span className="mr-2 text-xl">{emoji}</span>
      <span className="text-sm font-bold">{label}</span>
      <span className="ml-2 px-2.5 py-1 rounded-full bg-white/40 text-sm font-bold">({count})</span>
    </button>
  );
}


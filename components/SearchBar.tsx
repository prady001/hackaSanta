'use client';

import { Search, Filter, X } from 'lucide-react';
import { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onClear: () => void;
}

export default function SearchBar({ onSearch, onClear }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
  };

  const handleClear = () => {
    setSearchQuery('');
    onClear();
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-4 border-2 border-cyan-500/20 shadow-2xl backdrop-blur-xl mb-6">
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Buscar paciente por nome..."
            className="w-full pl-10 pr-10 py-3 bg-slate-900/50 border-2 border-cyan-500/30 rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 font-medium text-white placeholder:text-slate-500"
          />
          {searchQuery && (
            <button
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-4 py-3 rounded-xl border-2 transition-all flex items-center gap-2 ${
            showFilters 
              ? 'bg-cyan-600 text-white border-cyan-500 shadow-xl' 
              : 'bg-slate-900/50 text-slate-300 border-cyan-500/30 hover:border-cyan-500/50'
          }`}
        >
          <Filter className="w-5 h-5" />
          <span className="font-bold">Filtros</span>
        </button>
      </div>

      {showFilters && (
        <div className="mt-4 pt-4 border-t-2 border-cyan-500/20 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-bold text-cyan-400 mb-2">Idade</label>
            <select className="w-full px-3 py-2 bg-slate-900/50 border-2 border-cyan-500/30 rounded-xl focus:outline-none focus:border-cyan-500 font-medium text-white">
              <option>Todas as idades</option>
              <option>60-70 anos</option>
              <option>70-80 anos</option>
              <option>80+ anos</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-cyan-400 mb-2">Última Interação</label>
            <select className="w-full px-3 py-2 bg-slate-900/50 border-2 border-cyan-500/30 rounded-xl focus:outline-none focus:border-cyan-500 font-medium text-white">
              <option>Todos</option>
              <option>Hoje</option>
              <option>Últimos 3 dias</option>
              <option>Última semana</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-cyan-400 mb-2">Ordenar por</label>
            <select className="w-full px-3 py-2 bg-slate-900/50 border-2 border-cyan-500/30 rounded-xl focus:outline-none focus:border-cyan-500 font-medium text-white">
              <option>Mais críticos</option>
              <option>Mais recentes</option>
              <option>Alfabética</option>
              <option>Menos recentes</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}


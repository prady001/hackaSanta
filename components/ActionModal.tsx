'use client';

import { X, Phone, Calendar, Hospital } from 'lucide-react';

interface ActionModalProps {
  patientName: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ActionModal({ patientName, isOpen, onClose }: ActionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl shadow-2xl max-w-md w-full animate-in fade-in zoom-in-95 border-2 border-cyan-500/30">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-white">Registrar Ação</h2>
            <button 
              onClick={onClose}
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-400">Para: <span className="font-bold text-white">{patientName}</span></p>
          </div>

          <div className="space-y-3 mb-6">
            <button className="w-full flex items-center gap-3 p-4 bg-slate-800/50 border-2 border-cyan-500/30 rounded-xl hover:border-cyan-500 hover:bg-cyan-500/10 transition-colors text-left">
              <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center border border-cyan-500/30">
                <Phone className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="font-bold text-white">Liguei e orientei o paciente</p>
                <p className="text-xs text-slate-400">Telefone</p>
              </div>
            </button>

            <button className="w-full flex items-center gap-3 p-4 bg-slate-800/50 border-2 border-green-500/30 rounded-xl hover:border-green-500 hover:bg-green-500/10 transition-colors text-left">
              <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
                <Calendar className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="font-bold text-white">Agendei visita domiciliar</p>
                <p className="text-xs text-slate-400">Visita</p>
              </div>
            </button>

            <button className="w-full flex items-center gap-3 p-4 bg-slate-800/50 border-2 border-red-500/30 rounded-xl hover:border-red-500 hover:bg-red-500/10 transition-colors text-left">
              <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center border border-red-500/30">
                <Hospital className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <p className="font-bold text-white">Encaminhei para a UBS/Emergência</p>
                <p className="text-xs text-slate-400">Encaminhamento</p>
              </div>
            </button>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-bold text-cyan-400 mb-2">Adicionar nota (opcional)</label>
            <textarea 
              className="w-full px-3 py-2 bg-slate-900/50 border-2 border-cyan-500/30 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-white placeholder:text-slate-500"
              rows={3}
              placeholder="Descreva brevemente a ação tomada..."
            />
          </div>

          <button 
            className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-black transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 border-2 border-cyan-500/50"
            onClick={onClose}
          >
            ✓ Resolver Alerta
          </button>
        </div>
      </div>
    </div>
  );
}


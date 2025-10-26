'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PatientCard from '@/components/PatientCard';
import { mockPatients } from '@/lib/mockData';
import { ArrowLeft, Users, Filter } from 'lucide-react';

export default function AllPatientsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-950 relative z-0">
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
            <div className="w-1 h-8 bg-gradient-to-b from-cyan-600 to-blue-400 rounded-full"></div>
            <div>
              <h1 className="text-4xl font-black text-white">Todos os Pacientes</h1>
              <p className="text-sm text-slate-400 font-medium">Gerencie todos os pacientes monitorados</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-2xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-blue-400" />
              <div>
                <p className="text-2xl font-black text-white">{mockPatients.length}</p>
                <p className="text-xs text-blue-400 font-bold">Pacientes com alertas</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 border border-red-500/30 rounded-2xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <Filter className="w-8 h-8 text-red-400" />
              <div>
                <p className="text-2xl font-black text-white">
                  {mockPatients.filter(p => p.risk === 'urgent').length}
                </p>
                <p className="text-xs text-red-400 font-bold">Pacientes urgentes</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border border-yellow-500/30 rounded-2xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <Filter className="w-8 h-8 text-yellow-400" />
              <div>
                <p className="text-2xl font-black text-white">
                  {mockPatients.filter(p => p.risk === 'attention').length}
                </p>
                <p className="text-xs text-yellow-400 font-bold">Em atenção</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-black text-white">Lista de Pacientes</h2>
          <button className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 rounded-xl border border-cyan-500/50 font-bold transition-all">
            Filtros
          </button>
        </div>

        <div className="space-y-4">
          {mockPatients.map((patient, index) => (
            <div key={patient.id} style={{ animationDelay: `${index * 50}ms` }}>
              <PatientCard patient={patient} />
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}


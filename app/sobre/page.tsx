'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowLeft, Info, AlertTriangle, FlaskConical, Code, Zap } from 'lucide-react';

export default function SobrePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-950 relative z-0">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.1),transparent_50%),radial-gradient(circle_at_75%_75%,rgba(139,92,246,0.1),transparent_50%)] pointer-events-none z-0"></div>
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" />
          <span className="text-sm font-bold">Voltar para Dashboard</span>
        </button>

        <div className="space-y-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <Info className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-black text-white mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Sobre o VigIA
            </h1>
            <p className="text-lg text-slate-400 font-medium">
              Inteligência Artificial para Monitoramento de Pacientes Crônicos
            </p>
          </div>

          {/* Disclaimer Box */}
          <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 border-2 border-amber-500/30 rounded-2xl p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-8 h-8 text-amber-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-black text-white mb-3">⚠️ Demonstração de Conceito</h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Este dashboard é uma <strong className="text-white">demonstração de conceito</strong> desenvolvida para o hackathon da Santa Casa. 
                  Seu único objetivo é <strong className="text-white">visualizar e tangibilizar nossa proposta</strong> de solução para monitoramento 
                  inteligente de pacientes crônicos.
                </p>
                <div className="bg-slate-900/50 rounded-xl p-4 border border-amber-500/20">
                  <p className="text-sm text-slate-300 font-semibold mb-2">📌 Importante:</p>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span><strong className="text-white">Todos os dados são mockados</strong> - pacientes, alertas e métricas são fictícios</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span><strong className="text-white">Casos de uso não foram estabelecidos</strong> - interface e fluxos são protótipos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span><strong className="text-white">Objetivo: tangibilizar a ideia</strong> no menor produto visual possível</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Concept Explanation */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border-2 border-cyan-500/20 shadow-xl p-8 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-6">
              <FlaskConical className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-black text-white">A Ideia</h2>
            </div>
            <div className="space-y-4 text-slate-300">
              <p className="leading-relaxed">
                O <strong className="text-cyan-400">VigIA</strong> é uma plataforma de monitoramento inteligente que utiliza 
                <strong className="text-white"> inteligência artificial via WhatsApp</strong> para acompanhar pacientes crônicos 
                (especialmente insuficiência cardíaca) e detectar sinais de descompensação de forma precoce.
              </p>
              <p className="leading-relaxed">
                A ideia central é <strong className="text-white">transformar check-ins rotineiros em insights acionáveis</strong> para 
                agentes de saúde, permitindo intervenções preventivas que reduzem internações e custos para o SUS.
              </p>
            </div>
          </div>

          {/* How it Works */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border-2 border-cyan-500/20 shadow-xl p-8 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-black text-white">Como Funciona (Conceito)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/30 rounded-xl p-6 backdrop-blur-xl">
                <div className="text-4xl mb-4">1️⃣</div>
                <h3 className="text-xl font-black text-white mb-2">Paciente Interage</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Bot conversacional no WhatsApp coleta sintomas, peso e histórico via mensagens naturais
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-500/30 rounded-xl p-6 backdrop-blur-xl">
                <div className="text-4xl mb-4">2️⃣</div>
                <h3 className="text-xl font-black text-white mb-2">IA Analisa</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Modelos de IA processam dados em tempo real e geram alertas inteligentes com scores de risco
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-2 border-green-500/30 rounded-xl p-6 backdrop-blur-xl">
                <div className="text-4xl mb-4">3️⃣</div>
                <h3 className="text-xl font-black text-white mb-2">Equipe Atua</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  ACS e enfermeiros recebem alertas priorizados e tomam ações preventivas antes de complicações
                </p>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border-2 border-cyan-500/20 shadow-xl p-8 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-6">
              <Code className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-black text-white">Tecnologias Utilizadas</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/20 text-center">
                <p className="text-sm text-slate-400 mb-2">Frontend</p>
                <p className="font-black text-white">Next.js 14</p>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/20 text-center">
                <p className="text-sm text-slate-400 mb-2">Styling</p>
                <p className="font-black text-white">Tailwind CSS</p>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/20 text-center">
                <p className="text-sm text-slate-400 mb-2">Charts</p>
                <p className="font-black text-white">Recharts</p>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/20 text-center">
                <p className="text-sm text-slate-400 mb-2">Icons</p>
                <p className="font-black text-white">Lucide</p>
              </div>
            </div>
          </div>

          {/* Hackathon Context */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border-2 border-cyan-500/20 shadow-xl p-8 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <Code className="w-8 h-8 text-cyan-400" />
              <h2 className="text-2xl font-black text-white">Hackathon Context</h2>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              Este protótipo foi desenvolvido para o <strong className="text-white">Hackathon da Santa Casa</strong> em São Paulo, 
              com o objetivo de apresentar uma solução inovadora para monitoramento de pacientes crônicos no SUS.
            </p>
            <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/20">
              <p className="text-sm text-slate-400 mb-2 font-bold">🎯 Objetivo da Demonstração</p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Demonstrar o potencial de <strong className="text-white">IA aplicada à saúde pública</strong> para reduzir custos, 
                melhorar qualidade de vida dos pacientes e otimizar recursos do SUS através de intervenções preventivas.
              </p>
            </div>
          </div>

          {/* Back Button */}
          <div className="text-center">
            <button
              onClick={() => router.push('/')}
              className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-black transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 border-2 border-cyan-500/50"
            >
              Voltar para o Dashboard
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


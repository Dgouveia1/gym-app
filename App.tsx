import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PhoneFrame } from './components/PhoneFrame';
import { Instagram, Mail, ChevronRight, CheckCircle2, Zap, Users, TrendingUp, Smartphone } from 'lucide-react';

export default function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-slate-900 text-white selection:bg-pink-500 selection:text-white overflow-x-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-pink-600/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-10 lg:py-16 grid lg:grid-cols-2 gap-12 items-center min-h-screen">
        
        {/* Left Side: Sales Pitch */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 border border-slate-700 rounded-full px-4 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
            </span>
            <span className="text-sm font-medium text-slate-300">Disponível para projetos</span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight leading-tight">
            Sua Academia em <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
              Outro Nível
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
            Desenvolvo experiências digitais fluidas e de alta performance. 
            Transforme a relação com seus alunos através de um app exclusivo que valoriza sua marca.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://instagram.com/dgouveia.dev" 
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-center space-x-3 bg-pink-600 hover:bg-pink-500 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-[0_0_20px_-5px_rgba(236,72,153,0.5)] hover:shadow-[0_0_30px_-5px_rgba(236,72,153,0.7)]"
            >
              <Instagram className="w-5 h-5" />
              <span>@dgouveia.dev</span>
              <ChevronRight className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="mailto:contact@dgouveia.dev"
              className="flex items-center justify-center space-x-3 bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-semibold transition-all border border-slate-700"
            >
              <Mail className="w-5 h-5" />
              <span>Solicitar Orçamento</span>
            </a>
          </div>

          {/* Business Benefits Section */}
          <div className="pt-8 border-t border-slate-800">
            <h3 className="text-white font-semibold mb-6">Por que investir em um App Próprio?</h3>
            <div className="grid grid-cols-1 gap-6">
              
              <div className="flex items-start space-x-4 group">
                <div className="p-3 bg-slate-800/80 rounded-xl text-pink-500 group-hover:bg-pink-500/10 group-hover:scale-110 transition-all duration-300">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Fidelização e Retenção</h4>
                  <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                    Sistemas de gamificação, streaks (dias seguidos) e níveis mantêm o aluno motivado e engajado, reduzindo drasticamente a taxa de cancelamento.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="p-3 bg-slate-800/80 rounded-xl text-purple-500 group-hover:bg-purple-500/10 group-hover:scale-110 transition-all duration-300">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Valor Percebido da Marca</h4>
                  <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                    Um aplicativo rápido e moderno justifica mensalidades premium e diferencia sua academia dos concorrentes que usam planilhas ou apps genéricos.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="p-3 bg-slate-800/80 rounded-xl text-blue-500 group-hover:bg-blue-500/10 group-hover:scale-110 transition-all duration-300">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Experiência do Usuário (UX)</h4>
                  <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                    Animações fluidas (60fps) e navegação intuitiva. O aluno acessa treinos, dietas e aulas em segundos, sem travamentos.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Right Side: The Phone Demo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
          className="relative flex justify-center items-center h-full"
        >
            <div className="relative sticky top-20">
                {/* Glow behind phone */}
                <div className="absolute inset-0 bg-gradient-to-tr from-pink-600 to-purple-600 blur-[60px] opacity-40 rounded-[60px] transform scale-95" />
                <PhoneFrame />
                
                {/* Floating Badge */}
                <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute -right-8 top-32 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl max-w-[180px] hidden xl:block"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-green-400">Demo Interativa</span>
                    </div>
                    <p className="text-xs text-slate-200">Interaja com o celular para ver as animações em tempo real!</p>
                </motion.div>
            </div>
        </motion.div>

      </div>
    </div>
  );
}
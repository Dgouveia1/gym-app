import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Bell, Calendar, ChevronRight } from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    },
    exit: { opacity: 0, x: -20 }
  };

  const item: Variants = {
    hidden: { y: 30, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 200, damping: 20 } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      exit="exit"
      className="h-full w-full bg-gray-50 flex flex-col px-6 pt-16 pb-24 overflow-y-auto no-scrollbar"
    >
      {/* Header */}
      <motion.div variants={item} className="flex justify-between items-start mb-8">
        <div>
          <p className="text-pink-500 font-handwriting text-lg italic">Bem-vinda de volta,</p>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold text-gray-900">Davi!</h1>
            <motion.span 
              animate={{ rotate: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
              className="text-2xl"
            >
              ✨
            </motion.span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold border-2 border-white shadow-sm">
          DA
        </div>
      </motion.div>

      {/* Summer Challenge Card */}
      <motion.div 
        variants={item}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-gradient-to-r from-pink-600 to-purple-600 rounded-3xl p-6 text-white shadow-xl shadow-pink-600/20 mb-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
        <span className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold mb-3">NOVIDADE</span>
        <h2 className="text-2xl font-bold mb-1">Desafio de Verão ☀️</h2>
        <p className="text-white/80 text-sm mb-4">Participe agora!</p>
      </motion.div>

      {/* Important Notices */}
      <motion.div variants={item} className="mb-8">
        <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-pink-500 rounded-full" />
            <h3 className="font-bold text-lg text-gray-800">Avisos Importantes 📢</h3>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-4 items-start">
            <div className="bg-white rounded-xl p-2 shadow-sm shrink-0">
                <Calendar className="w-6 h-6 text-amber-500" />
            </div>
            <div>
                <h4 className="font-bold text-amber-900 text-sm mb-1">Horário de Feriado</h4>
                <p className="text-amber-800/70 text-xs leading-relaxed">
                    Neste feriado (15/11), funcionaremos das 09h às 13h. Programe seu treino!
                </p>
            </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={item} className="grid grid-cols-2 gap-4 mb-8">
         <div className="bg-gray-900 rounded-3xl p-5 text-white shadow-lg relative overflow-hidden col-span-2">
            <div className="absolute right-0 top-0 w-24 h-24 bg-pink-600/30 blur-2xl rounded-full" />
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">TREINOS CONCLUÍDOS</p>
            <h2 className="text-4xl font-bold">21 treinos</h2>
         </div>
      </motion.div>

      {/* Quick Access */}
      <motion.div variants={item}>
        <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-pink-500 rounded-full" />
            <h3 className="font-bold text-lg text-gray-800">Acesso Rápido</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-pink-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 border border-pink-100">
                 <span className="text-2xl">💪</span>
                 <span className="font-bold text-pink-900 text-sm">Treinar</span>
            </div>
            <div className="bg-purple-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 border border-purple-100">
                 <span className="text-2xl">🎬</span>
                 <span className="font-bold text-purple-900 text-sm">Aulas</span>
            </div>
        </div>
      </motion.div>

    </motion.div>
  );
};
import React from 'react';
import { motion } from 'framer-motion';
import { Search, Play, ArrowLeft } from 'lucide-react';

interface WorkoutsScreenProps {
    onStartWorkout: () => void;
}

export const WorkoutsScreen: React.FC<WorkoutsScreenProps> = ({ onStartWorkout }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    },
    exit: { opacity: 0, x: -20 }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      exit="exit"
      className="h-full w-full bg-gray-50 flex flex-col px-6 pt-16 pb-24 overflow-y-auto no-scrollbar"
    >
        <motion.div variants={item} className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-pink-600 rounded-full" />
                <h1 className="text-2xl font-bold text-gray-900">Meus Treinos</h1>
            </div>
            <button className="p-2 bg-gray-100 rounded-full text-gray-400">
                <ArrowLeft size={20} className="rotate-180" />
            </button>
        </motion.div>

        {/* Search */}
        <motion.div variants={item} className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
                type="text" 
                placeholder="Buscar treino..." 
                className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-pink-500 shadow-sm"
            />
        </motion.div>

        {/* Cards */}
        <motion.div 
            variants={item}
            onClick={onStartWorkout}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white rounded-3xl p-5 shadow-lg border border-gray-100 mb-4 relative overflow-hidden group cursor-pointer"
        >
             <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-pink-500" />
             <div className="flex justify-between items-center">
                <div>
                    <h3 className="font-bold text-xl text-gray-900 group-hover:text-pink-600 transition-colors">Treino Teste</h3>
                    <p className="text-gray-400 text-sm mb-4">Sem descrição</p>
                    <div className="flex gap-2">
                        <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold">4 exercícios</span>
                        <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold">Iniciante</span>
                    </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-lg shadow-pink-600/30">
                    <Play size={16} fill="currentColor" />
                </div>
             </div>
        </motion.div>

        {[1, 2, 3].map((i) => (
             <motion.div 
                key={i}
                variants={item}
                className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-4 opacity-60"
            >
                 <div className="flex justify-between items-center">
                    <div>
                        <h3 className="font-bold text-lg text-gray-900">Treino {String.fromCharCode(65 + i)}</h3>
                        <p className="text-gray-400 text-sm">Carregando...</p>
                    </div>
                 </div>
            </motion.div>
        ))}

    </motion.div>
  );
};
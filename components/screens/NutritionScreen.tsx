import React from 'react';
import { motion } from 'framer-motion';

export const NutritionScreen: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  
  const item = {
    hidden: { x: -20, opacity: 0 },
    show: { x: 0, opacity: 1 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="h-full w-full bg-white flex flex-col px-6 pt-16 pb-24 overflow-y-auto no-scrollbar"
    >
        <motion.div variants={item} className="flex items-center gap-2 mb-8">
            <div className="w-1 h-6 bg-green-500 rounded-full" />
            <h1 className="text-2xl font-bold text-gray-900">Alimentação</h1>
        </motion.div>

        {/* Meal Cards */}
        <motion.div variants={item} className="bg-green-50/50 rounded-3xl p-6 mb-4 border border-green-100">
            <div className="flex justify-between mb-4">
                <h3 className="font-bold text-green-900">Café da manhã</h3>
                <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">08:00</span>
            </div>
            
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <div className="text-xl">🍞</div>
                    <div>
                        <p className="font-bold text-gray-800 text-sm">Pão</p>
                        <p className="text-xs text-gray-500">1 fatia</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-xl">☕</div>
                    <div>
                        <p className="font-bold text-gray-800 text-sm">Café com leite</p>
                        <p className="text-xs text-gray-500">1 xícara</p>
                    </div>
                </div>
            </div>
        </motion.div>

        <motion.div variants={item} className="bg-white rounded-3xl p-6 mb-4 border border-gray-100 shadow-lg shadow-gray-200/50">
            <div className="flex justify-between mb-4">
                <h3 className="font-bold text-gray-900">Almoço</h3>
                <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-full">13:00</span>
            </div>
            
             <div className="flex items-center gap-3">
                <div className="text-xl">🥗</div>
                <div>
                    <p className="font-bold text-gray-800 text-sm">Arroz, feijão e batata</p>
                    <p className="text-xs text-gray-500">A vontade</p>
                </div>
            </div>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-auto text-center p-4 bg-blue-50 rounded-xl text-blue-500 text-xs font-bold flex items-center justify-center gap-2"
        >
             💧 Não esqueça de beber água!
        </motion.div>
    </motion.div>
  );
};
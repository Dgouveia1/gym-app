import React from 'react';
import { motion } from 'framer-motion';
import { Settings, BarChart, Calendar } from 'lucide-react';
import { BarChart as ReChart, Bar, Cell, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Start', weight: 85 },
  { name: 'Now', weight: 80 },
  { name: 'Goal', weight: 85 },
];

export const ProfileScreen: React.FC = () => {
    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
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
      className="h-full w-full bg-gray-50 flex flex-col pt-12 pb-24 overflow-y-auto no-scrollbar"
    >
        {/* Header Profile */}
        <div className="flex flex-col items-center mb-8 relative px-6">
            <div className="absolute top-0 right-6 text-gray-400"><Settings className="w-6 h-6" /></div>
            
            <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 p-[3px] mb-4 relative"
            >
                <div className="w-full h-full bg-white rounded-full p-1">
                    <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center font-bold text-2xl text-gray-500">
                        DG
                    </div>
                </div>
                <div className="absolute top-0 right-0 bg-yellow-400 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center font-bold text-xs text-yellow-900">
                    1
                </div>
            </motion.div>

            <h1 className="text-2xl font-bold text-gray-900">Davi Gouveia</h1>
            <div className="bg-gray-200 text-gray-600 text-xs font-bold px-3 py-1 rounded-full mt-2 mb-4">INICIANTE</div>

            {/* XP Bar */}
            <div className="w-full max-w-[200px] h-2 bg-gray-200 rounded-full overflow-hidden mb-1">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "30%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-pink-600"
                />
            </div>
            <p className="text-xs text-gray-400">3 / 10 treinos para subir de nível</p>
        </div>

        {/* Quick Stats */}
        <motion.div variants={item} className="grid grid-cols-2 gap-4 px-6 mb-8">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
                <h3 className="text-3xl font-bold text-pink-600">3</h3>
                <p className="text-xs text-gray-400 font-bold uppercase">Treinos Totais</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
                <h3 className="text-3xl font-bold text-pink-600">1</h3>
                <p className="text-xs text-gray-400 font-bold uppercase">Dias Seguidos 🔥</p>
            </div>
        </motion.div>

        {/* Frequency */}
        <motion.div variants={item} className="px-6 mb-8">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Calendar size={18} className="text-pink-600" /> Sua Frequência
            </h3>
            <div className="flex justify-between">
                {['D','S','T','Q','Q','S','S'].map((day, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2">
                         <span className="text-xs text-gray-400 font-bold">{day}</span>
                         <div className={`w-8 h-8 rounded-full flex items-center justify-center ${idx === 3 ? 'bg-green-100 text-green-600' : 'bg-gray-200'}`}>
                            {idx === 3 && <div className="w-2 h-2 bg-green-500 rounded-full" />}
                         </div>
                    </div>
                ))}
            </div>
        </motion.div>

        {/* Evolution */}
        <motion.div variants={item} className="px-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BarChart size={18} className="text-pink-600" /> Minha Evolução
            </h3>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <div className="flex justify-between mb-6">
                    <div>
                        <p className="text-xs text-gray-400 font-bold uppercase">Peso</p>
                        <p className="text-xl font-bold text-gray-900">85 kg</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 font-bold uppercase">IMC</p>
                        <p className="text-xl font-bold text-pink-500">27.8</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 font-bold uppercase">Cintura</p>
                        <p className="text-xl font-bold text-gray-900">-</p>
                    </div>
                </div>

                <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <ReChart data={data}>
                             <Bar dataKey="weight" radius={[4, 4, 0, 0]}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 1 ? '#ec4899' : '#e5e7eb'} />
                                ))}
                            </Bar>
                        </ReChart>
                    </ResponsiveContainer>
                </div>
                <p className="text-xs font-bold text-gray-300 uppercase mt-2">Histórico de peso</p>
            </div>
        </motion.div>

    </motion.div>
  );
};
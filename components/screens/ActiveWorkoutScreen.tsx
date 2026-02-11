import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Pause } from 'lucide-react';

interface ActiveWorkoutScreenProps {
    onBack: () => void;
}

export const ActiveWorkoutScreen: React.FC<ActiveWorkoutScreenProps> = ({ onBack }) => {
  const [step, setStep] = useState(0); // 0: Exercise, 1: Rest
  const [timer, setTimer] = useState(60);
  const [currentSet, setCurrentSet] = useState(1);
  const totalSets = 3;

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (step === 1 && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (step === 1 && timer === 0) {
       setStep(0);
       setTimer(60);
       if (currentSet < totalSets) setCurrentSet(c => c + 1);
       else onBack();
    }
    return () => clearInterval(interval);
  }, [step, timer, currentSet, totalSets, onBack]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="h-full w-full bg-black text-white flex flex-col relative"
    >
        {/* Header */}
        <div className="flex items-center justify-between p-6">
            <button onClick={onBack}><X className="text-white w-6 h-6" /></button>
            <h2 className="font-bold text-lg">Abdominal Supra</h2>
            <div className="w-6" />
        </div>

        {/* Carousel/Visualizer */}
        <div className="h-64 w-full bg-gray-900 flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center">
                 <h1 className="text-6xl font-bold text-white/5 select-none">Exercicio</h1>
             </div>
             {/* Pagination Dots */}
             <div className="absolute bottom-4 flex gap-2">
                 <div className="w-2 h-2 rounded-full bg-white" />
                 <div className="w-2 h-2 rounded-full bg-white/30" />
                 <div className="w-2 h-2 rounded-full bg-white/30" />
             </div>
        </div>

        {/* Content Card */}
        <motion.div 
            layout
            className="flex-1 bg-white rounded-t-[40px] text-gray-900 p-8 flex flex-col items-center relative"
        >
             <AnimatePresence mode="wait">
                 {step === 0 ? (
                    <motion.div 
                        key="exercise"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="w-full flex flex-col items-center"
                    >
                         <div className="text-center mb-6">
                            <h3 className="font-bold text-2xl mb-1">3 Séries de 12 reps •</h3>
                            <p className="text-gray-500 font-medium">Descanso: 60s</p>
                         </div>
                         
                         <div className="flex gap-2 mb-6">
                            {[1, 2, 3].map(s => (
                                <div key={s} className={`w-3 h-3 rounded-full ${s <= currentSet ? 'bg-pink-600' : 'bg-gray-200'}`} />
                            ))}
                         </div>

                         <div className="mb-8 font-bold text-pink-600 text-lg">Série {currentSet} de {totalSets}</div>

                         <div className="grid grid-cols-2 gap-4 w-full mb-8">
                             <div className="bg-gray-50 rounded-2xl p-4 text-center border border-gray-100">
                                 <p className="text-xs text-gray-400 font-bold uppercase mb-2">Carga (kg)</p>
                                 <p className="text-3xl font-bold text-pink-600">0</p>
                             </div>
                             <div className="bg-gray-50 rounded-2xl p-4 text-center border border-gray-100">
                                 <p className="text-xs text-gray-400 font-bold uppercase mb-2">Repetições</p>
                                 <p className="text-3xl font-bold text-pink-600">12</p>
                             </div>
                         </div>

                         <motion.button 
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setStep(1)}
                            className="w-full bg-pink-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-pink-600/30"
                         >
                             CONCLUIR SÉRIE
                         </motion.button>
                    </motion.div>
                 ) : (
                    <motion.div 
                        key="rest"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="w-full flex flex-col items-center justify-center h-full pb-10"
                    >
                        {/* Timer Circle */}
                        <div className="relative w-48 h-48 flex items-center justify-center mb-8">
                            <svg className="w-full h-full -rotate-90">
                                <circle cx="96" cy="96" r="88" stroke="#f3f4f6" strokeWidth="12" fill="none" />
                                <motion.circle 
                                    cx="96" cy="96" r="88" 
                                    stroke="#ec4899" 
                                    strokeWidth="12" 
                                    fill="none" 
                                    strokeLinecap="round"
                                    initial={{ pathLength: 1 }}
                                    animate={{ pathLength: timer / 60 }}
                                    transition={{ duration: 1, ease: "linear" }}
                                />
                            </svg>
                            <div className="absolute text-center">
                                <span className="text-6xl font-bold text-gray-900">{timer}</span>
                            </div>
                        </div>

                        <div className="text-gray-500 font-bold mb-8 animate-pulse">Descanso</div>

                        <motion.button 
                            whileTap={{ scale: 0.95 }}
                            onClick={() => { setStep(0); setTimer(60); if (currentSet < totalSets) setCurrentSet(c => c + 1); else onBack(); }}
                            className="bg-gray-100 text-gray-600 font-bold py-3 px-8 rounded-full"
                        >
                             Pular Descanso
                        </motion.button>
                    </motion.div>
                 )}
             </AnimatePresence>
        </motion.div>
    </motion.div>
  );
};
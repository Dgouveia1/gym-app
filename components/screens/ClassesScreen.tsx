import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export const ClassesScreen: React.FC = () => {
    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };
    
    const item = {
        hidden: { scale: 0.9, opacity: 0 },
        show: { scale: 1, opacity: 1 }
    };

    const videos = [
        { title: "LEVANTAMENTO TERRA", img: "https://picsum.photos/400/250?random=1" },
        { title: "AERODANCE", img: "https://picsum.photos/400/250?random=2" },
        { title: "YOGA MORNING", img: "https://picsum.photos/400/250?random=3" }
    ];

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="h-full w-full bg-white flex flex-col pt-12 pb-24 overflow-y-auto no-scrollbar"
    >
        {/* Banner */}
        <motion.div variants={item} className="px-6 mb-8">
            <div className="w-full h-48 rounded-3xl bg-pink-600 relative overflow-hidden flex items-center p-6 shadow-xl shadow-pink-600/30">
                 <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 rounded-full border-[20px] border-white/10" />
                 <div className="relative z-10 text-white">
                     <h1 className="font-script text-4xl mb-2">FitClass</h1>
                     <p className="text-sm opacity-90 font-medium bg-white/20 inline-block px-3 py-1 rounded-full backdrop-blur-sm">Treine onde quiser</p>
                 </div>
            </div>
        </motion.div>

        <div className="px-6">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-pink-500 rounded-full" />
                <h3 className="font-bold text-lg text-gray-800">Aulas Recentes</h3>
            </div>
        </div>

        {/* Video List */}
        <div className="px-6 space-y-6">
            {videos.map((vid, idx) => (
                <motion.div 
                    key={idx}
                    variants={item}
                    whileHover={{ scale: 1.02 }}
                    className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer"
                >
                    <img src={vid.img} alt={vid.title} className="w-full h-40 object-cover" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                             <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center pl-1">
                                 <Play size={12} fill="white" className="text-white" />
                             </div>
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                        <p className="text-white font-bold text-sm tracking-wider uppercase">{vid.title}</p>
                    </div>
                </motion.div>
            ))}
        </div>
    </motion.div>
  );
};
import React from 'react';
import { motion, Variants } from 'framer-motion';

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    },
    exit: { 
        opacity: 0, 
        y: -20,
        transition: { duration: 0.3 }
    }
  };

  const item: Variants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      exit="exit"
      className="h-full w-full bg-white flex flex-col items-center px-8 pt-32 relative"
    >
        {/* Pink Background Blob */}
        <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute -top-[20%] -left-[20%] w-[140%] h-[60%] bg-pink-600 rounded-[100%] z-0"
        />

        <div className="z-10 w-full flex flex-col items-center">
            <motion.div variants={item} className="mb-12 text-center">
                <h2 className="text-white text-xl font-medium tracking-widest uppercase opacity-90">Espaço</h2>
                <h1 className="text-white text-5xl font-script font-bold">Mulher</h1>
            </motion.div>

            <motion.div variants={item} className="w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-6 space-y-6 mt-8">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">E-mail</label>
                    <input 
                        type="email" 
                        defaultValue="davi.v12@gmail.com"
                        className="w-full border-b-2 border-gray-200 py-2 text-gray-800 focus:outline-none focus:border-pink-500 transition-colors bg-transparent"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Senha</label>
                    <input 
                        type="password" 
                        defaultValue="password123"
                        className="w-full border-b-2 border-gray-200 py-2 text-gray-800 focus:outline-none focus:border-pink-500 transition-colors bg-transparent"
                    />
                </div>

                <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onLogin}
                    className="w-full bg-pink-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-pink-600/30 mt-4"
                >
                    ENTRAR
                </motion.button>

                <p className="text-center text-sm text-gray-400 pt-2">Criar minha conta</p>
            </motion.div>
        </div>
    </motion.div>
  );
};
import React from 'react';
import { motion } from 'framer-motion';
import { Home, Utensils, Camera, Clapperboard, User, Dumbbell } from 'lucide-react';
import { ScreenType } from './PhoneFrame';

interface BottomNavProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const navItems = [
    { id: 'home', icon: Home, color: 'text-pink-600' },
    { id: 'workouts', icon: Dumbbell, color: 'text-amber-500' }, // Using dumbbell for muscle icon equivalent
    { id: 'nutrition', icon: Utensils, color: 'text-gray-400' },
    { id: 'community', icon: Camera, color: 'text-gray-400' },
    { id: 'classes', icon: Clapperboard, color: 'text-gray-400' },
    { id: 'profile', icon: User, color: 'text-gray-400' },
  ];

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 20 }}
      className="absolute bottom-0 w-full bg-white border-t border-gray-100 pb-6 pt-3 px-4 flex justify-between items-center z-40 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]"
    >
      {navItems.map((item) => {
        const isActive = currentScreen === item.id;
        const Icon = item.icon;
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as ScreenType)}
            className="relative flex flex-col items-center justify-center w-10 h-10"
          >
            {isActive && (
              <motion.div
                layoutId="nav-bg"
                className="absolute inset-0 bg-pink-100 rounded-xl -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <motion.div
                whileTap={{ scale: 0.8 }}
                animate={{ 
                    color: isActive ? '#ec4899' : '#9ca3af',
                    scale: isActive ? 1.1 : 1
                }}
            >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </motion.div>
          </button>
        );
      })}
    </motion.div>
  );
};
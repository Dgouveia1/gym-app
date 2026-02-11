import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LoginScreen } from './screens/LoginScreen';
import { HomeScreen } from './screens/HomeScreen';
import { WorkoutsScreen } from './screens/WorkoutsScreen';
import { ActiveWorkoutScreen } from './screens/ActiveWorkoutScreen';
import { NutritionScreen } from './screens/NutritionScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ClassesScreen } from './screens/ClassesScreen';
import { BottomNav } from './BottomNav';

export type ScreenType = 'login' | 'home' | 'workouts' | 'active-workout' | 'nutrition' | 'profile' | 'classes' | 'community';

export const PhoneFrame: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('login');

  const handleNavigate = (screen: ScreenType) => {
    setCurrentScreen(screen);
  };

  return (
    <div className="relative w-[340px] h-[680px] bg-black rounded-[50px] border-[8px] border-slate-800 shadow-2xl overflow-hidden ring-1 ring-white/10">
      {/* Dynamic Island / Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-black rounded-b-[20px] z-50 flex justify-center items-center">
        <div className="w-16 h-4 bg-slate-900/80 rounded-full" />
      </div>

      {/* Screen Content */}
      <div className="w-full h-full bg-white text-slate-900 relative overflow-hidden font-sans">
        <AnimatePresence mode="wait">
          {currentScreen === 'login' && <LoginScreen key="login" onLogin={() => handleNavigate('home')} />}
          {currentScreen === 'home' && <HomeScreen key="home" />}
          {currentScreen === 'workouts' && <WorkoutsScreen key="workouts" onStartWorkout={() => handleNavigate('active-workout')} />}
          {currentScreen === 'active-workout' && <ActiveWorkoutScreen key="active-workout" onBack={() => handleNavigate('workouts')} />}
          {currentScreen === 'nutrition' && <NutritionScreen key="nutrition" />}
          {currentScreen === 'profile' && <ProfileScreen key="profile" />}
          {currentScreen === 'classes' && <ClassesScreen key="classes" />}
          {currentScreen === 'community' && (
            <motion.div 
                key="community"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full flex items-center justify-center flex-col bg-gray-50"
            >
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                </div>
                <h3 className="font-bold text-gray-800">Community Feed</h3>
                <p className="text-gray-500 text-sm">Coming soon...</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Status Bar Time */}
        <div className="absolute top-3 left-8 text-xs font-bold text-white z-50 mix-blend-difference">
          09:41
        </div>
         <div className="absolute top-3 right-8 flex gap-1 items-center z-50 mix-blend-difference opacity-90">
             <div className="w-4 h-2.5 border border-white rounded-[2px] relative"><div className="bg-white absolute inset-[1px] w-[70%]"></div></div>
        </div>

        {currentScreen !== 'login' && currentScreen !== 'active-workout' && (
            <BottomNav currentScreen={currentScreen} onNavigate={handleNavigate} />
        )}
      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[120px] h-[4px] bg-slate-900/20 rounded-full z-50 pointer-events-none" />
    </div>
  );
};
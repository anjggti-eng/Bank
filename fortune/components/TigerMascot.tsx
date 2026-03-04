import React from 'react';
import { TigerMood } from '../types';

interface TigerMascotProps {
  moodData: TigerMood;
  isLoading: boolean;
}

export const TigerMascot: React.FC<TigerMascotProps> = ({ moodData, isLoading }) => {

  const getTigerEmoji = () => {
    if (isLoading) return '🤔'; // Thinking face
    switch (moodData.mood) {
      case 'excited': return '🤑'; // Money-Mouth Face for big wins
      case 'happy': return '😺';   // Smiling Cat for regular wins
      case 'sad': return '😿';     // Crying Cat for losses
      default: return '🐯';        // Neutral Tiger
    }
  };

  const getAnimationClass = () => {
    if (isLoading) return 'animate-pulse';
    switch (moodData.mood) {
      case 'excited': return 'animate-bounce'; // Jump!
      case 'happy': return 'animate-pulse'; // Happy glow
      case 'sad': return ''; // Static (or could be grayscale)
      default: return 'animate-bounce-short'; // Idle movement
    }
  };

  // Helper for decorative particles based on mood
  const renderParticles = () => {
    if (moodData.mood === 'excited') {
      return (
         <>
            <span className="absolute top-0 right-0 text-3xl animate-spin-slow">💰</span>
            <span className="absolute bottom-0 left-0 text-3xl animate-bounce">🧧</span>
            <span className="absolute -top-4 left-1/2 text-3xl animate-pulse">✨</span>
         </>
      );
    }
    if (moodData.mood === 'happy') {
       return (
         <>
            <span className="absolute top-2 right-2 text-2xl animate-pulse">❤️</span>
            <span className="absolute bottom-2 left-2 text-2xl animate-pulse">❤️</span>
         </>
       );
    }
    return null;
  };

  const isSad = moodData.mood === 'sad';

  return (
    <div className="flex flex-col items-center justify-end z-20 relative w-full -mb-6 pointer-events-none">
      
      {/* Speech Bubble */}
      <div className="relative mb-2 w-64 transition-all duration-300 pointer-events-auto">
        <div className={`
          px-4 py-2 rounded-2xl shadow-xl border-2 text-center font-bold text-sm min-h-[50px] flex items-center justify-center transition-colors duration-300
          bg-white border-yellow-500 text-stone-900
        `}>
          {isLoading ? (
            <span className="animate-pulse text-yellow-600">O Tigre está pensando... ✨</span>
          ) : (
             moodData.text
          )}
        </div>
        {/* Triangle for bubble tail */}
        <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-yellow-500"></div>
      </div>

      {/* The Tiger Visual */}
      <div className={`relative transition-transform duration-300 transform translate-y-2 ${getAnimationClass()}`}>
        {/* Halo Effect */}
        <div className="absolute inset-0 bg-yellow-400 rounded-full opacity-20 blur-xl animate-pulse"></div>
        
        <div className={`
            w-36 h-36 rounded-full border-[6px] shadow-[0_10px_20px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden relative transition-colors duration-300
            ${isSad ? 'bg-gray-300 border-gray-400' : 'bg-gradient-to-b from-yellow-300 to-yellow-600 border-white'}
        `}>
           {/* Inner pattern/texture */}
           <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_#fff_0%,_transparent_70%)]"></div>
           
           <span className="text-[90px] z-10 relative leading-none drop-shadow-md select-none filter">
             {getTigerEmoji()}
           </span>
           
           {renderParticles()}
        </div>
        
        {/* Banner Base */}
        <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-red-700 rounded-full border-2 border-yellow-400 flex items-center justify-center shadow-lg z-20">
             <span className="text-[10px] font-black text-yellow-100 uppercase tracking-widest drop-shadow-md">
                FORTUNE
             </span>
        </div>
      </div>
    </div>
  );
};
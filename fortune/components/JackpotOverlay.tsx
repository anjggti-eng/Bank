import React, { useEffect } from 'react';

interface JackpotOverlayProps {
  amount: number;
  onClose: () => void;
}

export const JackpotOverlay: React.FC<JackpotOverlayProps> = ({ amount, onClose }) => {
  // Generate random coins
  const coins = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 1.5}s`,
    scale: 0.5 + Math.random() * 0.5,
  }));

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-pointer"
      onClick={onClose}
    >
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        
        {/* Rotating Sunburst Background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-40">
           <div className="w-[200vmax] h-[200vmax] bg-[conic-gradient(from_0deg,_transparent_0_15deg,_#fbbf24_15deg_30deg,_transparent_30deg_45deg,_#fbbf24_45deg_60deg,_transparent_60deg_75deg,_#fbbf24_75deg_90deg,_transparent_90deg_105deg,_#fbbf24_105deg_120deg,_transparent_120deg_135deg,_#fbbf24_135deg_150deg,_transparent_150deg_165deg,_#fbbf24_165deg_180deg,_transparent_180deg_195deg,_#fbbf24_195deg_210deg,_transparent_210deg_225deg,_#fbbf24_225deg_240deg,_transparent_240deg_255deg,_#fbbf24_255deg_270deg,_transparent_270deg_285deg,_#fbbf24_285deg_300deg,_transparent_300deg_315deg,_#fbbf24_315deg_330deg,_transparent_330deg_345deg,_#fbbf24_345deg_360deg)] animate-spin-super-slow"></div>
        </div>

        {/* Falling Coins */}
        {coins.map((coin) => (
          <div
            key={coin.id}
            className="absolute top-0 text-4xl animate-coin-fall"
            style={{
              left: coin.left,
              animationDelay: coin.animationDelay,
              transform: `scale(${coin.scale})`
            }}
          >
            💰
          </div>
        ))}

        {/* Central Content */}
        <div className="relative z-10 flex flex-col items-center animate-pop-in">
          {/* Header Badge */}
          <div className="bg-red-600 border-4 border-yellow-400 px-8 py-2 rounded-full shadow-[0_0_30px_#ef4444] mb-4 transform -rotate-3">
             <span className="text-3xl font-display text-white tracking-widest uppercase drop-shadow-md">Grande Vitória!</span>
          </div>

          {/* Main Text */}
          <h1 className="font-display text-7xl sm:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 via-yellow-500 to-yellow-800 drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] text-stroke-black mb-2 filter text-shadow-gold">
            JACKPOT
          </h1>

          {/* Amount */}
          <div className="text-5xl sm:text-7xl font-bold text-white drop-shadow-lg flex items-center gap-2">
            <span className="text-yellow-500">R$</span>
            <span>{amount.toFixed(2)}</span>
          </div>
          
          <p className="mt-8 text-yellow-200 animate-pulse text-lg">Toque para continuar</p>
        </div>
      </div>
    </div>
  );
};
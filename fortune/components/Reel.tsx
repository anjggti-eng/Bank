import React, { useEffect, useState } from 'react';
import { GameSymbol, SymbolType } from '../types';
import { SYMBOLS, SYMBOL_KEYS, SPIN_TIMING } from '../constants';

interface ReelProps {
  id: number;
  spinning: boolean;
  stopDelay: number;
  isTurbo: boolean;
  finalSymbols: SymbolType[]; // The symbols this reel should land on [row0, row1, row2]
  winningIndexes?: number[]; // Indices (0, 1, 2) that are part of a win
  onStop: () => void;
}

const getRandomSymbol = () => SYMBOLS[SYMBOL_KEYS[Math.floor(Math.random() * SYMBOL_KEYS.length)]];

export const Reel: React.FC<ReelProps> = ({ id, spinning, stopDelay, isTurbo, finalSymbols, winningIndexes = [], onStop }) => {
  const [displaySymbols, setDisplaySymbols] = useState<GameSymbol[]>([
    getRandomSymbol(),
    getRandomSymbol(),
    getRandomSymbol(),
  ]);

  const [isBlurry, setIsBlurry] = useState(false);

  useEffect(() => {
    let intervalId: any;
    let timeoutId: any;

    if (spinning) {
      setIsBlurry(true);
      
      const intervalDuration = isTurbo 
        ? SPIN_TIMING.TURBO.ANIMATION_INTERVAL 
        : SPIN_TIMING.NORMAL.ANIMATION_INTERVAL;

      // Fast cycling animation effect
      intervalId = setInterval(() => {
        setDisplaySymbols([
            getRandomSymbol(),
            getRandomSymbol(),
            getRandomSymbol(),
        ]);
      }, intervalDuration);

      // Stop spinning after delay
      timeoutId = setTimeout(() => {
        clearInterval(intervalId);
        setIsBlurry(false);
        // Set final result
        setDisplaySymbols(finalSymbols.map(k => SYMBOLS[k]));
        onStop();
      }, stopDelay);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [spinning, stopDelay, finalSymbols, onStop, isTurbo]);

  // Determine if this reel is part of a win
  const isWinningReel = winningIndexes.length > 0 && !spinning;

  return (
    <div className={`
      relative overflow-hidden h-[300px] 
      w-full flex flex-col justify-center items-center 
      transition-all duration-300
      bg-gradient-to-b from-[#FFFDE7] to-[#FFF176]
      border-x-2 border-yellow-600/30
      ${isWinningReel ? 'z-10 brightness-110' : ''}
    `}>
      {/* Inner Shadow for depth */}
      <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-black/20 to-transparent pointer-events-none z-10"></div>
      <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-black/20 to-transparent pointer-events-none z-10"></div>

      {/* Outer Glow Pulse for Winning Reel */}
      {isWinningReel && (
        <div className="absolute inset-0 border-[3px] border-yellow-500 animate-pulse pointer-events-none z-20 shadow-[inset_0_0_20px_#FFD700]"></div>
      )}

      <div className={`flex flex-col gap-0 w-full items-center transition-all duration-200 ${isBlurry ? 'blur-[1px] scale-y-110 opacity-90' : ''}`}>
        {displaySymbols.map((symbol, index) => {
          const isWinner = winningIndexes.includes(index) && !spinning;
          return (
            <div 
              key={`${id}-${index}`}
              className={`
                h-[100px] w-full flex items-center justify-center text-6xl 
                transition-all duration-300 relative
              `}
            >
              <div className={`
                relative z-10 transition-transform duration-300
                ${isWinner ? 'scale-125 animate-bounce-short drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]' : ''}
              `}>
                {symbol.icon}
              </div>

              {/* Winning Glow Background for specific symbol */}
              {isWinner && (
                 <div className="absolute inset-0 bg-yellow-400/30 animate-pulse"></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
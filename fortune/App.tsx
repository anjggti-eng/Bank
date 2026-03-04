
import React, { useState, useEffect, useCallback } from 'react';
import { Reel } from './components/Reel';
import { TigerMascot } from './components/TigerMascot';
import { JackpotOverlay } from './components/JackpotOverlay';
import { WinParticles } from './components/WinParticles';
import { getTigerReaction } from './services/geminiService';
import { audioService } from './services/audioService';
import { SYMBOLS, SYMBOL_KEYS, REEL_COUNT, ROW_COUNT, INITIAL_BALANCE, MIN_BET, MAX_BET, SPIN_TIMING } from './constants';
import { SymbolType, WinLine, TigerMood } from './types';

// Constants
const JACKPOT_MULTIPLIER = 10; // 10x bet triggers jackpot

// Helper to generate a random 3x3 grid
const generateRandomGrid = (): SymbolType[][] => {
  const grid: SymbolType[][] = [];
  for (let i = 0; i < REEL_COUNT; i++) {
    const col: SymbolType[] = [];
    for (let j = 0; j < ROW_COUNT; j++) {
      col.push(SYMBOL_KEYS[Math.floor(Math.random() * SYMBOL_KEYS.length)]);
    }
    grid.push(col);
  }
  return grid;
};

// Check for wins (horizontal lines only for simplicity)
const checkWins = (grid: SymbolType[][], bet: number): { totalWin: number, lines: WinLine[] } => {
  let totalWin = 0;
  const lines: WinLine[] = [];

  for (let row = 0; row < ROW_COUNT; row++) {
    const s1 = grid[0][row];
    const s2 = grid[1][row];
    const s3 = grid[2][row];

    // Simple Logic: 3 match or Wild substitution (Wild matches everything)
    
    // Check match based on first symbol (or second if first is wild)
    let matchSymbol = s1;
    if (s1 === SymbolType.WILD && s2 !== SymbolType.WILD) matchSymbol = s2;
    else if (s1 === SymbolType.WILD && s2 === SymbolType.WILD && s3 !== SymbolType.WILD) matchSymbol = s3;
    
    // Check if match
    const isMatch1 = s1 === matchSymbol || s1 === SymbolType.WILD;
    const isMatch2 = s2 === matchSymbol || s2 === SymbolType.WILD;
    const isMatch3 = s3 === matchSymbol || s3 === SymbolType.WILD;

    if (isMatch1 && isMatch2 && isMatch3) {
      // Calculate Win
      // Multiplier based on the matched symbol
      const symbolData = SYMBOLS[matchSymbol];
      // If all are Wilds, max win
      const multiplier = (matchSymbol === SymbolType.WILD) ? SYMBOLS[SymbolType.WILD].multiplier : symbolData.multiplier;
      
      const winAmount = bet * multiplier;
      totalWin += winAmount;
      lines.push({ row, symbol: matchSymbol, amount: winAmount });
    }
  }

  return { totalWin, lines };
};

const App: React.FC = () => {
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [bet, setBet] = useState(10);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isTurbo, setIsTurbo] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [grid, setGrid] = useState<SymbolType[][]>(generateRandomGrid());
  const [reelsStopped, setReelsStopped] = useState(0);
  const [lastWin, setLastWin] = useState<{ amount: number, lines: WinLine[] } | null>(null);
  const [jackpotWin, setJackpotWin] = useState<number | null>(null);
  const [showWinParticles, setShowWinParticles] = useState(false);
  
  // Tiger AI State
  const [tigerMood, setTigerMood] = useState<TigerMood>({ text: "Tente a sorte!", mood: 'neutral' });
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Initialize audio on mount or first interaction
  const ensureAudioInit = () => {
    audioService.init();
  };

  const handleToggleMute = () => {
    ensureAudioInit();
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    audioService.setMuted(newMuted);
  };

  // Auto-hide win particles after animation
  useEffect(() => {
    if (showWinParticles) {
      const timer = setTimeout(() => {
        setShowWinParticles(false);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [showWinParticles]);

  const handleSpin = () => {
    if (isSpinning || balance < bet) return;

    ensureAudioInit();
    audioService.playSpin();

    setBalance(prev => prev - bet);
    setLastWin(null);
    setJackpotWin(null);
    setShowWinParticles(false); // Reset particles
    setIsSpinning(true);
    setReelsStopped(0);
    
    // Determine outcome immediately (Frontend RNG)
    const newGrid = generateRandomGrid();
    setGrid(newGrid);
  };

  const handleReelStop = useCallback(() => {
    audioService.playStop();
    setReelsStopped(prev => {
      const newVal = prev + 1;
      if (newVal === REEL_COUNT) {
        // All reels stopped
        setIsSpinning(false);
        const { totalWin, lines } = checkWins(grid, bet);
        
        if (totalWin > 0) {
          setBalance(b => b + totalWin);
          setLastWin({ amount: totalWin, lines });
          
          // Check for Jackpot
          if (totalWin >= bet * JACKPOT_MULTIPLIER) {
            setJackpotWin(totalWin);
            audioService.playJackpot();
          } else {
            audioService.playWin(totalWin);
            setShowWinParticles(true); // Trigger small win particles
          }
        }

        // Call Gemini for reaction
        setIsAiLoading(true);
        getTigerReaction(totalWin, balance + totalWin, totalWin > 0).then(mood => {
          setTigerMood(mood);
          setIsAiLoading(false);
        });
      }
      return newVal;
    });
  }, [grid, bet, balance]);

  const closeJackpot = () => {
    setJackpotWin(null);
  }

  // Handle bet changes
  const increaseBet = () => {
    ensureAudioInit();
    setBet(b => Math.min(b + 10, MAX_BET));
  }
  const decreaseBet = () => {
    ensureAudioInit();
    setBet(b => Math.max(b - 10, MIN_BET));
  }

  // Determine delays based on Turbo mode
  const spinConfig = isTurbo ? SPIN_TIMING.TURBO : SPIN_TIMING.NORMAL;

  // Extract winning rows for reel highlighting
  const winningRows = lastWin ? lastWin.lines.map(l => l.row) : [];

  return (
    <div className="min-h-screen font-body flex items-center justify-center p-0 sm:p-4 bg-oriental-pattern bg-fixed overflow-x-hidden">
      
      {/* Jackpot Overlay */}
      {jackpotWin !== null && (
        <JackpotOverlay amount={jackpotWin} onClose={closeJackpot} />
      )}

      {/* Win Particles (Standard Win) */}
      {showWinParticles && <WinParticles />}

      <div className="max-w-md w-full relative flex flex-col items-center">
        
        {/* Header / Logo Area */}
        <div className="text-center mb-8 relative z-10 w-full mt-4">
           {/* Glow behind logo */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-32 bg-yellow-500/30 blur-3xl rounded-full pointer-events-none"></div>
           <h1 className="font-display text-5xl text-yellow-400 drop-shadow-[0_4px_0_#b45309] stroke-black tracking-wider transform -rotate-3 relative">
            <span className="block text-4xl text-white drop-shadow-md text-stroke-black">JOGO DO</span>
            <span className="text-6xl text-transparent bg-clip-text bg-gradient-to-t from-yellow-600 to-yellow-300 filter drop-shadow-[0_2px_0_#000]">TIGRINHO</span>
          </h1>
        </div>

        {/* Tiger Mascot (Sits on top of the frame) */}
        <TigerMascot moodData={tigerMood} isLoading={isAiLoading} />

        {/* The Temple Slot Frame */}
        <div className="w-full relative z-10 mx-auto px-2">
          
          {/* Temple Roof Decoration */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-[96%] h-12 bg-gradient-to-b from-[#b91c1c] to-[#7f1d1d] rounded-t-2xl border-t-4 border-yellow-500 shadow-xl flex items-center justify-center z-0 overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
             <div className="w-20 h-2 bg-black/30 rounded-full mt-4"></div>
          </div>
          
          {/* Golden Ears/Cornices on corners */}
          <div className="absolute -top-8 -left-2 w-12 h-12 bg-yellow-500 rotate-45 border-4 border-[#7f1d1d] rounded-md z-[-1]"></div>
          <div className="absolute -top-8 -right-2 w-12 h-12 bg-yellow-500 rotate-45 border-4 border-[#7f1d1d] rounded-md z-[-1]"></div>

          {/* Main Frame Container */}
          <div className="bg-[#5a0000] p-1.5 rounded-b-xl shadow-2xl border-x-4 border-b-4 border-yellow-600 relative overflow-hidden">
            
            {/* Reels Container */}
            <div className="bg-[#4a0000] rounded-lg border-2 border-yellow-800/50 grid grid-cols-3 gap-1 overflow-hidden relative shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
               
              {/* Paylines/Win Overlay Text */}
              {lastWin && lastWin.amount > 0 && !jackpotWin && (
                <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center">
                    <div className="bg-black/60 backdrop-blur-sm p-4 w-full flex flex-col items-center animate-pop-in border-y-2 border-yellow-500/50">
                        <span className="text-4xl font-display text-yellow-300 drop-shadow-[0_2px_0_#000]">VITÓRIA!</span>
                        <span className="text-3xl font-bold text-white drop-shadow-md">R$ {lastWin.amount.toFixed(2)}</span>
                    </div>
                </div>
              )}

              {/* The 3 Reels */}
              {[0, 1, 2].map(colIndex => (
                <Reel 
                  key={colIndex} 
                  id={colIndex}
                  spinning={isSpinning}
                  isTurbo={isTurbo}
                  stopDelay={spinConfig.BASE_DELAY + (colIndex * spinConfig.STAGGER_DELAY)} 
                  finalSymbols={grid[colIndex]}
                  onStop={handleReelStop}
                  winningIndexes={winningRows} 
                />
              ))}
            </div>

             {/* Bottom Decorative Bar on Frame */}
             <div className="h-2 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mt-1 opacity-50"></div>
          </div>
        </div>

        {/* Controls Dashboard (Bottom Dock) */}
        <div className="mt-4 w-full max-w-md bg-black/40 backdrop-blur-md rounded-t-3xl border-t border-yellow-500/30 p-4 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          
          {/* Info Display (Balance/Win) */}
          <div className="flex justify-between items-center mb-4 px-2 bg-black/40 rounded-full py-1 border border-white/10">
            <div className="flex flex-col px-4 border-r border-white/10 w-1/2">
              <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-wider">Saldo</span>
              <span className="text-white text-lg font-bold leading-tight truncate">R$ {balance.toFixed(2)}</span>
            </div>
            <div className="flex flex-col px-4 w-1/2 text-right">
              <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-wider">Ganho</span>
              <span className="text-white text-lg font-bold leading-tight text-yellow-300 truncate">R$ {lastWin?.amount.toFixed(2) || "0.00"}</span>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between gap-3">
            
            {/* Left Controls Group */}
            <div className="flex flex-col gap-2">
                 {/* Turbo Toggle */}
                <button
                    onClick={() => {
                        ensureAudioInit(); 
                        !isSpinning && setIsTurbo(prev => !prev);
                    }}
                    disabled={isSpinning}
                    className={`
                        w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 border-b-4 relative overflow-hidden group
                        ${isTurbo 
                        ? 'bg-yellow-500 border-yellow-700 text-white shadow-[0_0_15px_#eab308]' 
                        : 'bg-stone-800 border-stone-950 text-stone-500 hover:bg-stone-700'
                        }
                    `}
                    title="Modo Turbo"
                    >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-15deg] animate-shine pointer-events-none"></div>
                    <svg xmlns="http://www.w3.org/2000/svg" fill={isTurbo ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={isTurbo ? 0 : 2} stroke="currentColor" className="w-6 h-6 relative z-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                    </svg>
                </button>

                 {/* Sound Toggle */}
                 <button
                    onClick={handleToggleMute}
                    className={`
                        w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 border-b-4 relative overflow-hidden group
                        ${!isMuted 
                        ? 'bg-stone-700 border-stone-900 text-yellow-400' 
                        : 'bg-stone-800 border-stone-950 text-stone-600'
                        }
                    `}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-15deg] animate-shine pointer-events-none"></div>
                    {isMuted ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 relative z-10">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 relative z-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Middle: Big Spin Button */}
            <div className="relative -mt-8 mb-2 z-10">
                {/* Pulsing Back Glow */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-green-500 rounded-full blur-xl transition-opacity duration-300 ${isSpinning ? 'opacity-0' : 'opacity-60 animate-pulse'}`}></div>
                
                <button
                onClick={handleSpin}
                disabled={isSpinning || balance < bet}
                className={`
                    w-24 h-24 rounded-full border-[6px] border-yellow-300 shadow-[0_10px_20px_rgba(0,0,0,0.5)]
                    flex items-center justify-center relative overflow-hidden group
                    glossy-button transition-all duration-100
                    ${isSpinning ? 'scale-95 grayscale cursor-not-allowed opacity-80' : 'hover:scale-105 active:scale-95'}
                `}
                >
                {/* Shine Overlay Container */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
                     <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] animate-shine"></div>
                </div>

                {/* Top Shine Reflection (Static) */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-white/20 rounded-t-full pointer-events-none"></div>
                
                {isSpinning ? (
                    <svg className="animate-spin h-10 w-10 text-white drop-shadow-md relative z-10" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : (
                    <div className="flex flex-col items-center relative z-10">
                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-white drop-shadow-md">
                        <path fillRule="evenodd" d="M4.755 10.059a7.5 7.5 0 0112.548-3.364l1.903 1.903h-3.183a.75.75 0 100 1.5h4.992a.75.75 0 00.75-.75V4.356a.75.75 0 00-1.5 0v3.18l-1.9-1.9A9 9 0 003.306 9.67a.75.75 0 101.45.388zm15.408 3.352a.75.75 0 00-.919.53 7.5 7.5 0 01-12.548 3.364l-1.902-1.903h3.183a.75.75 0 000-1.5H2.984a.75.75 0 00-.75.75v4.992a.75.75 0 001.5 0v-3.18l1.9 1.9a9 9 0 0015.059-4.035.75.75 0 00-.53-.919z" clipRule="evenodd" />
                       </svg>
                    </div>
                )}
                </button>
            </div>

            {/* Right Controls: Bet */}
            <div className="flex flex-col gap-1 items-end bg-stone-800/80 p-2 rounded-xl border border-white/10 w-28">
               <span className="text-[10px] text-stone-400 font-bold uppercase w-full text-center">Aposta</span>
               <div className="flex items-center justify-between w-full">
                  <button onClick={decreaseBet} disabled={isSpinning} className="w-8 h-8 rounded-lg bg-red-700 hover:bg-red-600 text-white font-bold disabled:opacity-50 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-15deg] animate-shine pointer-events-none"></div>
                      <span className="relative z-10">-</span>
                  </button>
                  <span className="text-white font-bold text-sm">R${bet}</span>
                  <button onClick={increaseBet} disabled={isSpinning} className="w-8 h-8 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold disabled:opacity-50 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-15deg] animate-shine pointer-events-none"></div>
                      <span className="relative z-10">+</span>
                  </button>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

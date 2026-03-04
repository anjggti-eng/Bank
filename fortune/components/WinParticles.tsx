import React from 'react';

export const WinParticles: React.FC = () => {
  // Generate fewer coins than jackpot for a subtler effect (15 vs 30)
  // Use slightly randomized duration for natural feel
  const coins = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`, // Random horizontal position
    animationDelay: `${Math.random() * 0.5}s`,
    duration: `${1.5 + Math.random()}s`, // Fall speed
    spinDuration: `${0.5 + Math.random() * 0.5}s` // Rotation speed
  }));

  return (
    <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
        {coins.map((coin) => (
            <div
                key={coin.id}
                className="absolute -top-12 animate-coin-fall"
                style={{
                    left: coin.left,
                    animationDelay: coin.animationDelay,
                    animationDuration: coin.duration,
                    animationIterationCount: 1 
                }}
            >
                {/* Inner container for the 3D flip effect */}
                <div 
                  className="text-2xl animate-flip filter drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]"
                  style={{ animationDuration: coin.spinDuration }}
                >
                  💰
                </div>
            </div>
        ))}
    </div>
  );
};
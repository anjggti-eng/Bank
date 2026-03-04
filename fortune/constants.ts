import { GameSymbol, SymbolType } from './types';

export const SYMBOLS: Record<SymbolType, GameSymbol> = {
  [SymbolType.WILD]: {
    id: SymbolType.WILD,
    icon: '🐯',
    multiplier: 25,
    color: 'bg-yellow-400',
  },
  [SymbolType.GOLD_INGOT]: {
    id: SymbolType.GOLD_INGOT,
    icon: '🏆',
    multiplier: 10,
    color: 'bg-yellow-200',
  },
  [SymbolType.RED_ENVELOPE]: {
    id: SymbolType.RED_ENVELOPE,
    icon: '🧧',
    multiplier: 8,
    color: 'bg-red-500',
  },
  [SymbolType.BAG_OF_COINS]: {
    id: SymbolType.BAG_OF_COINS,
    icon: '💰',
    multiplier: 5,
    color: 'bg-purple-500',
  },
  [SymbolType.FIRECRACKERS]: {
    id: SymbolType.FIRECRACKERS,
    icon: '🧨',
    multiplier: 3,
    color: 'bg-red-400',
  },
  [SymbolType.ORANGE]: {
    id: SymbolType.ORANGE,
    icon: '🍊',
    multiplier: 2,
    color: 'bg-orange-400',
  },
};

export const SYMBOL_KEYS = Object.keys(SYMBOLS) as SymbolType[];
export const REEL_COUNT = 3;
export const ROW_COUNT = 3;
export const INITIAL_BALANCE = 1000;
export const MIN_BET = 10;
export const MAX_BET = 500;

export const SPIN_TIMING = {
  NORMAL: {
    BASE_DELAY: 1000,
    STAGGER_DELAY: 500,
    ANIMATION_INTERVAL: 80,
  },
  TURBO: {
    BASE_DELAY: 200,
    STAGGER_DELAY: 150,
    ANIMATION_INTERVAL: 40,
  }
};
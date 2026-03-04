export enum SymbolType {
  WILD = 'WILD', // The Tiger
  GOLD_INGOT = 'GOLD_INGOT',
  RED_ENVELOPE = 'RED_ENVELOPE',
  BAG_OF_COINS = 'BAG_OF_COINS',
  FIRECRACKERS = 'FIRECRACKERS',
  ORANGE = 'ORANGE'
}

export interface GameSymbol {
  id: SymbolType;
  icon: string;
  multiplier: number;
  color: string;
}

export interface ReelState {
  symbols: GameSymbol[];
  isSpinning: boolean;
}

export interface WinLine {
  row: number; // 0, 1, or 2
  symbol: SymbolType;
  amount: number;
}

export interface TigerMood {
  text: string;
  mood: 'neutral' | 'happy' | 'excited' | 'sad';
}

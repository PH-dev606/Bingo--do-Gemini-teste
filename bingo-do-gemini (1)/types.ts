
export type BingoCell = {
  value: number | "FREE";
  marked: boolean;
};

export type BingoBoard = BingoCell[][];

export type GameState = 'HOME' | 'PLAYING' | 'WON' | 'LOST' | 'TROPHY_ROOM' | 'STORE' | 'STATS' | 'TOURNAMENT_PROGRESS';

export type GameMode = 'TOURNAMENT' | 'FRIENDLY';

export interface Competitor {
  id: string;
  name: string;
  board: BingoBoard;
  color: string;
  dot: string;
  isWinner: boolean;
  isEliminated: boolean;
  progress: number;
  qualified: boolean;
  rank?: number;
}

export interface ChatMessage {
  role: 'announcer' | 'user';
  text: string;
  number?: number;
}

export interface StoreItem {
  id: string;
  name: string;
  price: number;
  type: 'THEME' | 'TITLE' | 'ICON';
  value: string;
  description: string;
}

export interface Trophy {
  id: string;
  name: string;
  description: string;
  date: string;
  tier: 'EPIC' | 'GOLD' | 'SILVER' | 'BRONZE';
}

export interface GameStats {
  gamesPlayed: number;
  gamesWon: number;
  coins: number;
  inventory: string[];
  equipped: {
    theme: string;
    title: string;
    icon: string;
  };
  trophies: Trophy[];
  tournamentRound: number; // 0 a 4 (4 é a final)
}

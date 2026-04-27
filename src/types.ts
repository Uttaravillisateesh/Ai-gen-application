export interface Track {
  id: string;
  title: string;
  artist: string;
  albumArt: string;
  duration: number;
  audioUrl?: string; // We'll mock playback state
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface Position {
  x: number;
  y: number;
}

export interface GameState {
  snake: Position[];
  food: Position;
  direction: Direction;
  isGameOver: boolean;
  score: number;
  highScore: number;
  speed: number;
  isPaused: boolean;
}

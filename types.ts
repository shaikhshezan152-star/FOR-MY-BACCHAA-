
export enum AppScreen {
  ENTRY = 'ENTRY',
  WELCOME = 'WELCOME',
  LETTER = 'LETTER',
  GAME = 'GAME',
  REASONS = 'REASONS',
  PROPOSAL = 'PROPOSAL'
}

export interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

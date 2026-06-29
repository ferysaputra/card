export type CategoryId = "ice-breaker" | "intimacy-romance" | "future-planning";

export type CardDepth = "light" | "medium" | "deep";

export type GameStatus =
  | "menu"
  | "resumePrompt"
  | "deckIdle"
  | "shuffling"
  | "cardReady"
  | "flipped"
  | "exhausted";

export interface Card {
  id: string;
  categoryId: CategoryId;
  prompt: string;
  depth: CardDepth;
}

export interface DeckCategory {
  id: CategoryId;
  title: string;
  description: string;
  cardCount: number;
}

export interface GameState {
  selectedCategoryId: CategoryId | null;
  shuffledCardIds: string[];
  currentIndex: number;
  isShuffling: boolean;
  isFlipped: boolean;
  status: GameStatus;
}

export interface PersistedSession {
  version: 1;
  categoryId: CategoryId;
  shuffledCardIds: string[];
  currentIndex: number;
  savedAt: string;
}

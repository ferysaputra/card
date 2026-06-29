import { useEffect, useMemo, useRef, useState } from "react";
import CategoryMenu from "./components/CategoryMenu";
import GameScreen from "./components/GameScreen";
import ResumePrompt from "./components/ResumePrompt";
import {
  cardsById,
  categories,
  getCardsByCategory,
  getCategoryById
} from "./data/decks";
import { clearSession, createPersistedSession, loadSession, saveSession } from "./lib/session";
import { fisherYatesShuffle } from "./lib/shuffle";
import type { CategoryId, GameState, PersistedSession } from "./types";

const SHUFFLE_DURATION_MS = 560;

const initialGameState: GameState = {
  selectedCategoryId: null,
  shuffledCardIds: [],
  currentIndex: 0,
  isShuffling: false,
  isFlipped: false,
  status: "menu"
};

function isUsableSession(session: PersistedSession): boolean {
  const category = getCategoryById(session.categoryId);

  if (!category || session.currentIndex >= session.shuffledCardIds.length) {
    return false;
  }

  return session.shuffledCardIds.every((cardId) => {
    const card = cardsById.get(cardId);
    return card?.categoryId === session.categoryId;
  });
}

function persistSession(
  categoryId: CategoryId,
  shuffledCardIds: string[],
  currentIndex: number
) {
  saveSession(createPersistedSession(categoryId, shuffledCardIds, currentIndex));
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [menuCategoryId, setMenuCategoryId] = useState<CategoryId | null>(null);
  const [pendingSession, setPendingSession] = useState<PersistedSession | null>(null);
  const shuffleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const savedSession = loadSession();

    if (savedSession && isUsableSession(savedSession)) {
      setPendingSession(savedSession);
      setGameState({
        selectedCategoryId: savedSession.categoryId,
        shuffledCardIds: savedSession.shuffledCardIds,
        currentIndex: savedSession.currentIndex,
        isShuffling: false,
        isFlipped: false,
        status: "resumePrompt"
      });
    }
  }, []);

  useEffect(() => {
    return () => {
      if (shuffleTimerRef.current) {
        window.clearTimeout(shuffleTimerRef.current);
      }
    };
  }, []);

  const selectedCategory = gameState.selectedCategoryId
    ? getCategoryById(gameState.selectedCategoryId)
    : undefined;

  const currentCard = useMemo(() => {
    const cardId = gameState.shuffledCardIds[gameState.currentIndex];
    return cardId ? cardsById.get(cardId) : undefined;
  }, [gameState.currentIndex, gameState.shuffledCardIds]);

  const startGame = (categoryId: CategoryId) => {
    if (shuffleTimerRef.current) {
      window.clearTimeout(shuffleTimerRef.current);
    }

    const shuffledCardIds = fisherYatesShuffle(
      getCardsByCategory(categoryId).map((card) => card.id)
    );

    persistSession(categoryId, shuffledCardIds, 0);
    setPendingSession(null);
    setGameState({
      selectedCategoryId: categoryId,
      shuffledCardIds,
      currentIndex: 0,
      isShuffling: false,
      isFlipped: false,
      status: "deckIdle"
    });
  };

  const returnToMenu = () => {
    if (shuffleTimerRef.current) {
      window.clearTimeout(shuffleTimerRef.current);
    }

    clearSession();
    setPendingSession(null);
    setMenuCategoryId(null);
    setGameState(initialGameState);
  };

  const resumeSession = () => {
    if (!pendingSession) {
      returnToMenu();
      return;
    }

    setGameState({
      selectedCategoryId: pendingSession.categoryId,
      shuffledCardIds: pendingSession.shuffledCardIds,
      currentIndex: pendingSession.currentIndex,
      isShuffling: false,
      isFlipped: false,
      status: "cardReady"
    });
    setPendingSession(null);
  };

  const restartPendingSession = () => {
    if (!pendingSession) {
      returnToMenu();
      return;
    }

    clearSession();
    startGame(pendingSession.categoryId);
  };

  const triggerShuffle = () => {
    if (gameState.status !== "deckIdle") {
      return;
    }

    setGameState((current) => ({
      ...current,
      isShuffling: true,
      isFlipped: false,
      status: "shuffling"
    }));

    shuffleTimerRef.current = window.setTimeout(() => {
      setGameState((current) => {
        if (current.status !== "shuffling") {
          return current;
        }

        return {
          ...current,
          isShuffling: false,
          isFlipped: false,
          status: "cardReady"
        };
      });
    }, SHUFFLE_DURATION_MS);
  };

  const flipCard = () => {
    setGameState((current) => {
      if (current.status !== "cardReady") {
        return current;
      }

      return {
        ...current,
        isFlipped: true,
        status: "flipped"
      };
    });
  };

  const moveToNextCard = () => {
    setGameState((current) => {
      if (current.status !== "flipped" || !current.selectedCategoryId) {
        return current;
      }

      const nextIndex = current.currentIndex + 1;

      if (nextIndex >= current.shuffledCardIds.length) {
        clearSession();
        return {
          ...current,
          currentIndex: current.shuffledCardIds.length - 1,
          isShuffling: false,
          isFlipped: false,
          status: "exhausted"
        };
      }

      persistSession(current.selectedCategoryId, current.shuffledCardIds, nextIndex);

      return {
        ...current,
        currentIndex: nextIndex,
        isShuffling: false,
        isFlipped: false,
        status: "deckIdle"
      };
    });
  };

  if (gameState.status === "resumePrompt" && pendingSession) {
    const category = getCategoryById(pendingSession.categoryId);

    return (
      <ResumePrompt
        category={category}
        currentIndex={pendingSession.currentIndex}
        totalCards={pendingSession.shuffledCardIds.length}
        onResume={resumeSession}
        onRestart={restartPendingSession}
      />
    );
  }

  if (gameState.status === "menu") {
    return (
      <CategoryMenu
        categories={categories}
        selectedCategoryId={menuCategoryId}
        onSelectCategory={setMenuCategoryId}
        onStart={() => {
          if (menuCategoryId) {
            startGame(menuCategoryId);
          }
        }}
      />
    );
  }

  return (
    <GameScreen
      category={selectedCategory}
      currentCard={currentCard}
      gameState={gameState}
      onBackToMenu={returnToMenu}
      onFlipCard={flipCard}
      onNextCard={moveToNextCard}
      onPlayAgain={() => {
        if (gameState.selectedCategoryId) {
          startGame(gameState.selectedCategoryId);
        }
      }}
      onShuffle={triggerShuffle}
    />
  );
}

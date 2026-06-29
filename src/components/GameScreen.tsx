import CardStack from "./CardStack";
import CompletedScreen from "./CompletedScreen";
import GameHud from "./GameHud";
import PlayingCard from "./PlayingCard";
import type { Card, DeckCategory, GameState } from "../types";

interface GameScreenProps {
  category: DeckCategory | undefined;
  currentCard: Card | undefined;
  gameState: GameState;
  onBackToMenu: () => void;
  onFlipCard: () => void;
  onNextCard: () => void;
  onPlayAgain: () => void;
  onShuffle: () => void;
}

export default function GameScreen({
  category,
  currentCard,
  gameState,
  onBackToMenu,
  onFlipCard,
  onNextCard,
  onPlayAgain,
  onShuffle
}: GameScreenProps) {
  if (!category) {
    return null;
  }

  const totalCards = gameState.shuffledCardIds.length;

  if (gameState.status === "exhausted") {
    return (
      <CompletedScreen
        category={category}
        onBackToMenu={onBackToMenu}
        onPlayAgain={onPlayAgain}
        totalCards={totalCards}
      />
    );
  }

  const progressLabel = `Kartu ${Math.min(gameState.currentIndex + 1, totalCards)} / ${totalCards}`;
  const showCard =
    currentCard && (gameState.status === "cardReady" || gameState.status === "flipped");

  return (
    <main className="safe-screen flex min-h-dvh flex-col text-stone-50">
      <GameHud
        canGoNext={gameState.status === "flipped"}
        categoryTitle={category.title}
        onBackToMenu={onBackToMenu}
        onNextCard={onNextCard}
        progressLabel={progressLabel}
      />

      <section className="flex flex-1 items-center justify-center py-7">
        {showCard ? (
          <PlayingCard
            card={currentCard}
            category={category}
            isFlipped={gameState.isFlipped}
            onFlip={onFlipCard}
          />
        ) : (
          <CardStack isShuffling={gameState.isShuffling} onShuffle={onShuffle} />
        )}
      </section>
    </main>
  );
}

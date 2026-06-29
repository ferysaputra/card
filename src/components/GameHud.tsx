import { ArrowLeft, ChevronRight } from "lucide-react";

interface GameHudProps {
  categoryTitle: string;
  progressLabel: string;
  canGoNext: boolean;
  onBackToMenu: () => void;
  onNextCard: () => void;
}

export default function GameHud({
  categoryTitle,
  progressLabel,
  canGoNext,
  onBackToMenu,
  onNextCard
}: GameHudProps) {
  return (
    <>
      <header className="flex min-h-12 items-center justify-between gap-3">
        <button
          aria-label="Kembali ke menu"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[8px] border border-white/10 bg-white/[0.055] text-stone-100 transition hover:border-white/20 hover:bg-white/[0.08]"
          onClick={onBackToMenu}
          type="button"
        >
          <ArrowLeft aria-hidden="true" size={20} />
        </button>
        <div className="min-w-0 text-center">
          <p className="truncate text-sm text-stone-400">{categoryTitle}</p>
          <p className="text-base font-semibold text-stone-100">{progressLabel}</p>
        </div>
        <div aria-hidden="true" className="min-h-11 min-w-11" />
      </header>

      <footer className="pt-3">
        <button
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-honey px-5 py-3 text-base font-semibold text-ink transition hover:bg-[#f7c678] disabled:cursor-not-allowed disabled:bg-white/12 disabled:text-stone-500"
          disabled={!canGoNext}
          onClick={onNextCard}
          type="button"
        >
          Kartu Selanjutnya
          <ChevronRight aria-hidden="true" size={20} />
        </button>
      </footer>
    </>
  );
}

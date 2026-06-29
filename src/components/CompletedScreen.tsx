import { Home, RotateCcw } from "lucide-react";
import type { DeckCategory } from "../types";

interface CompletedScreenProps {
  category: DeckCategory;
  totalCards: number;
  onBackToMenu: () => void;
  onPlayAgain: () => void;
}

export default function CompletedScreen({
  category,
  totalCards,
  onBackToMenu,
  onPlayAgain
}: CompletedScreenProps) {
  return (
    <main className="safe-screen flex min-h-dvh items-center justify-center text-stone-50">
      <section className="w-full max-w-sm rounded-[8px] border border-white/10 bg-white/[0.055] p-5 shadow-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-[8px] border border-mint/40 bg-mint/10 text-mint">
          <RotateCcw aria-hidden="true" size={22} />
        </div>
        <h1 className="mt-5 text-3xl font-semibold leading-tight">Sesi selesai</h1>
        <p className="mt-3 leading-7 text-stone-300">
          {totalCards} kartu dari {category.title} sudah dimainkan.
        </p>

        <div className="mt-6 grid gap-3">
          <button
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-honey px-4 py-3 font-semibold text-ink transition hover:bg-[#f7c678]"
            onClick={onPlayAgain}
            type="button"
          >
            <RotateCcw aria-hidden="true" size={18} />
            Main Lagi
          </button>
          <button
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] border border-white/12 bg-white/[0.055] px-4 py-3 font-semibold text-stone-100 transition hover:border-white/24 hover:bg-white/[0.085]"
            onClick={onBackToMenu}
            type="button"
          >
            <Home aria-hidden="true" size={18} />
            Kembali ke Menu
          </button>
        </div>
      </section>
    </main>
  );
}

import { CalendarHeart, HeartHandshake, Sparkles } from "lucide-react";
import type { CategoryId, DeckCategory } from "../types";

interface CategoryMenuProps {
  categories: DeckCategory[];
  selectedCategoryId: CategoryId | null;
  onSelectCategory: (categoryId: CategoryId) => void;
  onStart: () => void;
}

const categoryIcons = {
  "ice-breaker": Sparkles,
  "intimacy-romance": HeartHandshake,
  "future-planning": CalendarHeart
} satisfies Record<CategoryId, typeof Sparkles>;

const categoryAccents = {
  "ice-breaker": "border-mint/40 bg-mint/10 text-mint",
  "intimacy-romance": "border-petal/45 bg-petal/10 text-petal",
  "future-planning": "border-honey/45 bg-honey/10 text-honey"
} satisfies Record<CategoryId, string>;

export default function CategoryMenu({
  categories,
  selectedCategoryId,
  onSelectCategory,
  onStart
}: CategoryMenuProps) {
  return (
    <main className="safe-screen flex min-h-dvh items-center justify-center text-stone-50">
      <section className="mx-auto flex w-full max-w-md flex-col gap-7">
        <header className="flex flex-col gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-[8px] border border-honey/40 bg-honey/10 text-honey">
            <HeartHandshake aria-hidden="true" size={24} />
          </div>
          <div>
            <p className="text-sm text-mint">Kartu percakapan pasangan</p>
            <h1 className="mt-1 text-4xl font-semibold leading-tight">Deep Talk Cards</h1>
          </div>
        </header>

        <div className="grid gap-3" aria-label="Pilih kategori kartu">
          {categories.map((category) => {
            const Icon = categoryIcons[category.id];
            const isSelected = selectedCategoryId === category.id;

            return (
              <button
                aria-pressed={isSelected}
                className={`min-h-[96px] rounded-[8px] border p-4 text-left transition ${
                  isSelected
                    ? "border-honey bg-honey/10 shadow-glow"
                    : "border-white/10 bg-white/[0.045] hover:border-white/20 hover:bg-white/[0.07]"
                }`}
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                type="button"
              >
                <span className="flex items-start gap-4">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border ${categoryAccents[category.id]}`}
                  >
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-lg font-semibold text-stone-50">{category.title}</span>
                      <span className="shrink-0 rounded-[8px] border border-white/10 px-2.5 py-1 text-sm text-stone-300">
                        {category.cardCount} kartu
                      </span>
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-stone-300">
                      {category.description}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <button
          className="min-h-12 rounded-[8px] bg-honey px-5 py-3 text-base font-semibold text-ink transition hover:bg-[#f7c678] disabled:cursor-not-allowed disabled:bg-white/12 disabled:text-stone-500"
          disabled={!selectedCategoryId}
          onClick={onStart}
          type="button"
        >
          Mulai Bermain
        </button>
      </section>
    </main>
  );
}

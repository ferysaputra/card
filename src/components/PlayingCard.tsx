import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Card, DeckCategory } from "../types";

interface PlayingCardProps {
  card: Card;
  category: DeckCategory;
  isFlipped: boolean;
  onFlip: () => void;
}

export default function PlayingCard({
  card,
  category,
  isFlipped,
  onFlip
}: PlayingCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <button
      aria-label={isFlipped ? "Kartu terbuka" : "Buka kartu"}
      aria-pressed={isFlipped}
      className="aspect-[3/4] w-[min(82vw,340px)] rounded-[8px] focus:outline-none focus-visible:ring-2 focus-visible:ring-honey"
      onClick={onFlip}
      type="button"
    >
      <span className="block h-full w-full [perspective:1100px]">
        <motion.span
          animate={reduceMotion ? { opacity: 1, scale: 1 } : { rotateY: isFlipped ? 180 : 0 }}
          className="relative block h-full w-full [transform-style:preserve-3d]"
          initial={false}
          transition={{ duration: reduceMotion ? 0.08 : 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="card-face absolute inset-0 flex flex-col items-center justify-between rounded-[8px] border border-honey/30 bg-plum p-7 shadow-card">
            <span className="self-start rounded-[8px] border border-white/10 px-3 py-1 text-sm text-stone-300">
              {category.title}
            </span>
            <span className="grid h-24 w-24 place-items-center rounded-[8px] border border-petal/40 bg-petal/10 text-petal">
              <Heart aria-hidden="true" fill="currentColor" size={42} />
            </span>
            <span className="text-center text-lg font-semibold text-stone-100">Deep Talk Cards</span>
          </span>

          <span className="card-face absolute inset-0 flex [transform:rotateY(180deg)] flex-col rounded-[8px] border border-honey/50 bg-[#181619] p-6 shadow-glow">
            <span className="mb-4 flex items-center justify-between gap-3 text-sm text-stone-400">
              <span>{category.title}</span>
              <span className="rounded-[8px] border border-white/10 px-2 py-1 capitalize">
                {card.depth}
              </span>
            </span>
            <span className="flex flex-1 items-center">
              <span className="text-balance text-left text-[clamp(1.125rem,5vw,1.55rem)] font-semibold leading-[1.35] text-stone-50">
                {card.prompt}
              </span>
            </span>
          </span>
        </motion.span>
      </span>
    </button>
  );
}

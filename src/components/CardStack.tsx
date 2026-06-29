import { motion, useReducedMotion } from "framer-motion";
import { RefreshCw } from "lucide-react";

interface CardStackProps {
  isShuffling: boolean;
  onShuffle: () => void;
}

const layers = [
  { x: -10, y: 10, rotate: -7, color: "bg-plum" },
  { x: 8, y: 4, rotate: 5, color: "bg-coal" },
  { x: 0, y: 0, rotate: 0, color: "bg-[#211c21]" }
];

export default function CardStack({ isShuffling, onShuffle }: CardStackProps) {
  const reduceMotion = useReducedMotion();

  return (
    <button
      aria-label="Kocok kartu"
      className="relative grid aspect-[3/4] w-[min(76vw,320px)] place-items-center rounded-[8px] focus:outline-none focus-visible:ring-2 focus-visible:ring-honey"
      disabled={isShuffling}
      onClick={onShuffle}
      type="button"
    >
      {layers.map((layer, index) => {
        const isTopLayer = index === layers.length - 1;
        const animateShuffle = isShuffling && !reduceMotion;

        return (
          <motion.div
            animate={
              animateShuffle
                ? {
                    x: [layer.x, layer.x + 28 - index * 20, layer.x - 24 + index * 16, layer.x],
                    y: [layer.y, layer.y - 12 + index * 8, layer.y + 18 - index * 7, layer.y],
                    rotate: [
                      layer.rotate,
                      layer.rotate + 9 - index * 4,
                      layer.rotate - 8 + index * 5,
                      layer.rotate
                    ]
                  }
                : { x: layer.x, y: layer.y, rotate: layer.rotate }
            }
            className={`absolute inset-0 rounded-[8px] border border-white/10 ${layer.color} shadow-card`}
            initial={false}
            key={layer.color}
            transition={{
              duration: reduceMotion ? 0.08 : 0.54,
              ease: "easeInOut",
              repeat: 0
            }}
          >
            {isTopLayer ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                <RefreshCw
                  aria-hidden="true"
                  className={isShuffling ? "animate-spin motion-reduce:animate-none" : ""}
                  size={34}
                />
                <span className="text-xl font-semibold text-stone-50">
                  {isShuffling ? "Mengocok" : "Kocok"}
                </span>
              </div>
            ) : null}
          </motion.div>
        );
      })}
    </button>
  );
}

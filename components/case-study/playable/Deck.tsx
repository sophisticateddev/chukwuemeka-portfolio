"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// The game's own timing (its unhurried warm-up pace) and easing, so this feels like the real thing
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const PACE = { shuffle: 0.5, shuffleGap: 0.14, deal: 0.55, dealDelay: 0.4, flick: 0.5, rise: 0.5, riseDelay: 0.12, rows: 0.32, rowGap: 0.07 };

const pose = (position: number) => ({ y: position * 8, scale: 1 - position * 0.05, x: 0, rotate: 0, opacity: 1 });

/**
 * A deck of question cards: it shuffles in, each answered card is flicked away, and the next one rises from
 * a stack that gets thinner as the round goes on. With reduced motion, cards simply cross-fade.
 * Rebuilt from Character Guess's QuestionDeck. Change `index` for each question, and the key to start again.
 */
export default function Deck({ index, total, children }: { index: number; total: number; children: ReactNode }) {
  const reduce = useReducedMotion();
  const depth = Math.min(2, total - index - 1);

  return (
    <div className="relative isolate pb-4">
      {Array.from({ length: depth }, (_, i) => {
        const position = i + 1;
        const side = position % 2 ? -1 : 1;
        return (
          <motion.div
            key={`${index}-${position}`}
            aria-hidden="true"
            className={`absolute inset-x-0 bottom-4 top-0 rounded-3xl ${position === 1 ? "bg-[#D6C8FB]" : "bg-[#A98CF0]"}`}
            style={{ transformOrigin: "50% 100%", zIndex: -position }}
            initial={reduce ? false : index === 0 ? { ...pose(position), opacity: 0, x: side * 56, rotate: side * 9 } : pose(position + 1)}
            animate={pose(position)}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    duration: index === 0 ? PACE.shuffle : PACE.rise,
                    ease: EASE_OUT,
                    delay: index === 0 ? (depth - position) * PACE.shuffleGap : PACE.riseDelay,
                  }
            }
          />
        );
      })}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={index}
          className="relative rounded-3xl bg-white p-5 text-[#140D36] shadow-[0_16px_40px_rgb(20_13_54/0.35)] sm:p-6"
          style={{ transformOrigin: "50% 100%" }}
          initial={reduce ? { opacity: 0 } : index === 0 ? { opacity: 0, x: -48, y: 24, rotate: -8, scale: 0.96 } : pose(1)}
          animate={reduce ? { opacity: 1 } : pose(0)}
          exit={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, x: "-115%", rotate: -14, transition: { duration: PACE.flick, ease: EASE_IN_OUT } }
          }
          transition={
            reduce
              ? { duration: 0.35 }
              : index === 0
                ? { duration: PACE.deal, ease: EASE_OUT, delay: PACE.dealDelay }
                : { duration: PACE.rise, ease: EASE_OUT, delay: PACE.riseDelay }
          }
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

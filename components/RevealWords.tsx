"use client";

import { motion } from "framer-motion";

interface RevealWordsProps {
  text: string;
  delay?: number;
  /** "mount" for above-the-fold text, "view" to play when scrolled into view */
  trigger?: "mount" | "view";
}

/**
 * Masked word-by-word reveal. The words are real text; callers give the heading an aria-label
 * so screen readers say it as one phrase.
 */
export default function RevealWords({ text, delay = 0, trigger = "view" }: RevealWordsProps) {
  // Only page-load headlines animate; headings further down are plain text
  if (trigger !== "mount") return <>{text}</>;
  const words = text.split(" ");

  return (
    <motion.span
      initial="hidden"
      animate="shown"
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, shown: { y: 0 } }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}

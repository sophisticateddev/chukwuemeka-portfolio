"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Fredoka } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import Arrow from "@/components/Arrow";
import type { Locale } from "@/lib/i18n";
import { copy } from "./copy";
import Deck, { EASE_OUT, PACE } from "./Deck";
import { questions as questionsEn, topicEmoji, topics, type Question, type Topic } from "./questions";
import { questionsFr } from "./questions.fr";
import { STAGE, STAGE_PLAYING } from "./stage";

// The game's display face. Only pages with the round load it.
const fredoka = Fredoka({ subsets: ["latin"], weight: ["500", "600"], display: "swap", preload: false });

const LIVE = "https://characterguess.com/play";

const questions = { en: questionsEn, fr: questionsFr };
type Words = (typeof copy)["en"];

function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Which topic was started or finished, never what someone answered. */
const track = (event: string, topic: Topic) => window.umami?.track(event, { topic });

/** One playable round of Character Guess. Everything runs on the page: no calls to the game, nothing saved. */
export default function Round({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [game, setGame] = useState<{ topic: Topic; deck: Question[]; id: number } | null>(null);
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLDivElement>(null);
  const returning = useRef<Topic | null>(null);

  const start = (topic: Topic) => {
    track("play-start", topic);
    setGame((g) => ({ topic, id: (g?.id ?? 0) + 1, deck: shuffle(questions[locale][topic]).map((q) => ({ ...q, options: shuffle(q.options) })) }));
  };

  // On phones the stage grows when a round starts, so bring all of it into view
  useEffect(() => {
    if (!game || !window.matchMedia("(max-width: 1023px)").matches) return;
    stage.current?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  }, [game, reduce]);

  // While a round is on screen, phones hide the floating buttons, which would cover the answers (see globals.css)
  const playing = game !== null;
  useEffect(() => {
    if (!playing || !stage.current) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => root.toggleAttribute("data-playing", entry.isIntersecting));
    observer.observe(stage.current);
    return () => {
      observer.disconnect();
      root.removeAttribute("data-playing");
    };
  }, [playing]);

  // Back on the topics, keyboard focus returns to the card that was played
  useEffect(() => {
    if (game || !returning.current) return;
    picker.current?.querySelector<HTMLElement>(`[data-topic="${returning.current}"]`)?.focus({ preventScroll: true });
    returning.current = null;
  }, [game]);

  return (
    <div ref={stage} className={`${STAGE} ${game ? STAGE_PLAYING : ""} ${fredoka.className}`}>
      {game ? (
        <Play
          t={t}
          key={game.id}
          topic={game.topic}
          deck={game.deck}
          onAgain={() => start(game.topic)}
          onExit={() => {
            returning.current = game.topic;
            setGame(null);
          }}
        />
      ) : (
        <Picker t={t} ref_={picker} onPick={start} />
      )}
    </div>
  );
}

/** The three topics, held like a hand of cards. */
function Picker({ t, ref_, onPick }: { t: Words; ref_: React.RefObject<HTMLDivElement>; onPick: (t: Topic) => void }) {
  const reduce = useReducedMotion();
  const fan = ["-rotate-[7deg] translate-y-3", "", "rotate-[7deg] translate-y-3"];
  return (
    <div ref={ref_} className="m-auto w-full text-center">
      <h2 className="mx-auto max-w-[14ch] text-[2rem] font-semibold leading-[1.1] sm:text-[2.5rem]">{t.title}</h2>
      <p className="mt-3 text-base font-medium text-[#E9E1FF] sm:text-lg">{t.pick}</p>
      <ul className="mt-10 flex justify-center">
        {topics.map((topic, i) => (
          <li key={topic} className={`relative -mx-1 w-1/3 max-w-[6.75rem] hover:z-10 focus-within:z-10 sm:-mx-1.5 sm:max-w-[9.25rem] ${fan[i]}`}>
            <motion.div
              // With reduced motion the cards are simply there: a fade would leave them part-transparent at first
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: i * 0.07 }}
            >
              <button
                type="button"
                data-topic={topic}
                aria-label={t.play(t.topics[topic])}
                onClick={() => onPick(topic)}
                className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-4 rounded-2xl bg-white text-[#140D36] shadow-[0_0_0_1px_rgb(20_13_54/0.18),0_12px_28px_rgb(20_13_54/0.35)] transition-transform duration-200 ease-out focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFD166] motion-safe:active:scale-[0.97] motion-safe:focus-visible:-translate-y-2 motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-3 sm:gap-5"
              >
                <span aria-hidden="true" className="text-4xl sm:text-5xl">
                  {topicEmoji[topic]}
                </span>
                <span className="text-lg font-semibold sm:text-xl">{t.topics[topic]}</span>
              </button>
            </motion.div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Play({ t, topic, deck, onAgain, onExit }: { t: Words; topic: Topic; deck: Question[]; onAgain: () => void; onExit: () => void }) {
  const reduce = useReducedMotion();
  // The question and its answer change together, so a new card never shows the last card's answer
  const [step, setStep] = useState<{ index: number; choice: string | null }>({ index: 0, choice: null });
  const [results, setResults] = useState<boolean[]>([]);
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  const total = deck.length;
  const q = deck[step.index];
  const answered = step.choice !== null;
  const right = results.filter(Boolean).length;
  const last = step.index === total - 1;
  const message = step.choice === q.answer ? t.right[step.index % t.right.length] : t.wrong(q.answer);

  // Keyboard and screen reader users go to the new question, then to Next once they've answered.
  // The page scrolls only if that isn't already in view: on a short screen, or behind the menu.
  const first = useRef(true);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    if (!first.current) heading.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    first.current = false; // starting a round already scrolls to the stage
  }, [step.index, done, reduce]);
  useEffect(() => {
    if (!answered) return;
    next.current?.focus({ preventScroll: true });
    next.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [answered, reduce]);

  const choose = (choice: string) => {
    if (answered) return;
    setStep((s) => ({ ...s, choice }));
    setResults((r) => [...r, choice === q.answer]);
  };
  const advance = () => {
    if (!last) return setStep((s) => ({ index: s.index + 1, choice: null }));
    track("play-finish", topic);
    setDone(true);
  };

  const focusRing =
    "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2";

  if (done) {
    return (
      <motion.div
        className="m-auto w-full text-center"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
      >
        <p aria-hidden="true" className="text-7xl font-semibold leading-none sm:text-8xl">
          {right}
          <span className="text-[#CDBBFF]">/{total}</span>
        </p>
        <h2 ref={heading} tabIndex={-1} className="mt-5 scroll-mt-52 text-3xl font-semibold outline-none sm:text-4xl">
          {t.result(right, total)}
        </h2>
        <p className="mt-2 text-lg font-medium text-[#E9E1FF]">{t.resultScore(right, total)}</p>
        <div className="mx-auto mt-8 flex max-w-[20rem] flex-col gap-3">
          <a
            href={`${LIVE}/${topic}`}
            target="_blank"
            rel="noopener noreferrer"
            data-track="play-keep-playing"
            data-track-topic={topic}
            className={`group flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-[#FFD166] px-5 text-lg font-semibold text-[#140D36] shadow-[0_5px_0_#B7791F] transition-[transform,box-shadow] duration-100 active:translate-y-1 active:shadow-[0_1px_0_#B7791F] focus-visible:outline-white ${focusRing}`}
          >
            {t.keepPlaying(t.topics[topic])} <Arrow direction="up-right" />
            <span className="sr-only">{t.newTab}</span>
          </a>
          <div className="mt-2 flex flex-wrap justify-center gap-x-6">
            {[
              { label: t.again, go: onAgain },
              { label: t.back, go: onExit },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={b.go}
                className={`min-h-[44px] px-1 text-base font-medium underline decoration-white/60 decoration-2 underline-offset-[6px] hover:decoration-white focus-visible:outline-[#FFD166] ${focusRing}`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="m-auto w-full max-w-[26rem]">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className={`-ml-1 inline-flex min-h-[44px] items-center gap-2 rounded-lg px-1 text-base font-medium focus-visible:outline-[#FFD166] ${focusRing}`}
        >
          <Arrow direction="left" /> {t.back}
        </button>
        <p className="text-base font-medium tabular-nums" aria-hidden="true">
          {t.progress(step.index + 1, total)}
        </p>
      </div>
      <div className="mb-5 mt-2 grid grid-cols-5 gap-1.5" aria-hidden="true">
        {deck.map((item, i) => (
          <span key={item.id} className="h-2 overflow-hidden rounded-full bg-white/25">
            <span
              className={`block h-full rounded-full transition-transform duration-500 ease-out motion-reduce:transition-none ${results[i] === false ? "bg-[#FFB4A8]" : "bg-[#7CF0A8]"} ${results[i] === undefined ? "-translate-x-[110%]" : ""}`}
            />
          </span>
        ))}
      </div>

      <Deck index={step.index} total={total}>
        <p className="text-sm font-medium text-[#5B5475]">
          <span aria-hidden="true">{topicEmoji[topic]}</span> {t.topics[topic]}
        </p>
        <h2
          ref={heading}
          tabIndex={-1}
          // A long question (French runs longer) is set a size down on phones, so the card keeps its height
          className={`mt-1 flex min-h-[6.9rem] scroll-mt-48 items-center font-semibold leading-[1.15] outline-none [text-wrap:pretty] sm:min-h-[6.5rem] sm:text-[1.375rem] ${q.question.length > 90 ? "text-lg" : "text-xl"}`}
        >
          <span>
            <span className="sr-only">{t.question(step.index + 1, total)}: </span>
            {q.question}
          </span>
        </h2>
        <div className="mt-3 grid gap-2.5">
          {q.options.map((option, i) => {
            const isAnswer = option === q.answer;
            const state = !answered ? "idle" : isAnswer ? "right" : option === step.choice ? "wrong" : "faded";
            return (
              <motion.button
                key={option}
                type="button"
                aria-disabled={answered}
                onClick={() => choose(option)}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0, x: state === "wrong" && !reduce ? [0, -6, 6, -3, 0] : 0 }}
                transition={{
                  duration: PACE.rows,
                  ease: EASE_OUT,
                  delay: reduce ? 0 : (step.index === 0 ? PACE.dealDelay + PACE.deal * 0.6 : PACE.riseDelay + PACE.rise * 0.5) + i * PACE.rowGap,
                  x: { duration: 0.6, ease: "easeInOut" },
                }}
                className={`flex min-h-[50px] items-center justify-between [@media(max-height:740px)]:min-h-[44px] gap-3 rounded-2xl border-2 px-4 py-2 text-left text-base font-medium transition-colors duration-300 focus-visible:outline-[#5B21B6] ${focusRing} ${
                  {
                    idle: "border-[#8A82A6] bg-white [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#5B21B6] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#F3EEFF]",
                    right: "cursor-default border-[#15803D] bg-[#DCFCE7] text-[#14532D]",
                    wrong: "cursor-default border-[#C81E1E] bg-[#FEE4E2] text-[#7F1D1D]",
                    faded: "cursor-default border-[#D9D4E6] bg-white text-[#625B7C]",
                  }[state]
                }`}
              >
                <span>
                  {option}
                  {state === "right" && <span className="sr-only">, {t.correctAnswer}</span>}
                  {state === "wrong" && <span className="sr-only">, {t.yourAnswer}</span>}
                </span>
                {(state === "right" || state === "wrong") && (
                  <motion.span
                    aria-hidden="true"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ${state === "right" ? "bg-[#15803D]" : "bg-[#C81E1E]"}`}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      {state === "right" ? <path d="M3 8.5l3.2 3L13 4.5" /> : <path d="M4 4l8 8M12 4l-8 8" />}
                    </svg>
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>
      </Deck>

      {/* Room for the result and Next is kept from the start, so nothing moves when they appear */}
      <div className="flex min-h-[8.25rem] flex-col items-center justify-between pt-2 text-center">
        <div role="status" className="min-h-[3rem]">
          {answered && (
            <>
              <p className={`font-semibold leading-snug ${message.length > 30 ? "text-base" : "text-lg"}`}>{message}</p>
              {q.source && <p className="text-sm font-medium text-[#E9E1FF]">{t.from(q.source)}</p>}
            </>
          )}
        </div>
        {answered && (
          <button
            ref={next}
            type="button"
            onClick={advance}
            className={`min-h-[52px] w-full max-w-[17.5rem] scroll-mb-6 rounded-2xl bg-[#3DDC7F] px-5 text-xl font-semibold text-[#052E16] shadow-[0_5px_0_#147A41] transition-[transform,box-shadow] duration-100 active:translate-y-1 active:shadow-[0_1px_0_#147A41] focus-visible:outline-[#FFD166] ${focusRing}`}
          >
            {last ? t.results : t.next}
          </button>
        )}
      </div>
    </div>
  );
}

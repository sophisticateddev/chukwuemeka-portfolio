"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { approveCopy } from "./approve-copy";
import { ORDERS, RULES, type Decision, type Order } from "./approve-data";
import { APPROVE_STAGE } from "./stage";

// The app's own motion (src/lib/motion.ts): how far a card travels before letting go acts, and its springs
const SWIPE = { distanceRatio: 0.4, velocity: 500 };
const spring = {
  snappy: { type: "spring", visualDuration: 0.25, bounce: 0 },
  sheet: { type: "spring", visualDuration: 0.35, bounce: 0 },
  flick: { type: "spring", visualDuration: 0.4, bounce: 0.15 },
} as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
/** How long Undo stays, as in the app */
const UNDO_MS = 6500;

type Sheet = { kind: "reject" | "ask"; order: Order };
type Toast = { id: number; message: string; undo?: Order };

/**
 * A small rebuild of Sojourn Orders' Approvals screen, with made-up orders and example limits.
 * Swipe a card right to approve or left to reject, or use its buttons. Nothing is sent anywhere.
 */
export default function Approve({ locale }: { locale: Locale }) {
  const t = approveCopy[locale];
  const reduce = useReducedMotion();
  const [queue, setQueue] = useState<Order[]>(ORDERS);
  const [decided, setDecided] = useState<{ order: Order; decision: Decision }[]>([]);
  const [exitDir, setExitDir] = useState(1);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [round, setRound] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>();

  const money = (n: number) =>
    locale === "fr"
      ? `${n.toLocaleString("fr-CA", { maximumFractionDigits: 0 })} £`
      : `£${n.toLocaleString("en-GB", { maximumFractionDigits: 0 })}`;
  const total = queue.reduce((sum, o) => sum + o.amount, 0);

  // While it's on screen, phones hide the floating buttons, which would cover the cards (see globals.css)
  useEffect(() => {
    if (!stage.current) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => root.toggleAttribute("data-playing", entry.isIntersecting));
    observer.observe(stage.current);
    return () => {
      observer.disconnect();
      root.removeAttribute("data-playing");
    };
  }, []);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function show(message: string, undo?: Order) {
    clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, undo });
    toastTimer.current = setTimeout(() => setToast(null), UNDO_MS);
  }

  function decide(order: Order, decision: Decision) {
    if (!started.current) {
      started.current = true;
      window.umami?.track("play-start", { game: "approve" });
    }
    setExitDir(decision === "rejected" ? -1 : 1);
    const left = queue.filter((o) => o.id !== order.id);
    setQueue(left);
    setDecided((d) => [...d, { order, decision }]);
    if (!left.length) window.umami?.track("play-finish", { game: "approve" });
    if (decision === "approved") show(t.toast.approved(money(order.amount), order.requester), order);
    else if (decision === "second") show(t.toast.second, order);
    else show(decision === "rejected" ? t.toast.rejected : t.toast.asked);
  }

  const approve = (order: Order) => decide(order, order.approvals === 2 ? "second" : "approved");

  function undo(order: Order) {
    setExitDir(1);
    setDecided((d) => d.filter((x) => x.order.id !== order.id));
    setQueue((q) => ORDERS.filter((o) => o.id === order.id || q.includes(o)));
    // As in the app, the card simply comes back
    clearTimeout(toastTimer.current);
    setToast(null);
  }

  function again() {
    clearTimeout(toastTimer.current);
    setToast(null);
    setQueue(ORDERS);
    setDecided([]);
    setRound((r) => r + 1);
  }

  return (
    <div ref={stage} className={APPROVE_STAGE}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h2 className="font-serif text-[1.5rem] font-medium leading-tight min-[400px]:text-[1.75rem] sm:text-[2rem]">{t.title}</h2>
        <p className="text-[0.9375rem] text-[color:var(--so-text-2)]" aria-hidden={!queue.length}>
          {queue.length ? t.waiting(queue.length, money(total)) : " "}
        </p>
      </div>

      {/* The deck and the finished list share one place, held at the height of the tallest card (unseen copies) */}
      <div className="relative mt-3 grid">
        {ORDERS.map((o) => (
          <div key={`hold-${o.id}`} aria-hidden="true" className="invisible pb-4 [grid-area:1/1]" ref={(el) => el?.setAttribute("inert", "")}>
            <Card order={o} locale={locale} money={money} onApprove={() => {}} onAsk={() => {}} onReject={() => {}} />
          </div>
        ))}
        {queue.length ? (
          <ul key={round} className="relative isolate self-start [grid-area:1/1]" aria-label={t.waiting(queue.length, money(total))}>
            {queue.slice(1, 3).map((o, i) => (
              <motion.li
                key={`peek-${o.id}`}
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-full rounded-2xl border border-[var(--so-border)] bg-[var(--so-surface)]"
                style={{ zIndex: -(i + 1), transformOrigin: "50% 100%" }}
                initial={false}
                animate={{ y: (i + 1) * 8, scale: 1 - (i + 1) * 0.04, opacity: 1 - i * 0.25 }}
                transition={reduce ? { duration: 0 } : spring.snappy}
              />
            ))}
            <AnimatePresence initial={false} mode="popLayout" custom={exitDir}>
              <motion.li
                key={queue[0].id}
                custom={exitDir}
                variants={{
                  enter: reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 },
                  show: { opacity: 1, y: 0, scale: 1, x: 0, transition: reduce ? { duration: 0.15 } : spring.snappy },
                  exit: (dir: number) =>
                    reduce ? { opacity: 0, transition: { duration: 0.15 } } : { opacity: 0, x: 120 * dir, transition: { duration: 0.2, ease: EASE_OUT } },
                }}
                initial="enter"
                animate="show"
                exit="exit"
              >
                <Card
                  order={queue[0]}
                  locale={locale}
                  money={money}
                  onApprove={() => approve(queue[0])}
                  onAsk={() => setSheet({ kind: "ask", order: queue[0] })}
                  onReject={() => setSheet({ kind: "reject", order: queue[0] })}
                />
              </motion.li>
            </AnimatePresence>
          </ul>
        ) : (
          <Done decided={decided} locale={locale} money={money} onAgain={again} />
        )}
      </div>

      {/* As in the app, the limit and how to swipe sit quietly under the cards */}
      <p className={`mt-3 text-center text-[0.8125rem] leading-snug text-[color:var(--so-text-2)] ${queue.length ? "" : "invisible"}`}>
        {t.intro(money(RULES.yourLimit))} {t.swipeHint}
      </p>

      {/* The app's toast, held in its own row so nothing below moves when it comes and goes */}
      <div className="mt-3 min-h-[3.25rem]" role="status" aria-live="polite">
        <AnimatePresence mode="wait">
          {toast && (
            <motion.div
              key={toast.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="flex min-h-[3.25rem] items-center justify-between gap-3 rounded-xl bg-[var(--so-toast)] py-1 pl-4 pr-1 text-[0.9375rem] text-[color:var(--so-toast-fg)]"
            >
              <span>{toast.message}</span>
              {toast.undo && (
                <button
                  type="button"
                  onClick={() => undo(toast.undo!)}
                  className="min-h-[44px] shrink-0 rounded-lg px-3 font-semibold text-[color:var(--so-toast-action)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--so-toast-action)]"
                >
                  {t.toast.undo}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="mt-3 text-[0.8125rem] leading-snug text-[color:var(--so-text-2)]">
        {t.rules(money(RULES.autoBelow), money(RULES.twoFrom))} {t.example}
      </p>

      <AnimatePresence>
        {sheet && (
          <MessageSheet
            key={`${sheet.kind}-${sheet.order.id}`}
            sheet={sheet}
            locale={locale}
            onClose={() => setSheet(null)}
            onSend={() => {
              decide(sheet.order, sheet.kind === "reject" ? "rejected" : "asked");
              setSheet(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/** One order, as on the app's Approvals screen: swipe right past 40% (or flick) to approve, left to reject */
function Card({
  order: o,
  locale,
  money,
  onApprove,
  onAsk,
  onReject,
}: {
  order: Order;
  locale: Locale;
  money: (n: number) => string;
  onApprove: () => void;
  onAsk: () => void;
  onReject: () => void;
}) {
  const t = approveCopy[locale];
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const far = () => (ref.current?.offsetWidth ?? 320) * SWIPE.distanceRatio * 0.9;
  const share = (v: number) => Math.min(1, Math.max(0, v) / far());
  const reveal = useTransform(x, (v) => share(v));
  const revealReject = useTransform(x, (v) => share(-v));
  const iconScale = useTransform(x, (v) => 0.6 + 0.4 * share(v));
  const rejectScale = useTransform(x, (v) => 0.6 + 0.4 * share(-v));
  const tilt = useTransform(x, [-240, 0, 240], [-2.5, 0, 2.5]);

  function onDragEnd(_: unknown, info: PanInfo) {
    const width = ref.current?.offsetWidth ?? 320;
    const distance = width * SWIPE.distanceRatio;
    // A flick counts only if the card also went that way: a quick move back is a change of mind
    const flick = (dir: 1 | -1) => dir * info.velocity.x > SWIPE.velocity && dir * info.offset.x > 40;
    if (info.offset.x > distance || flick(1)) {
      animate(x, width, reduce ? { duration: 0 } : { ...spring.flick, velocity: info.velocity.x });
      onApprove();
    } else if (info.offset.x < -distance || flick(-1)) {
      // Rejecting needs a reason, so the card goes back while the sheet asks why
      animate(x, 0, reduce ? { duration: 0 } : { ...spring.snappy, velocity: info.velocity.x });
      onReject();
    } else {
      animate(x, 0, reduce ? { duration: 0 } : { ...spring.snappy, velocity: info.velocity.x });
    }
  }

  return (
    <div ref={ref} className="relative rounded-2xl">
      <motion.div aria-hidden style={{ opacity: reveal }} className="absolute inset-0 flex items-center rounded-2xl bg-[var(--so-approved)] pl-6 font-semibold text-[color:var(--so-on-colour)]">
        <motion.span style={{ scale: iconScale }} className="flex items-center gap-2">
          <CheckIcon className="size-6" /> {t.approveSide}
        </motion.span>
      </motion.div>
      <motion.div aria-hidden style={{ opacity: revealReject }} className="absolute inset-0 flex items-center justify-end rounded-2xl bg-[var(--so-rejected)] pr-6 font-semibold text-[color:var(--so-on-colour)]">
        <motion.span style={{ scale: rejectScale }} className="flex items-center gap-2">
          {t.rejectSide} <CrossIcon className="size-6" />
        </motion.span>
      </motion.div>
      <motion.div
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.9}
        whileDrag={reduce ? undefined : { scale: 1.02 }}
        style={{ x, rotate: reduce ? 0 : tilt, touchAction: "pan-y" }}
        onDragEnd={onDragEnd}
        className="relative cursor-grab rounded-2xl border border-[var(--so-border)] bg-[var(--so-surface)] p-4 shadow-[var(--so-shadow)] active:cursor-grabbing"
      >
        <div className="select-none">
          <div className="flex items-start justify-between gap-3">
            <h3 className="min-w-0 text-[1.0625rem] font-semibold leading-[1.375rem]">{locale === "fr" ? o.titleFr : o.title}</h3>
            <p className="shrink-0 text-[1.375rem] font-semibold leading-7">{money(o.amount)}</p>
          </div>
          <div className="mt-0.5 flex items-baseline justify-between gap-3">
            <p className="text-[0.9375rem]">{o.requester}</p>
            <p className="shrink-0 text-right text-[0.8125rem] font-medium text-[color:var(--so-text-2)]">{t.when[o.fulfilment][o.when]}</p>
          </div>
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[0.8125rem] font-medium text-[color:var(--so-text-2)]">
            <li className="inline-flex items-center gap-1">
              <HashIcon className="size-3.5" />
              {t.po} {o.po}
            </li>
            <li className="inline-flex items-center gap-1">
              <PinIcon className="size-3.5" />
              <span className="sr-only">{t.site}:</span> {o.site}
            </li>
            <li className="inline-flex items-center gap-1">
              <StoreIcon className="size-3.5" />
              <span className="sr-only">{t.supplier}:</span> {o.supplier}
            </li>
          </ul>
          {o.approvals === 2 && <p className="mt-2 text-[0.9375rem] font-semibold text-[color:var(--so-pending)]">{t.needsTwo}</p>}
        </div>
        <button
          type="button"
          onClick={onApprove}
          className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--so-accent)] px-4 font-semibold text-[color:var(--so-accent-fg)] transition-transform duration-150 ease-out focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--so-link)] motion-safe:active:scale-[0.97]"
        >
          <CheckIcon className="size-5" />
          {t.approve(money(o.amount))}
        </button>
        <div className="-mb-2 mt-1 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onAsk}
            aria-label={t.askLabel}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl font-semibold text-[color:var(--so-link)] hover:bg-[var(--so-surface-2)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--so-link)]"
          >
            <AskIcon className="size-5" /> {t.ask}
          </button>
          <button
            type="button"
            onClick={onReject}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl font-semibold text-[color:var(--so-rejected)] hover:bg-[var(--so-rejected-bg)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--so-link)]"
          >
            <CrossIcon className="size-5" /> {t.reject}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/** The app's reject and ask sheet: pick a reason, then send. Rises from the bottom of the panel. */
function MessageSheet({ sheet, locale, onClose, onSend }: { sheet: Sheet; locale: Locale; onClose: () => void; onSend: () => void }) {
  const t = approveCopy[locale];
  const reduce = useReducedMotion();
  const copy = t.sheet[sheet.kind];
  const [chosen, setChosen] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);
  const id = `so-sheet-${sheet.kind}`;

  // Focus moves into the sheet and back to where it was when it closes; Escape closes it
  useEffect(() => {
    opener.current = document.activeElement;
    box.current?.querySelector<HTMLElement>("input")?.focus({ preventScroll: true });
    const back = opener.current;
    return () => {
      if (back instanceof HTMLElement && back.isConnected) back.focus({ preventScroll: true });
    };
  }, []);

  return (
    <motion.div
      className="absolute inset-0 z-20 flex flex-col justify-end bg-[rgb(2_24_40/0.45)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <motion.div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        className="rounded-t-3xl bg-[var(--so-surface)] p-5 shadow-[0_-8px_24px_rgb(2_24_40/0.2)]"
        initial={reduce ? false : { y: "100%" }}
        animate={{ y: 0 }}
        exit={reduce ? { opacity: 0 } : { y: "100%", transition: { duration: 0.2, ease: EASE_OUT } }}
        transition={spring.sheet}
      >
        <h3 id={id} className="text-[1.375rem] font-semibold leading-7">{copy.title}</h3>
        <p className="mt-0.5 text-[0.9375rem] text-[color:var(--so-text-2)]">{t.sheet.told(sheet.order.requester)}</p>
        <fieldset className="mt-4">
          <legend className="sr-only">{t.sheet.pick}</legend>
          <div className="flex flex-wrap gap-2">
            {copy.chips.map((chip) => (
              <label
                key={chip}
                className="relative inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-[var(--so-border)] px-4 text-[0.9375rem] font-medium has-[:checked]:border-transparent has-[:checked]:bg-[var(--so-toast)] has-[:checked]:text-[color:var(--so-toast-fg)] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--so-link)]"
              >
                <input
                  type="radio"
                  name={id}
                  value={chip}
                  checked={chosen === chip}
                  onChange={() => setChosen(chip)}
                  className="absolute inset-0 cursor-pointer appearance-none rounded-full opacity-0"
                />
                {chip}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] rounded-xl border border-[var(--so-border)] font-semibold focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--so-link)]"
          >
            {t.sheet.cancel}
          </button>
          <button
            type="button"
            disabled={!chosen}
            onClick={onSend}
            className={`min-h-[48px] rounded-xl font-semibold transition-opacity focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--so-link)] disabled:cursor-not-allowed disabled:opacity-45 ${
              sheet.kind === "reject" ? "bg-[var(--so-rejected)] text-[color:var(--so-on-colour)]" : "bg-[var(--so-accent)] text-[color:var(--so-accent-fg)]"
            }`}
          >
            {copy.submit}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Every order decided: the app's empty state, what happened to each, and the rule that kept small orders away */
function Done({
  decided,
  locale,
  money,
  onAgain,
}: {
  decided: { order: Order; decision: Decision }[];
  locale: Locale;
  money: (n: number) => string;
  onAgain: () => void;
}) {
  const t = approveCopy[locale];
  const tone: Record<Decision, string> = {
    approved: "bg-[var(--so-approved-bg)] text-[color:var(--so-approved)]",
    second: "bg-[var(--so-surface-2)] text-[color:var(--so-pending)]",
    rejected: "bg-[var(--so-rejected-bg)] text-[color:var(--so-rejected)]",
    asked: "bg-[var(--so-surface-2)] text-[color:var(--so-text)]",
  };
  const order = ORDERS.flatMap((o) => decided.filter((d) => d.order.id === o.id));
  return (
    <div className="flex flex-col rounded-2xl border border-[var(--so-border)] bg-[var(--so-surface)] p-4 [grid-area:1/1]">
      <h3 className="text-[1.375rem] font-semibold leading-7">{t.done}</h3>
      <ul className="mt-3 divide-y divide-[var(--so-border)]">
        {order.map(({ order: o, decision }) => (
          <li key={o.id} className="flex items-center justify-between gap-3 py-2.5">
            <span className="min-w-0">
              <span className="block truncate text-[0.9375rem] font-semibold">{locale === "fr" ? o.titleFr : o.title}</span>
              <span className="text-[0.8125rem] text-[color:var(--so-text-2)]">
                {o.requester} · {money(o.amount)}
              </span>
            </span>
            <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[0.8125rem] font-semibold ${tone[decision]}`}>
              {decision === "approved" ? <CheckIcon className="size-4" /> : decision === "rejected" ? <CrossIcon className="size-4" /> : decision === "asked" ? <AskIcon className="size-4" /> : <ClockIcon className="size-4" />}
              {t.status[decision]}
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onAgain}
        className="mt-auto min-h-[48px] self-start rounded-xl px-1 pt-2 font-semibold text-[color:var(--so-link)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--so-link)]"
      >
        {t.again}
      </button>
    </div>
  );
}

// Lucide's icons, as the app uses (circle-check, circle-x, message-circle-question, hash, map-pin, store, clock)
const Icon = ({ className, children }: { className: string; children: ReactNode }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {children}
  </svg>
);
const CheckIcon = ({ className }: { className: string }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);
const CrossIcon = ({ className }: { className: string }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6M9 9l6 6" />
  </Icon>
);
const AskIcon = ({ className }: { className: string }) => (
  <Icon className={className}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
  </Icon>
);
const HashIcon = ({ className }: { className: string }) => (
  <Icon className={className}>
    <path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" />
  </Icon>
);
const PinIcon = ({ className }: { className: string }) => (
  <Icon className={className}>
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);
const StoreIcon = ({ className }: { className: string }) => (
  <Icon className={className}>
    <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    <path d="M2 7h20M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
  </Icon>
);
const ClockIcon = ({ className }: { className: string }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </Icon>
);

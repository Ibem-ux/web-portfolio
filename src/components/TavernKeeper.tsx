import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const KEEPER_HINTS = [
  "Three works hang on the quest board below — Mimic, ArcaneTyper, and BITS.",
  "The 'Motion' sigil in the header quiets every flourish for sensitive eyes.",
  "The hearth stays cold until you allow it — flip 'Sound' to On for a crackling fire.",
  "BITS bears the brass badge: a work built with a company of contributors.",
  "Mimic travels as an APK; its card links straight to the releases page.",
  "ArcaneTyper is alive on the web — the demo door opens right to it.",
  "The GitHub door in Contact never locks, day or night.",
] as const;

export function TavernKeeper() {
  const [open, setOpen] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    closeRef.current?.focus();
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
    >
      <AnimatePresence>
        {open ? (
          <motion.div
            id="keeper-panel"
            role="dialog"
            aria-label="Advice from the tavern keeper"
            className="absolute bottom-full right-0 mb-3 w-72 rounded-md border border-brass-600/60 bg-oak-900 p-4 shadow-xl"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-xs uppercase tracking-[0.3em] text-candle-300">
                The Keeper
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Dismiss the keeper"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-stone-400/40 text-parchment-200 transition-colors hover:border-candle-400 hover:text-candle-300"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>

            <p
              aria-live="polite"
              className="mt-3 min-h-20 text-sm leading-relaxed text-parchment-200"
            >
              {KEEPER_HINTS[hintIndex]}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setHintIndex((index) => (index + 1) % KEEPER_HINTS.length)
                }
                className="font-display text-[0.65rem] uppercase tracking-widest text-candle-300 underline-offset-4 transition-colors hover:text-candle-200 hover:underline"
              >
                Another word
              </button>
              <span className="text-xs text-stone-400">
                {hintIndex + 1} / {KEEPER_HINTS.length}
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? "keeper-panel" : undefined}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 items-center gap-2 rounded-full border border-candle-600/70 bg-oak-900 px-4 font-display text-xs uppercase tracking-widest text-parchment-100 shadow-lg transition-colors hover:border-candle-400 hover:text-candle-300"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2c.7 2.2-.5 3.4-1.6 4.6C9.2 7.9 8 9.3 8 11.5a4 4 0 0 0 8 0c0-1.2-.4-2.2-1-3.1-.3.7-.8 1.2-1.5 1.6.3-2.9-.3-6-1.5-8Z" />
          <path d="M12 19v3" />
        </svg>
        Keeper
      </button>
    </div>
  );
}

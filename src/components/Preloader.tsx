import { AnimatePresence, motion } from "motion/react";

interface PreloaderProps {
  visible: boolean;
  progress: number;
}

export function Preloader({ visible, progress }: PreloaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[var(--bg)] px-6 py-8 md:px-12"
          aria-live="polite"
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">
            <span>Aadil Al Hasan</span>
            <span>Lab Archive / Init</span>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[var(--accent)]">
                Loading Sequence
              </span>
              <span className="font-display text-[clamp(4rem,14vw,11rem)] font-light leading-none tracking-[-0.05em] text-[var(--ink)] tabular-nums">
                {String(Math.round(progress)).padStart(2, "0")}
                <span className="text-[var(--accent)]">%</span>
              </span>
            </div>
            <div className="h-[1px] w-full overflow-hidden bg-[var(--hairline)]">
              <motion.div
                className="h-full bg-[var(--accent)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: Math.max(0.04, progress / 100) }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                style={{ transformOrigin: "left" }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
            <span>Mechatronics · Software · Entrepreneurship</span>
            <span className="hidden sm:inline">144 Frames</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

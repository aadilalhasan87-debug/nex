import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_LINKS, PROFILE } from "../data/portfolio";

export function FooterSection() {
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  return (
    <footer
      id="connect"
      className="relative border-t border-[var(--hairline)] bg-[var(--bg)] px-6 pb-12 pt-24 md:px-12 md:pt-32 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
              09 / A Note On This Portfolio
            </p>
            <h2 className="font-display text-[clamp(2.8rem,7.2vw,6.8rem)] font-medium leading-[0.9] tracking-[-0.045em] text-[var(--ink)]">
              I am{" "}
              <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                Aadil Al Hasan.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--ink)]/82 md:text-base">
              {PROFILE.closingLine}
            </p>
            <p className="mt-5 max-w-xl border-l border-[var(--hairline-strong)] pl-4 text-xs leading-relaxed text-[var(--muted)]">
              {PROFILE.accuracyNote}
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono-tech mb-4 text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
              Direct Channels
            </p>
            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    if (link.isPlaceholder) {
                      e.preventDefault();
                      showToast(`Add your ${link.label} link in src/data/portfolio.ts`);
                    }
                  }}
                  target={link.isPlaceholder ? undefined : "_blank"}
                  rel={link.isPlaceholder ? undefined : "noreferrer"}
                  className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-[var(--accent)]"
                >
                  <span className="font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {link.label}
                  </span>
                  <span className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {link.value}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <blockquote className="font-serif-editorial mt-20 border-t border-[var(--hairline)] pt-12 text-center text-[clamp(1.6rem,3.6vw,3.1rem)] italic text-[var(--ink)]/90">
          “{PROFILE.quote}”
        </blockquote>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--hairline)] pt-6 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--muted)] sm:flex-row">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Student Innovator · Mechatronics & Entrepreneurship</span>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 border border-[var(--accent-border)] bg-[var(--surface)] px-5 py-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)] shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}

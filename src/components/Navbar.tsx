import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Origin", href: "#origin" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#disciplines" },
  { label: "Innovata", href: "#innovata" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Principles", href: "#principles" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--hairline)] bg-[var(--bg)]/65 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between px-6 md:px-12">
          <a
            href="#origin"
            className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--ink)]"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_12px_rgba(66,245,149,0.8)]" />
            <span>Aadil Al Hasan</span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#connect"
              className="hidden border border-[var(--hairline-strong)] px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:inline-flex"
            >
              Connect
            </a>
          <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--hairline-strong)] bg-[var(--bg)]/60 text-[var(--ink)] lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "left" }}
          className="h-[1.5px] w-full bg-[var(--accent)]"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-40 border-b border-[var(--hairline)] bg-[var(--bg)]/95 px-6 py-8 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-[var(--hairline)] pb-3 text-lg font-light text-[var(--ink)]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-[10px] text-[var(--accent)] tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <a
                href="#connect"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center bg-[var(--accent)] px-5 py-3 font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-[#040806]"
              >
                Connect
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

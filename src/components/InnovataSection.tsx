import { motion } from "motion/react";
import { INNOVATA } from "../data/portfolio";
import { ReactorCore3D } from "./ReactorCore3D";

export function InnovataSection() {
  return (
    <section
      id="innovata"
      className="relative border-t border-[var(--hairline)] bg-[var(--bg)] px-6 py-24 md:px-12 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Narrative & Vision */}
          <div className="lg:col-span-6">
            <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
              {INNOVATA.eyebrow}
            </p>
            <h2 className="font-display text-[clamp(3rem,7.2vw,6.4rem)] font-medium leading-[0.9] tracking-[-0.045em] text-[var(--ink)]">
              {INNOVATA.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink)]/90 md:text-lg">
              {INNOVATA.subtitle}
            </p>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--muted)] md:text-base">
              {INNOVATA.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--hairline)] pt-6">
              <p className="font-mono-tech mb-4 text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
                What this vision demands
              </p>
              <ul className="space-y-2.5 text-sm text-[var(--ink)]/82">
                {INNOVATA.demands.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 border-l border-[var(--accent)] pl-4 font-mono-tech text-[11px] leading-relaxed text-[var(--muted)]">
              {INNOVATA.disclaimer}
            </p>
          </div>

          {/* Right: Interactive R3F 3D Orbital Core */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full border border-[var(--hairline)] bg-[var(--surface)]/70">
              <div className="emerald-glow pointer-events-none absolute inset-0" />
              <div className="pointer-events-none absolute left-5 top-5 z-10 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                Interactive WebGL · Problem → Solution Core
              </div>
              <div className="pointer-events-none absolute bottom-5 right-5 z-10 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                Move cursor to steer
              </div>
              <ReactorCore3D />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {INNOVATA.cycle.map((item) => (
                <div
                  key={item.step}
                  className="border border-[var(--hairline)] bg-[var(--surface)]/60 p-4"
                >
                  <span className="font-mono-tech text-[10px] text-[var(--accent)] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-1 text-sm font-medium text-[var(--ink)]">{item.label}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monumental Founder Principle Pull-Quote */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 border-y border-[var(--hairline)] py-14 md:py-20"
        >
          <p className="font-mono-tech mb-5 text-[10px] uppercase tracking-[0.26em] text-[var(--accent)]">
            Founder Principle
          </p>
          <blockquote className="font-serif-editorial max-w-5xl text-[clamp(2rem,4.6vw,4rem)] italic leading-[1.12] text-[var(--ink)]">
            “{INNOVATA.principle}”
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}

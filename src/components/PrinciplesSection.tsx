import { motion } from "motion/react";
import { PRINCIPLES } from "../data/portfolio";

export function PrinciplesSection() {
  return (
    <section
      id="principles"
      className="relative border-t border-[var(--hairline)] bg-[var(--bg)] px-6 py-24 md:px-12 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
            08 / Standards & Discipline
          </p>
          <h2 className="font-display text-[clamp(2.3rem,5.4vw,5rem)] font-light leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
            How I intend to{" "}
            <span className="font-serif-editorial italic text-[var(--accent)]">build.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)] md:text-base">
            Strong ambition needs habits and standards that survive the excitement of a new idea.
          </p>
        </div>

        <div className="grid border-l border-t border-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col justify-between border-b border-r border-[var(--hairline)] bg-[var(--surface)]/45 p-8 transition-colors hover:bg-[var(--surface)]"
            >
              <span className="font-mono-tech text-[11px] text-[var(--accent)] tabular-nums">
                {item.index}
              </span>
              <div className="mt-10">
                <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.detail}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

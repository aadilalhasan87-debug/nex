import { useState } from "react";
import { motion } from "motion/react";
import { DISCIPLINES, MARQUEE_ITEMS, SKILLS_MATRIX, type SkillItem } from "../data/portfolio";

const FILTERS: Array<"All" | SkillItem["group"]> = ["All", "Hardware", "Software", "Creative"];

const levelBars = (level: SkillItem["level"]) =>
  level === "Demonstrated" ? 3 : level === "Developing" ? 2 : 1;

export function DisciplinesSection() {
  const [filter, setFilter] = useState<"All" | SkillItem["group"]>("All");

  const visibleSkills =
    filter === "All" ? SKILLS_MATRIX : SKILLS_MATRIX.filter((s) => s.group === filter);

  return (
    <section
      id="disciplines"
      className="relative overflow-x-clip border-t border-[var(--hairline)] bg-[var(--surface)]/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <div className="mb-16 max-w-3xl">
          <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
            05 / Technical Foundation
          </p>
          <h2 className="font-display text-[clamp(2.3rem,5.4vw,5rem)] font-light leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
            The disciplines I am{" "}
            <span className="font-serif-editorial italic text-[var(--accent)]">bringing together.</span>
          </h2>
        </div>

        {/* 4 Disciplines Hairline Grid */}
        <div className="grid border-l border-t border-[var(--hairline)] md:grid-cols-2">
          {DISCIPLINES.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between border-b border-r border-[var(--hairline)] bg-[var(--bg)]/55 p-8 md:p-10"
            >
              <div>
                <span className="font-mono-tech text-[11px] text-[var(--accent)] tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display mt-4 text-2xl font-medium tracking-[-0.025em] text-[var(--ink)] md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[var(--hairline)] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink)]/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Kinetic Marquee */}
      <div
        className="my-20 overflow-hidden border-y border-[var(--hairline)] bg-[var(--bg)] py-5"
        aria-hidden="true"
      >
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className={`font-display text-[clamp(1.8rem,3.6vw,3.4rem)] font-light tracking-[-0.03em] ${
                idx % 2 === 1 ? "font-serif-editorial italic text-[var(--accent)]" : "text-[var(--ink)]/85"
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Developing Skill Stack */}
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              Developing skill stack
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              1 bar = Learning · 2 bars = Developing · 3 bars = Demonstrated in finished work
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`relative px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    active ? "text-[#040806]" : "border border-[var(--hairline)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillFilterPill"
                      className="absolute inset-0 bg-[var(--accent)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSkills.map((skill) => {
            const bars = levelBars(skill.level);
            return (
              <motion.div
                layout
                key={skill.name}
                className="border border-[var(--hairline)] bg-[var(--bg)]/80 p-5 transition-colors hover:border-[var(--accent-border)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--ink)]">{skill.name}</span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {skill.group}
                  </span>
                </div>
                <div className="mt-4 flex gap-1.5">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={`h-[2px] flex-1 ${n <= bars ? "bg-[var(--accent)]" : "bg-[var(--hairline-strong)]"}`}
                    />
                  ))}
                </div>
                <span className="font-mono-tech mt-2.5 block text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  {skill.level}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

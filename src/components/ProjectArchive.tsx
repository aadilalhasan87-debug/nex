import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ShieldCheck, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "../data/portfolio";
import { ProjectVisual } from "./ProjectVisual";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function ProjectArchive() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section
      id="work"
      className="relative border-t border-[var(--hairline)] bg-[var(--bg)] px-6 py-24 md:px-12 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
              04 / Selected Work & Practical Exploration
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5.8vw,5.4rem)] font-light leading-[0.96] tracking-[-0.04em] text-[var(--ink)]">
              Projects built with{" "}
              <span className="font-serif-editorial italic text-[var(--accent)]">honest scope.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)] lg:col-span-5 lg:justify-self-end">
            A concept is not a tested prototype, and a prototype is not a launched product. Select any entry to
            inspect its focus, components explored, and exact current stage.
          </p>
        </div>

        {/* Asymmetric editorial project grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => setSelected(project)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: easeEditorial }}
              className="group flex flex-col border border-[var(--hairline)] bg-[var(--surface)]/70 text-left transition-colors hover:border-[var(--accent-border)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <ProjectVisual
                  id={project.id}
                  className="h-full w-full border-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute right-4 top-4 border border-[var(--hairline-strong)] bg-[var(--bg)]/85 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] backdrop-blur-md">
                  {project.status}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                <div>
                  <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                    <span className="tabular-nums">{project.index} / {project.category}</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                  <h3 className="font-display text-3xl font-medium tracking-[-0.03em] text-[var(--ink)] md:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)]">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--hairline)] pt-5">
                  {project.exploredTech.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink)]/70"
                    >
                      · {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex justify-end bg-black/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} details`}
          >
            <motion.aside
              key={selected.id}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--hairline-strong)] bg-[var(--surface)] p-6 md:p-10"
            >
              <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-5">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)] tabular-nums">
                  {selected.index} · {selected.status}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[var(--hairline)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  aria-label="Close drawer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <ProjectVisual id={selected.id} className="aspect-[16/10] w-full" />
              </div>

              <div className="mt-8">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
                  {selected.category}
                </p>
                <h3 className="font-display mt-2 text-4xl font-medium tracking-[-0.03em] text-[var(--ink)] md:text-5xl">
                  {selected.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink)]/82 md:text-base">
                  {selected.summary}
                </p>
              </div>

              <div className="mt-8 border-t border-[var(--hairline)] pt-6">
                <h4 className="font-mono-tech mb-4 text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
                  Core Focus Areas
                </h4>
                <ul className="space-y-2.5 text-sm text-[var(--ink)]/85">
                  {selected.focusAreas.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[var(--hairline)] pt-6">
                <h4 className="font-mono-tech mb-4 text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
                  Components & Domains Explored
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected.exploredTech.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--hairline-strong)] bg-[var(--bg)] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex gap-3 border border-[var(--accent-border)] bg-[var(--accent-soft)] p-5 text-xs leading-relaxed text-[var(--ink)]/90">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <div>
                  <span className="font-mono-tech mb-1 block text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    Honest Status Note
                  </span>
                  {selected.honestScope}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

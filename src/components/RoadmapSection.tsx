import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PILLARS, ROADMAP } from "../data/portfolio";

export function RoadmapSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="roadmap"
      className="relative border-t border-[var(--hairline)] bg-[var(--surface)]/35 px-6 py-24 md:px-12 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
            07 / What I Am Aiming For
          </p>
          <h2 className="font-display text-[clamp(2.3rem,5.4vw,5rem)] font-light leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
            The direction{" "}
            <span className="font-serif-editorial italic text-[var(--accent)]">ahead.</span>
          </h2>
        </div>

        {/* 4 Strategic Pillars */}
        <div className="mb-20 grid gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="bg-[var(--bg)] p-7">
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                {pillar.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{pillar.detail}</p>
            </div>
          ))}
        </div>

        {/* Scroll-Drawn Hairline Roadmap */}
        <div ref={timelineRef} className="relative pl-10 md:ml-16 md:pl-14">
          <div className="absolute bottom-0 left-0 top-0 w-[1px] bg-[var(--hairline-strong)]" />
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute bottom-0 left-0 top-0 w-[1.5px] bg-[var(--accent)]"
          />

          <div className="space-y-14">
            {ROADMAP.map((step) => (
              <motion.article
                key={step.phase}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid gap-3 border-b border-[var(--hairline)] pb-12 last:border-b-0 md:grid-cols-12 md:items-baseline"
              >
                <span className="absolute -left-[45px] top-2 h-2.5 w-2.5 rounded-full border border-[var(--accent)] bg-[var(--bg)] md:-left-[61px]" />
                <div className="md:col-span-3">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[var(--accent)]">
                    {step.index} / {step.phase}
                  </span>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-[var(--ink)] md:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] md:text-base">
                    {step.detail}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

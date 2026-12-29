import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, type MotionValue } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { FRAME_COUNT, PROFILE, getFramePath } from "../data/portfolio";

interface HeroSequenceProps {
  onLoadProgress: (progress: number) => void;
  onInitialReady: () => void;
}

function Chapter({
  progress,
  range,
  output = [0, 1, 1, 0],
  align = "left",
  initiallyInteractive = false,
  children,
}: {
  progress: MotionValue<number>;
  range: number[];
  output?: number[];
  align?: "left" | "right" | "center";
  initiallyInteractive?: boolean;
  children: React.ReactNode;
}) {
  const opacity = useTransform(progress, range, output);
  const yOutput = range.length === 3 ? [0, 0, -28] : [34, 0, 0, -28];
  const y = useTransform(progress, range, yOutput);
  const [interactive, setInteractive] = useState(initiallyInteractive);

  useMotionValueEvent(progress, "change", (v) => {
    const start = range[0] ?? 0;
    const end = range[range.length - 1] ?? 1;
    setInteractive(v >= start && v <= end);
  });

  const alignClass =
    align === "right"
      ? "items-end text-right"
      : align === "center"
        ? "items-center text-center"
        : "items-start text-left";

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-end px-6 pb-16 pt-28 md:px-12 md:pb-20 lg:px-16 ${alignClass} ${
        interactive ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {children}
    </motion.div>
  );
}

export function HeroSequence({ onLoadProgress, onInitialReady }: HeroSequenceProps) {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(FRAME_COUNT).fill(null));
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const [displayFrame, setDisplayFrame] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    targetFrameRef.current = Math.min(FRAME_COUNT - 1, Math.max(0, latest * (FRAME_COUNT - 1)));
  });

  // Preload keyframes first for instant reveal, then stream remaining frames
  useEffect(() => {
    let cancelled = false;
    let readyFired = false;
    const priorityIndices: number[] = [];
    const restIndices: number[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      if (i === 0 || i % 12 === 0 || i === FRAME_COUNT - 1) priorityIndices.push(i);
      else restIndices.push(i);
    }

    let priorityLoaded = 0;
    const fireReady = () => {
      if (!readyFired && !cancelled) {
        readyFired = true;
        onLoadProgress(100);
        onInitialReady();
      }
    };

    // Safety cap so slow connections never stall on the preloader
    const safetyTimer = window.setTimeout(fireReady, 1800);

    const drawNearestFrame = (idx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let img = imagesRef.current[idx];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          const lo = imagesRef.current[idx - offset];
          if (lo && lo.complete && lo.naturalWidth > 0) {
            img = lo;
            break;
          }
          const hi = imagesRef.current[idx + offset];
          if (hi && hi.complete && hi.naturalWidth > 0) {
            img = hi;
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.fillStyle = "#040806";
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const loadIndex = (i: number, isPriority: boolean) => {
      const img = new Image();
      img.decoding = "async";
      img.src = getFramePath(i);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[i] = img;
        if (i === 0) drawNearestFrame(0);
        if (isPriority) {
          priorityLoaded += 1;
          const pct = Math.min(100, Math.round((priorityLoaded / priorityIndices.length) * 100));
          onLoadProgress(pct);
          if (priorityLoaded >= priorityIndices.length) {
            window.clearTimeout(safetyTimer);
            fireReady();
          }
        }
      };
      img.onerror = () => {
        if (cancelled || !isPriority) return;
        priorityLoaded += 1;
        if (priorityLoaded >= priorityIndices.length) {
          window.clearTimeout(safetyTimer);
          fireReady();
        }
      };
    };

    priorityIndices.forEach((i) => loadIndex(i, true));
    const restTimer = window.setTimeout(() => {
      if (!cancelled) restIndices.forEach((i) => loadIndex(i, false));
    }, 120);

    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      drawNearestFrame(Math.round(currentFrameRef.current));
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let lastShown = -1;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = () => {
      const target = targetFrameRef.current;
      const cur = currentFrameRef.current;
      const next = prefersReduced ? target : cur + (target - cur) * 0.14;
      currentFrameRef.current = next;

      const rounded = Math.round(next);
      drawNearestFrame(rounded);
      if (rounded !== lastShown) {
        lastShown = rounded;
        setDisplayFrame(rounded + 1);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      window.clearTimeout(restTimer);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, [onInitialReady, onLoadProgress]);

  return (
    <section
      id="origin"
      ref={containerRef}
      className="relative h-[460vh] w-full bg-[var(--bg)]"
      aria-label="Cinematic Introduction"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />

        {/* Filmic emerald-obsidian grading & edge vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, transparent 32%, rgba(4,8,6,0.68) 78%, rgba(4,8,6,0.96) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[56vh]"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(4,8,6,0.45) 40%, rgba(4,8,6,0.92) 86%, var(--bg) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32"
          style={{
            background: "linear-gradient(180deg, rgba(4,8,6,0.82) 0%, transparent 100%)",
          }}
        />

        {/* Cinema Registration HUD */}
        <div className="pointer-events-none absolute inset-x-6 top-20 z-20 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--muted)] md:inset-x-12">
          <span className="hidden sm:inline">{PROFILE.eyebrow}</span>
          <span className="flex items-center gap-2 text-[var(--accent)] tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            FRAME {String(displayFrame).padStart(3, "0")} / {FRAME_COUNT}
          </span>
        </div>

        {/* Chapter 0: Title Hero */}
        <Chapter
          progress={scrollYProgress}
          range={[0, 0.13, 0.21]}
          output={[1, 1, 0]}
          align="left"
          initiallyInteractive
        >
          <div className="max-w-5xl">
            <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.26em] text-[var(--accent)]">
              {PROFILE.subtitle}
            </p>
            <h1 className="font-display text-[clamp(3.3rem,10vw,9.4rem)] font-medium leading-[0.88] tracking-[-0.045em] text-[var(--ink)]">
              {PROFILE.first}
              <br />
              <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                {PROFILE.last}
              </span>
            </h1>
            <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-sm leading-relaxed text-[var(--ink)]/82 md:text-base">
                {PROFILE.lead}
              </p>
              <a
                href="#work"
                className="inline-flex w-fit items-center gap-2 border border-[var(--accent-border)] bg-[var(--bg)]/60 px-5 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] backdrop-blur-md transition-colors hover:bg-[var(--accent)] hover:text-[#040806]"
              >
                Explore Work <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="font-mono-tech mt-8 text-[10px] uppercase tracking-[0.28em] text-[var(--muted)]">
              Scroll to scrub sequence ↓
            </p>
          </div>
        </Chapter>

        {/* Chapter 1: 01 / Who I Am */}
        <Chapter progress={scrollYProgress} range={[0.21, 0.29, 0.41, 0.49]} align="right">
          <div className="max-w-2xl">
            <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
              01 / The Person Behind The Work
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5.2vw,4.8rem)] font-light leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
              Moving beyond using technology—
              <span className="font-serif-editorial italic text-[var(--accent)]">learning to create it.</span>
            </h2>
            <p className="ml-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--ink)]/80 md:text-base">
              I am a young innovator and hands-on learner drawn to systems that move, sense, respond and solve
              real problems—connecting mechanics, electronics, code, design and entrepreneurship.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              {PROFILE.foundations.map((f) => (
                <span
                  key={f.label}
                  className="border border-[var(--hairline-strong)] bg-[var(--bg)]/70 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink)] backdrop-blur-md"
                >
                  {f.label}
                </span>
              ))}
            </div>
          </div>
        </Chapter>

        {/* Chapter 2: 02 / Builder's Mindset */}
        <Chapter progress={scrollYProgress} range={[0.49, 0.56, 0.69, 0.76]} align="left">
          <div className="max-w-2xl">
            <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
              02 / How I Emerged
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4.6rem)] font-light leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
              Inputs become signals.{" "}
              <span className="font-serif-editorial italic text-[var(--accent)]">Code becomes action.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--ink)]/80 md:text-base">
              Instead of stopping at “this would be cool to build,” entrepreneurial thinking changed the
              questions I ask: Who needs it? What problem does it solve? What makes it reliable and worth choosing?
            </p>
          </div>
        </Chapter>

        {/* Chapter 3: 03 / Manifesto & Lab */}
        <Chapter progress={scrollYProgress} range={[0.76, 0.84, 0.96, 1.0]} align="center">
          <div className="max-w-4xl">
            <p className="font-mono-tech mb-5 text-[11px] uppercase tracking-[0.26em] text-[var(--accent)]">
              03 / Direction & Lab Archive
            </p>
            <blockquote className="font-serif-editorial text-[clamp(2.1rem,5.4vw,4.9rem)] italic leading-[1.06] text-[var(--ink)]">
              “{PROFILE.quote}”
            </blockquote>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[var(--muted)]">
              {PROFILE.recordNote} Concepts, experiments and long-term ambitions are labeled honestly below.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-[var(--accent)] px-6 py-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#040806] transition-transform hover:scale-[1.02]"
              >
                Inspect Selected Work <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#innovata"
                className="inline-flex items-center gap-2 border border-[var(--hairline-strong)] bg-[var(--bg)]/60 px-6 py-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Innovata Vision
              </a>
            </div>
          </div>
        </Chapter>
      </div>
    </section>
  );
}

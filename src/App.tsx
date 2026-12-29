import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { HeroSequence } from "./components/HeroSequence";
import { ProjectArchive } from "./components/ProjectArchive";
import { DisciplinesSection } from "./components/DisciplinesSection";
import { InnovataSection } from "./components/InnovataSection";
import { RoadmapSection } from "./components/RoadmapSection";
import { PrinciplesSection } from "./components/PrinciplesSection";
import { FooterSection } from "./components/FooterSection";

export default function App() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [preloaderVisible, setPreloaderVisible] = useState(true);

  const handleLoadProgress = useCallback((pct: number) => {
    setLoadProgress((prev) => Math.max(prev, pct));
  }, []);

  const handleInitialReady = useCallback(() => {
    window.setTimeout(() => setPreloaderVisible(false), 260);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <div className="film-grain" aria-hidden="true" />
        <Preloader visible={preloaderVisible} progress={loadProgress} />
        <Navbar />
        <main>
          <HeroSequence
            onLoadProgress={handleLoadProgress}
            onInitialReady={handleInitialReady}
          />
          <ProjectArchive />
          <DisciplinesSection />
          <InnovataSection />
          <RoadmapSection />
          <PrinciplesSection />
        </main>
        <FooterSection />
      </div>
    </MotionConfig>
  );
}

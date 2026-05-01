"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";

type ScrollState = {
  /** 0..1 normalized over the full document */
  progress: number;
  /** raw scrollY in px */
  y: number;
};

const ScrollCtx = createContext<ScrollState>({ progress: 0, y: 0 });

export function useScrollProgress() {
  return useContext(ScrollCtx);
}

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ScrollState>({ progress: 0, y: 0 });
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: !reduce,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    let raf = 0;
    function loop(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    function onScroll(e: { scroll: number; limit: number }) {
      const p = e.limit > 0 ? e.scroll / e.limit : 0;
      setState({ progress: Math.max(0, Math.min(1, p)), y: e.scroll });
    }
    lenis.on("scroll", onScroll);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <ScrollCtx.Provider value={state}>{children}</ScrollCtx.Provider>;
}

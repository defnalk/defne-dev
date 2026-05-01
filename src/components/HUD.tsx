"use client";

import { motion } from "framer-motion";
import { useScrollProgress } from "./ScrollProvider";
import { activeSectionIndex, streamTemperature } from "@/lib/scroll";
import { SECTIONS } from "../../content/site";

function tempColor(c: number): string {
  // Cold (40C) -> blue, warm (100C) -> teal, hot (180C+) -> orange
  if (c < 70) return "#5eaaff";
  if (c < 130) return "#5cd0c5";
  if (c < 180) return "#ffb347";
  return "#ff7a3d";
}

export default function HUD() {
  const { progress } = useScrollProgress();
  const t = streamTemperature(progress);
  const idx = activeSectionIndex(progress);
  const color = tempColor(t);

  return (
    <aside
      aria-hidden
      className="hidden md:flex pointer-events-none fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-6 select-none"
    >
      <div className="pointer-events-auto rounded-xl bg-ink-900/60 backdrop-blur-md border border-white/5 px-4 py-3 shadow-glow">
        <div className="text-[10px] uppercase tracking-widest2 text-steam-300/70">
          Stream Temp
        </div>
        <div className="flex items-baseline gap-1">
          <motion.span
            key={Math.round(t)}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="text-3xl font-light tabular-nums"
            style={{ color }}
          >
            {t.toFixed(0)}
          </motion.span>
          <span className="text-xs text-steam-300/60">°C</span>
        </div>
        {/* gauge bar */}
        <div className="mt-2 h-1 w-32 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${Math.min(100, (t / 250) * 100)}%`,
              background: `linear-gradient(90deg, #5eaaff, ${color})`,
            }}
          />
        </div>
      </div>

      <ol className="pointer-events-auto flex flex-col gap-2 items-end pr-1">
        {SECTIONS.map((s, i) => {
          const active = i === idx;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="group flex items-center gap-3 text-[10px] uppercase tracking-widest2"
              >
                <span
                  className={`transition-colors ${
                    active ? "text-steam-50" : "text-steam-300/40 group-hover:text-steam-200"
                  }`}
                >
                  {s.label}
                </span>
                <span
                  className={`block h-px transition-all ${
                    active ? "w-10 bg-steam-50" : "w-5 bg-steam-300/30 group-hover:w-8"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}

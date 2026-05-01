"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS, type Project } from "../../../content/site";
import { Section } from "./Section";
import VideoLightbox from "../ui/VideoLightbox";

const accentBg: Record<Project["accent"], string> = {
  hot:  "from-accent-hot/15 to-transparent",
  warm: "from-accent-warm/15 to-transparent",
  cool: "from-accent-cool/15 to-transparent",
  cold: "from-accent-cold/15 to-transparent",
};

const accentText: Record<Project["accent"], string> = {
  hot:  "text-accent-hot",
  warm: "text-accent-warm",
  cool: "text-accent-cool",
  cold: "text-accent-cold",
};

export default function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [demo, setDemo] = useState<string | undefined>();

  function scrollBy(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  }

  return (
    <Section id="projects" eyebrow="04 / Projects">
      <div className="flex items-end justify-between mb-10 gap-6">
        <h2 className="text-3xl md:text-4xl font-light text-steam-50 max-w-xl">
          Things I&rsquo;ve shipped or am shipping.
        </h2>
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => scrollBy(-1)}
            aria-label="Scroll projects left"
            className="h-10 w-10 rounded-full border border-white/10 hover:border-white/30 transition-colors"
          >
            ‹
          </button>
          <button
            onClick={() => scrollBy(1)}
            aria-label="Scroll projects right"
            className="h-10 w-10 rounded-full border border-white/10 hover:border-white/30 transition-colors"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        data-lenis-prevent
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 -mx-6 px-6 md:-mx-10 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PROJECTS.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="snap-start shrink-0 w-[80vw] md:w-[420px] rounded-2xl border border-white/8 bg-ink-900/60 backdrop-blur p-6 flex flex-col"
          >
            <div className={`relative h-44 rounded-xl overflow-hidden mb-5 bg-gradient-to-br ${accentBg[p.accent]} bg-ink-800`}>
              <div className={`absolute inset-0 flex items-center justify-center ${accentText[p.accent]}`}>
                <span className="text-3xl md:text-4xl font-light tracking-widest2">{p.brand}</span>
              </div>
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-xl pointer-events-none" />
            </div>
            <h3 className="text-xl text-steam-50 mb-2">{p.name}</h3>
            <p className="text-sm text-steam-200/70 leading-relaxed flex-1">{p.blurb}</p>
            <div className="mt-5 flex items-center gap-3">
              {p.demoUrl ? (
                <button
                  onClick={() => setDemo(p.demoUrl)}
                  className="px-4 py-2 rounded-full bg-steam-50 text-ink-950 text-xs uppercase tracking-widest2 hover:bg-white"
                >
                  Play demo
                </button>
              ) : null}
              {p.href ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs uppercase tracking-widest2 text-steam-300/70 hover:text-steam-100"
                >
                  Repo →
                </a>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>

      <VideoLightbox open={!!demo} src={demo} onClose={() => setDemo(undefined)} />
    </Section>
  );
}

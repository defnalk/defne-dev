"use client";

import { motion } from "framer-motion";
import { RESEARCH } from "../../../content/site";
import { Section } from "./Section";

export default function Research() {
  return (
    <Section id="research" eyebrow="03 / Research">
      <h2 className="text-3xl md:text-4xl font-light text-steam-50 mb-12 max-w-xl">
        What I&rsquo;ve been investigating.
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {RESEARCH.map((r, i) => (
          <motion.article
            key={r.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            className="group rounded-2xl border border-white/8 bg-ink-900/40 backdrop-blur p-6 hover:border-steam-50/20 hover:bg-ink-800/50 transition-colors"
          >
            <div className="flex items-center justify-between text-[10px] uppercase tracking-widest2 text-steam-300/50 mb-4">
              <span>{r.org}</span>
              <span>{r.year}</span>
            </div>
            <h3 className="text-lg text-steam-50 leading-snug mb-3">{r.title}</h3>
            <p className="text-sm text-steam-200/70 leading-relaxed">{r.abstract}</p>
            {r.link ? (
              <a
                href={r.link}
                className="mt-5 inline-block text-xs text-accent-cool hover:text-accent-cold tracking-wide"
              >
                Read more →
              </a>
            ) : null}
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

"use client";

import { motion } from "framer-motion";
import { CONTACTS, SITE } from "../../../content/site";
import { Section } from "./Section";

const ICONS: Record<string, React.ReactNode> = {
  email: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 6h18v12H3z" />
      <path d="m3 7 9 7 9-7" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-.95 1.84-1.95 3.8-1.95 4.06 0 4.81 2.4 4.81 5.51V21H18.5v-5.6c0-1.34-.03-3.07-1.97-3.07-1.98 0-2.28 1.45-2.28 2.96V21H10z"/>
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.55v-2.07c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.04 1.78 2.72 1.27 3.39.97.1-.76.4-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.5 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.41-5.27 5.7.41.36.77 1.06.77 2.13v3.16c0 .31.21.66.79.55A11.5 11.5 0 0 0 12 .5Z"/>
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M23.5 7.2a3 3 0 0 0-2.1-2.1C19.5 4.5 12 4.5 12 4.5s-7.5 0-9.4.6A3 3 0 0 0 .5 7.2C0 9.1 0 12 0 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8ZM9.6 15.6V8.4l6.4 3.6-6.4 3.6Z"/>
    </svg>
  ),
};

export default function Contact() {
  return (
    <Section id="contact" eyebrow="06 / Contact">
      <div className="max-w-2xl">
        <h2 className="text-3xl md:text-5xl font-light text-steam-50 mb-6">
          Let&rsquo;s talk decarbonisation, software, or both.
        </h2>
        <p className="text-steam-200/70 text-base md:text-lg mb-12 max-w-xl">
          Best reached by email. I read everything; I reply to most things.
          You can also find me at <span className="text-steam-50">{SITE.email}</span>.
        </p>

        <div className="flex flex-wrap gap-4">
          {CONTACTS.map((c, i) => (
            <motion.a
              key={c.id}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={c.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group h-14 w-14 rounded-full border border-white/10 bg-ink-900/60 backdrop-blur flex items-center justify-center text-steam-200 hover:text-white hover:border-steam-50/40 hover:bg-white/5 transition-colors"
            >
              {ICONS[c.id]}
              <span className="sr-only">{c.label}</span>
            </motion.a>
          ))}
        </div>

        <p className="mt-24 text-[10px] uppercase tracking-widest2 text-steam-300/40">
          © {new Date().getFullYear()} {SITE.name}. Built in Next.js, R3F, Lenis.
        </p>
      </div>
    </Section>
  );
}

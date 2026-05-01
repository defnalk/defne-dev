"use client";

import { motion } from "framer-motion";
import { SITE } from "../../../content/site";
import { Section } from "./Section";

export default function Home() {
  return (
    <Section id="home" eyebrow="01 / Feed">
      <div className="max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-light text-[clamp(2.4rem,7vw,5.6rem)] leading-[1.02] tracking-widest2 uppercase text-steam-50"
        >
          {SITE.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-lg md:text-xl text-steam-200/80 max-w-xl"
        >
          {SITE.tagline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="mt-14 flex items-center gap-3 text-[10px] uppercase tracking-widest2 text-steam-300/50"
        >
          <span className="block h-px w-6 bg-steam-300/30" />
          <span>Scroll to walk the flowsheet</span>
        </motion.div>
      </div>
    </Section>
  );
}

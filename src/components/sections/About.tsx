"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT, SITE } from "../../../content/site";
import { Section } from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="02 / About">
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-10 md:gap-16 items-start">
        <div>
          <h2 className="text-3xl md:text-4xl font-light text-steam-50 mb-8 max-w-xl">
            I design processes and write the code that helps me design them.
          </h2>
          {ABOUT.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="text-steam-200/75 text-base md:text-[17px] leading-relaxed mb-5 max-w-xl"
            >
              {p}
            </motion.p>
          ))}
          <a
            href={SITE.cvUrl}
            download
            className="inline-flex items-center gap-3 mt-6 px-5 py-3 rounded-full border border-white/10 hover:border-steam-50/40 hover:bg-white/5 transition-colors text-sm tracking-wide"
          >
            <span>Download CV</span>
            <span className="text-steam-300/60">PDF</span>
          </a>
        </div>

        <div className="md:justify-self-end w-full max-w-xs">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-ink-800">
            <Image
              src={SITE.portrait}
              alt={`Portrait of ${SITE.name}`}
              fill
              sizes="(min-width:768px) 320px, 80vw"
              className="object-cover grayscale contrast-110"
              priority={false}
            />
          </div>
          <div className="mt-3 text-[10px] uppercase tracking-widest2 text-steam-300/50">
            London / Istanbul
          </div>
        </div>
      </div>
    </Section>
  );
}

"use client";

import { type ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative min-h-screen w-full flex items-center ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-24">
        {eyebrow ? (
          <div className="mb-8 flex items-center gap-3 text-[10px] uppercase tracking-widest2 text-steam-300/60">
            <span className="block h-px w-8 bg-steam-300/40" />
            <span>{eyebrow}</span>
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

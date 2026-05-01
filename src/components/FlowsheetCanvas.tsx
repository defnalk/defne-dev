"use client";

import dynamic from "next/dynamic";

const Scene = dynamic(() => import("./flowsheet/Scene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Wraps the R3F scene in a fixed full-viewport layer that sits behind
 * page content. Hidden on small screens (mobile gets an SVG fallback).
 */
export default function FlowsheetCanvas() {
  return (
    <div
      aria-hidden
      className="hidden md:block fixed inset-0 -z-0 pointer-events-none"
    >
      <Scene />
    </div>
  );
}

import { SECTIONS, type Section } from "../../content/site";

/**
 * Each section gets an equal slice of the scrollable document.
 * Returns the active section index given progress in [0,1].
 */
export function activeSectionIndex(progress: number): number {
  const n = SECTIONS.length;
  const i = Math.floor(progress * n);
  return Math.min(n - 1, Math.max(0, i));
}

/**
 * Linearly interpolates the stream temperature across sections based on
 * scroll progress, so the HUD reading changes smoothly between anchors.
 */
export function streamTemperature(progress: number): number {
  const temps = SECTIONS.map((s: Section) => s.streamTempC);
  const n = temps.length;
  if (n === 0) return 25;
  const x = Math.min(0.9999, Math.max(0, progress)) * (n - 1);
  const i = Math.floor(x);
  const t = x - i;
  return temps[i] * (1 - t) + temps[Math.min(n - 1, i + 1)] * t;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

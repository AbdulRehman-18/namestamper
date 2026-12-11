import type { PRNG } from "./prng.js";
import type { MascotId } from "./types.js";

export interface MascotDef {
  id: MascotId;
  render: (
    cx: number,
    cy: number,
    stroke: string,
    fill: string,
    accent: string,
    scale?: number,
    accentOpacity?: number
  ) => string;
}

type MascotArtwork = (stroke: string, fill: string, accentPaint: string) => string;

const artwork: Record<MascotId, MascotArtwork> = {
  cat: (stroke, fill, accentPaint) => `
    <path d="M-18 1-19-18l13 8a28 28 0 0 1 12 0l13-8-1 19c5 10-4 17-18 17S-23 11-18 1Z" fill="${fill}"/>
    <path d="m-15-12 6 4-6 3Zm30 0-6 4 6 3Z" ${accentPaint} stroke="none"/>
    <path d="M-11 1q3-4 6 0m10 0q3-4 6 0M-4 7q2 3 4-1 2 4 4 1m-19 0-7-2m7 6-6 2m36-6 7-2m-7 6 6 2" fill="none"/>
    <path d="M-2 4h4L0 6Z" fill="${stroke}" stroke="none"/>`,
  coffee: (_stroke, fill, accentPaint) => `
    <path d="M13-3h6a5 5 0 0 1 0 10h-7M-10-12c-5-5 5-5 1-10M0-12c-5-5 5-5 1-10" fill="none"/>
    <path d="M-16-7h31v9a13 13 0 0 1-13 13h-5A13 13 0 0 1-16 2Z" fill="${fill}"/>
    <ellipse cx="-.5" cy="-7" rx="15.5" ry="3.5" ${accentPaint}/>
    <path d="M-20 18h39M-7 4q3 4 6 0 3 4 6 0" fill="none"/>`,
  heart: (_stroke, fill, accentPaint) => `
    <path d="M0 18C-4 15-19 5-19-5c0-12 14-15 19-5 5-10 19-7 19 5 0 10-15 20-19 23Z" ${accentPaint}/>
    <path d="M-14-5c0-5 4-7 7-5M1 11l5-4" stroke="${fill}" fill="none"/>
    <path d="M12-4q1 5-3 9" fill="none"/>`,
  sun: (_stroke, fill, accentPaint) => `
    <path d="M0-22v5M0 17v5M-22 0h5m34 0h5m-37-15 4 4m22 22 4 4m0-30-4 4m-22 22-4 4" fill="none"/>
    <circle r="12" ${accentPaint}/>
    <path d="M-7-3a7 7 0 0 1 8-5" fill="none" stroke="${fill}"/>
    <path d="M-4 1v1m8-1v1m-7 3q3 3 6 0" fill="none"/>`,
  book: (_stroke, fill, accentPaint) => `
    <path d="M-19-9h38v24H-19Z" ${accentPaint}/>
    <path d="M0-10q-8-7-16-3v24q8-3 16 3 8-6 16-3v-24q-8-4-16 3Z" fill="${fill}"/>
    <path d="M0-10v24M-12-6q4-1 8 2m-8 3q4-1 8 2m-8 3q4-1 8 2m8-10q4-3 8-2M4 1q4-3 8-2m-8 7q4-3 8-2" fill="none" stroke-width="1.3"/>`,
  smile: (stroke, fill, accentPaint) => `
    <circle r="18" fill="${fill}"/>
    <path d="M-11 3h22a11 11 0 0 1-22 0Z" ${accentPaint}/>
    <path d="M-6-5v1M6-5v1" stroke-width="3"/>
    <path d="m-19-17 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="${stroke}" stroke="none"/>`,
  moon: (_stroke, fill, accentPaint) => `
    <path d="M3-17A18 18 0 1 0 17 8 15 15 0 0 1 3-17Z" ${accentPaint}/>
    <path d="M12-15c0 6 2 8 7 8-5 0-7 2-7 7 0-5-2-7-7-7 5 0 7-2 7-8Z" fill="${fill}"/>
    <path d="M-12 2a12 12 0 0 0 7 10" fill="none"/>`,
  spark: (_stroke, fill, accentPaint) => `
    <path d="M0-21C2-7 7-2 21 0 7 2 2 7 0 21-2 7-7 2-21 0-7-2-2-7 0-21Z" ${accentPaint}/>
    <path d="M0-7 3 0 0 7-3 0Z" fill="${fill}"/>
    <path d="m-16-17 4 4m25 25 4 4m-1-33-4 4m-25 25-4 4" fill="none"/>`,
  bear: (stroke, fill, accentPaint) => `
    <circle cx="-11" cy="-11" r="5.5" fill="${fill}"/>
    <circle cx="11" cy="-11" r="5.5" fill="${fill}"/>
    <circle cx="-11" cy="-11" r="2.5" ${accentPaint} stroke="none"/>
    <circle cx="11" cy="-11" r="2.5" ${accentPaint} stroke="none"/>
    <ellipse cx="0" cy="2" rx="15" ry="13.5" fill="${fill}"/>
    <ellipse cx="0" cy="6" rx="6.5" ry="4.5" ${accentPaint}/>
    <path d="M-5.5-2v1.5M5.5-2v1.5" stroke-width="2.6"/>
    <ellipse cx="0" cy="3.5" rx="2.2" ry="1.5" fill="${stroke}" stroke="none"/>
    <path d="M-2.5 7q2.5 2.5 5 0" fill="none"/>`,
  ghost: (_stroke, fill, accentPaint) => `
    <path d="M-13 15V-2a13 13 0 0 1 26 0v17l-5-4-5 4-6-4-5 4-5-4Z" fill="${fill}"/>
    <circle cx="-7" cy="2.5" r="2" ${accentPaint} stroke="none"/>
    <circle cx="7" cy="2.5" r="2" ${accentPaint} stroke="none"/>
    <path d="M-4.5-2.5v1.5M4.5-2.5v1.5" stroke-width="2.6"/>
    <ellipse cx="0" cy="2.5" rx="2" ry="2.4" fill="none"/>`,
  rocket: (_stroke, fill, accentPaint) => `
    <path d="M-7 7l-6 6 6-1Z" ${accentPaint}/>
    <path d="M7 7l6 6-6-1Z" ${accentPaint}/>
    <path d="M0-17c7 6 9 16 7 27H-7c-2-11 0-21 7-27Z" fill="${fill}"/>
    <circle cx="0" cy="-3" r="4.2" ${accentPaint}/>
    <path d="M-3.5 11q3.5 8 7 0" ${accentPaint}/>`,
  camera: (stroke, fill, accentPaint) => `
    <path d="M-7-10l3-4h8l3 4Z" ${accentPaint}/>
    <rect x="-15" y="-10" width="30" height="22" rx="4" fill="${fill}"/>
    <circle cx="0" cy="1" r="6.8" ${accentPaint}/>
    <circle cx="0" cy="1" r="3" fill="${fill}"/>
    <circle cx="9.5" cy="-5" r="1.5" fill="${stroke}" stroke="none"/>`,
  trophy: (_stroke, fill, accentPaint) => `
    <path d="M-10-11c-7 0-6 13 1 13m19-13c7 0 6 13-1 13" fill="none"/>
    <path d="M-10-13h20l-3 16c-1 5-13 5-14 0Z" ${accentPaint}/>
    <path d="M0 6v7m-7 1h14" fill="none" stroke-width="2.4"/>
    <path d="M0-8l1.6 3.5L5.2-4 2.6-1.5 3.2 2 0 .2-3.2 2l.6-3.5L-5.2-4l3.6-.5Z" fill="${fill}" stroke="none"/>`,
  shiba: (stroke, fill, accentPaint) => `
    <path d="M-15 4c-2-10 2-18 5-21l6 7q4-1 8 0l6-7c3 3 7 11 5 21 0 8-7 12-15 12S-15 12-15 4Z" ${accentPaint}/>
    <path d="M-12 5c2-6 7-6 12-2 5-4 10-4 12 2-1 7-6 10-12 10s-11-3-12-10Z" fill="${fill}" stroke="none"/>
    <path d="M-5.5-2v1.5M5.5-2v1.5" stroke-width="2.6"/>
    <ellipse cx="0" cy="4" rx="2.2" ry="1.5" fill="${stroke}" stroke="none"/>
    <path d="M-3 8q3 2.5 6 0" fill="none"/>`,
};

export const MASCOTS: readonly MascotDef[] = (Object.keys(artwork) as MascotId[]).map((id) => ({
  id,
  render: (cx, cy, stroke, fill, accent, scale = 1, accentOpacity = 1) => `
    <g transform="translate(${cx} ${cy}) scale(${scale})" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      ${artwork[id](stroke, fill, `fill="${accent}" fill-opacity="${accentOpacity}"`)}
    </g>`,
}));

export function renderHankoMaze(
  cx: number,
  cy: number,
  color: string,
  rng: PRNG,
  monogram: string
): string {
  const rotation = Math.floor(rng() * 4) * 90;
  const inset = 22 + Math.floor(rng() * 5);
  const returnY = 10 + Math.floor(rng() * 5);
  return `
    <g transform="translate(${cx} ${cy})">
      <rect x="-46" y="-46" width="92" height="92" rx="10" fill="${color}"/>
      <g transform="rotate(${rotation})" fill="none" stroke="var(--paper, #fff)" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round">
        <path d="M-37 25V-37H${inset}V-24H-${inset}V${returnY}h-6M37-25V37H-${inset}V24H${inset}V-${returnY}h6"/>
        <path d="M-37 34v3h3m71-71v-3h-3"/>
      </g>
      <text y="8" text-anchor="middle" fill="var(--paper, #fff)" font-family="Georgia,serif" font-weight="bold" font-size="23">${monogram}</text>
    </g>`;
}

export function extractMonogram(seed: string): string {
  const trimmed = seed.trim();
  if (!trimmed) return "MK";

  const words = trimmed.split(/[\s._-]+/).filter(Boolean);
  if (words.length >= 2) {
    const first = Array.from(words[0] ?? "")[0] ?? "";
    const second = Array.from(words[1] ?? "")[0] ?? "";
    const joined = (first + second).toUpperCase();
    if (joined.length > 0) return joined;
  }

  const clean = trimmed.replace(/[^a-zA-Z0-9]/g, "");
  if (clean.length >= 2) {
    return clean.slice(0, 3).toUpperCase();
  }
  return Array.from(trimmed).slice(0, 2).join("").toUpperCase();
}

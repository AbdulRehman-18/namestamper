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
    scale?: number
  ) => string;
}

/**
 * Studio-grade, bold-stroked vector mascots with clean proportions and subtle highlights.
 */
export const MASCOTS: readonly MascotDef[] = [
  {
    id: "cat",
    render: (cx, cy, stroke, fill, accent, scale = 1) => `
      <g transform="translate(${cx} ${cy}) scale(${scale})" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <!-- Soft chubby head & ears -->
        <path d="M -16 7 C -18 -5 -15 -14 -12 -18 L -5 -11 C -2 -12 2 -12 5 -11 L 12 -18 C 15 -14 18 -5 16 7 C 15 15 8 18 0 18 C -8 18 -15 15 -16 7 Z" fill="${fill}" />
        <!-- Inner ear triangles -->
        <path d="M -11 -13 L -7 -9 L -11 -7 Z" fill="${accent}" stroke="none" />
        <path d="M 11 -13 L 7 -9 L 11 -7 Z" fill="${accent}" stroke="none" />
        <!-- Rosy cheeks -->
        <ellipse cx="-10" cy="5" rx="2.8" ry="1.8" fill="${accent}" opacity="0.55" stroke="none" />
        <ellipse cx="10" cy="5" rx="2.8" ry="1.8" fill="${accent}" opacity="0.55" stroke="none" />
        <!-- Expressive eyes -->
        <circle cx="-6" cy="0" r="2.6" fill="${stroke}" stroke="none" />
        <circle cx="6" cy="0" r="2.6" fill="${stroke}" stroke="none" />
        <circle cx="-6.8" cy="-0.8" r="0.9" fill="#ffffff" stroke="none" />
        <circle cx="5.2" cy="-0.8" r="0.9" fill="#ffffff" stroke="none" />
        <!-- Cute nose & w-mouth -->
        <ellipse cx="0" cy="3.2" rx="1.8" ry="1.2" fill="${accent}" stroke="none" />
        <path d="M -3.5 6 Q -1.5 8.5 0 5.5 Q 1.5 8.5 3.5 6" fill="none" stroke-width="1.9" />
        <!-- Whiskers -->
        <path d="M -19 2 L -13 3 M -19 6.5 L -13 6 M 19 2 L 13 3 M 19 6.5 L 13 6" stroke-width="1.7" />
      </g>`,
  },
  {
    id: "coffee",
    render: (cx, cy, stroke, fill, accent, scale = 1) => `
      <g transform="translate(${cx} ${cy}) scale(${scale})" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <!-- Rising steam curls -->
        <path d="M -5 -14 Q -7 -18 -4 -21 M 3 -14 Q 1 -18 4 -21" fill="none" stroke-width="1.9" opacity="0.75" />
        <!-- Cup body -->
        <path d="M -12 -5 H 12 L 9 17 H -9 Z" fill="${fill}" />
        <!-- Sleeve -->
        <path d="M -11 1 H 11 L 10 10 H -10 Z" fill="${accent}" />
        <!-- Lid -->
        <path d="M -14 -5 H 14 L 12 -10 H -12 Z" fill="${accent}" />
        <path d="M -8 -10 L -6 -13 H 6 L 8 -10" fill="${fill}" />
        <!-- Mini heart on sleeve -->
        <path d="M 0 8 C -3 6 -4 4 -2.5 3 C -1.5 2.2 -0.3 3 0 3.8 C 0.3 3 1.5 2.2 2.5 3 C 4 4 3 6 0 8 Z" fill="${fill}" stroke="none" />
      </g>`,
  },
  {
    id: "heart",
    render: (cx, cy, stroke, fill, accent, scale = 1) => `
      <g transform="translate(${cx} ${cy}) scale(${scale})" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 0 16 C -14 7 -18 -3 -14 -11 C -10 -17 -2 -14 0 -8 C 2 -14 10 -17 14 -11 C 18 -3 14 7 0 16 Z" fill="${accent}" />
        <!-- Specular shine -->
        <path d="M -10 -9 A 5 5 0 0 1 -5 -12" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.7" />
        <!-- Happy face -->
        <circle cx="-4.8" cy="-2.5" r="1.7" fill="${stroke}" stroke="none" />
        <circle cx="4.8" cy="-2.5" r="1.7" fill="${stroke}" stroke="none" />
        <path d="M -2.8 1.5 Q 0 4.5 2.8 1.5" fill="none" stroke-width="2" />
      </g>`,
  },
  {
    id: "sun",
    render: (cx, cy, stroke, fill, accent, scale = 1) => `
      <g transform="translate(${cx} ${cy}) scale(${scale})" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="0" y1="-19" x2="0" y2="-14" />
        <line x1="0" y1="14" x2="0" y2="19" />
        <line x1="-19" y1="0" x2="-14" y2="0" />
        <line x1="14" y1="0" x2="19" y2="0" />
        <line x1="-13.5" y1="-13.5" x2="-10" y2="-10" />
        <line x1="10" y1="10" x2="13.5" y2="13.5" />
        <line x1="13.5" y1="-13.5" x2="10" y2="-10" />
        <line x1="-10" y1="10" x2="-13.5" y2="13.5" />
        <circle cx="0" cy="0" r="11" fill="${accent}" />
        <ellipse cx="-5.5" cy="2" rx="2" ry="1.2" fill="${fill}" opacity="0.65" stroke="none" />
        <ellipse cx="5.5" cy="2" rx="2" ry="1.2" fill="${fill}" opacity="0.65" stroke="none" />
        <circle cx="-3.5" cy="-1.5" r="1.5" fill="${stroke}" stroke="none" />
        <circle cx="3.5" cy="-1.5" r="1.5" fill="${stroke}" stroke="none" />
        <path d="M -3 2.5 Q 0 5.5 3 2.5" fill="none" stroke-width="1.9" />
      </g>`,
  },
  {
    id: "book",
    render: (cx, cy, stroke, fill, accent, scale = 1) => `
      <g transform="translate(${cx} ${cy}) scale(${scale})" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M -16 -9 Q -8 -13 0 -8 Q 8 -13 16 -9 V 12 Q 8 8 0 13 Q -8 8 -16 12 Z" fill="${fill}" />
        <line x1="0" y1="-8" x2="0" y2="13" />
        <path d="M -12 -4 Q -6 -6 -3 -3 M -12 1 Q -6 -1 -3 2 M -12 6 Q -6 4 -3 7" fill="none" stroke-width="1.7" />
        <path d="M 12 -4 Q 6 -6 3 -3 M 12 1 Q 6 -1 3 2" fill="none" stroke-width="1.7" />
        <path d="M 5 -10 V 4 L 8 1 L 11 4 V -11" fill="${accent}" />
      </g>`,
  },
  {
    id: "smile",
    render: (cx, cy, stroke, fill, accent, scale = 1) => `
      <g transform="translate(${cx} ${cy}) scale(${scale})" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <!-- Bob hair silhouette (mizutama style) -->
        <path d="M -15 9 C -16 -6 -11 -16 0 -16 C 11 -16 16 -6 15 9 L 10 9 V 14 H -10 V 9 Z" fill="${accent}" />
        <rect x="-8.5" y="-3" width="17" height="15" rx="5" fill="${fill}" />
        <path d="M -8 -3 V 1 M -3 -3 V 2 M 3 -3 V 2 M 8 -3 V 1" stroke-width="2" />
        <ellipse cx="-5" cy="8" rx="1.8" ry="1.1" fill="${accent}" opacity="0.55" stroke="none" />
        <ellipse cx="5" cy="8" rx="1.8" ry="1.1" fill="${accent}" opacity="0.55" stroke="none" />
        <circle cx="-3.5" cy="5" r="1.4" fill="${stroke}" stroke="none" />
        <circle cx="3.5" cy="5" r="1.4" fill="${stroke}" stroke="none" />
        <path d="M -2.5 8.5 Q 0 11 2.5 8.5" fill="none" stroke-width="1.8" />
      </g>`,
  },
  {
    id: "moon",
    render: (cx, cy, stroke, fill, accent, scale = 1) => `
      <g transform="translate(${cx} ${cy}) scale(${scale})" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 5 -15 A 15 15 0 1 0 16 7 A 11 11 0 1 1 5 -15 Z" fill="${accent}" />
        <path d="M 8 -9 L 9.5 -5.5 L 13 -4 L 9.5 -2.5 L 8 1 L 6.5 -2.5 L 3 -4 L 6.5 -5.5 Z" fill="${fill}" stroke-width="1.6" />
      </g>`,
  },
  {
    id: "spark",
    render: (cx, cy, stroke, fill, accent, scale = 1) => `
      <g transform="translate(${cx} ${cy}) scale(${scale})" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 0 -17 Q 2 -2 17 0 Q 2 2 0 17 Q -2 2 -17 0 Q -2 -2 0 -17 Z" fill="${accent}" />
        <circle cx="-11" cy="-11" r="2.2" fill="${fill}" />
        <circle cx="12" cy="11" r="2.5" fill="${fill}" />
      </g>`,
  },
];

export function renderHankoMaze(
  cx: number,
  cy: number,
  color: string,
  rng: PRNG,
  monogram: string
): string {
  const cols = 4;
  const rows = 4;
  const cell = 16;
  const startX = cx - (cols * cell) / 2;
  const startY = cy - (rows * cell) / 2;
  const lines: string[] = [];

  lines.push(
    `<rect x="${startX - 7}" y="${startY - 7}" width="${cols * cell + 14}" height="${rows * cell + 14}" rx="3" fill="none" stroke="${color}" stroke-width="5" />`
  );

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const x = startX + c * cell;
      const y = startY + r * cell;
      if (c < cols && rng() > 0.3) {
        lines.push(
          `<line x1="${x}" y1="${y}" x2="${x + cell}" y2="${y}" stroke="${color}" stroke-width="4.4" stroke-linecap="square" />`
        );
      }
      if (r < rows && rng() > 0.3) {
        lines.push(
          `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + cell}" stroke="${color}" stroke-width="4.4" stroke-linecap="square" />`
        );
      }
    }
  }

  const safeLabel = monogram.slice(0, 2);
  lines.push(
    `<rect x="${cx - 17}" y="${cy - 12}" width="34" height="24" rx="2" fill="var(--paper, #FFFFFF)" stroke="${color}" stroke-width="3.2" />`,
    `<text x="${cx}" y="${cy + 5.5}" text-anchor="middle" fill="${color}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="900" font-size="14" letter-spacing="1.5">${safeLabel}</text>`
  );

  return `<g>${lines.join("")}</g>`;
}

export function extractMonogram(seed: string): string {
  const trimmed = seed.trim();
  if (!trimmed) return "MK";

  const words = trimmed.split(/[\s._-]+/).filter(Boolean);
  if (words.length >= 2) {
    const first = words[0]?.[0] ?? "";
    const second = words[1]?.[0] ?? "";
    const joined = (first + second).toUpperCase();
    if (joined.length > 0) return joined;
  }

  const clean = trimmed.replace(/[^a-zA-Z0-9]/g, "");
  if (clean.length >= 2) {
    return clean.slice(0, 3).toUpperCase();
  }
  return trimmed.slice(0, 2).toUpperCase();
}

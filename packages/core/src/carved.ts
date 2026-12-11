import { escapeXml } from "./artwork.js";
import type { MarkShape, MascotId } from "./types.js";

// Monoline lettering stays editable in Studio and does not depend on an installed font.
const LETTERS: Record<string, string> = {
  A: "M0 10 3.4.4 7 10M1.5 6.4h4",
  B: "M.5 10V.5c4.8-.6 6.9.5 6 2.7C6 4.4 4.5 4.7.6 4.8c4.7-.5 7.1 1 6.2 3.2-.6 1.6-2.9 2.2-6.3 2Z",
  C: "M6.5 1.6C4.1-1.1.4 1.2.4 5c0 4 3.7 6.5 6.5 3.6",
  D: "M.6.5v9.4C8.8 10.4 8.9-.1.6.5Z",
  E: "M6.7.4.7.7v9.1l6.3-.2M.9 5l4.5-.2",
  F: "M.7 10 .6.7 6.8.4M.9 5l4.8-.2",
  G: "M6.5 1.7C3.9-1.4.4 1.4.4 5c0 4.8 4.4 6.5 6.2 3.2V5.4H4",
  H: "M.7.4.5 10M6.4.3l.3 9.7M.8 4.8l5.4-.1",
  I: "M1.1.5h4.8M3.5.7l-.2 9.1M.9 9.9l5.2-.2",
  J: "M1.7.6 6.7.4l-.2 6.2C6.4 11.4.3 11 .5 7.3",
  K: "M.6.5.5 10M6.6.4.9 5.4m2.1-1.8 4 6.3",
  L: "M.7.5.5 9.8l6.3-.1",
  M: "M.4 10 .7.5l2.9 5.7L6.8.4l.1 9.6",
  N: "M.4 10 .7.5 6.6 10 6.7.5",
  O: "M3.9.3C-.6.4-.9 9.8 3.3 10s5-9.7.6-9.7Z",
  P: "M.6 10V.6C4.3-.1 7 .5 6.9 2.9c-.1 2-2.2 3-6.1 2.5",
  Q: "M3.9.3C-.6.4-.9 9.4 3.3 9.6s5-9.3.6-9.3Zm.4 6.8 2.8 3.2",
  R: "M.6 10V.6C4.3-.1 7 .5 6.9 2.9c-.1 2-2.2 3-6.1 2.5m2.7.2 3.4 4.2",
  S: "M6.4 1.4C4.5-.6.6.2.6 2.7c0 2.6 6.3 1.9 6.2 4.6 0 3.1-4.8 3.6-6.4 1.1",
  T: "M.2.7 7 .4M3.6.7l-.3 9.2",
  U: "M.5.5v5.8c0 4.9 6 5 6.1-.2L6.7.4",
  V: "M.3.5 3.2 10 6.9.4",
  W: "M.2.5 1.4 10 3.6 4.4 5.6 10 7 .5",
  X: "M.6.5 6.7 10M6.7.5.3 10",
  Y: "M.4.5 3.5 5 6.7.4M3.5 5l-.2 5",
  Z: "M.5.7 6.6.4.4 10l6.4-.3",
  "!": "M1.6.5 1.4 7m-.1 2.8h.1",
  "?": "M.6 2.1C1.1-.7 6.8-.5 6.7 2.3c0 1.7-2.9 2.3-3.1 4.5m-.1 3h.1",
  ",": "M1.9 8.8.7 11",
  ".": "M1.4 9.8h.1",
  "&": "M7 9.9C3.3 7.3.7 3.4 1.9 1.6 3-.4 5.8.1 5.3 2.4 5 4 .3 5 .3 7.6c0 3.2 5.8 3.7 6.7-2.1",
};

interface Frame {
  outline: string;
  span: number;
  titleY: number;
  curve?: number;
  sceneY?: number;
  sceneScale?: number;
}

const FRAMES: Record<MarkShape, Frame> = {
  round: {
    outline: "M59 9C87 7 109 29 110 57c2 29-20 52-48 54-28 1-52-19-53-49C7 33 29 10 59 9Z",
    span: 75, titleY: 27, curve: 14,
  },
  arch: {
    outline: "M13 58C12 31 30 10 57 9c28-1 49 22 50 48l-1 37q1 13-12 14l-68 1Q13 108 13 96Z",
    span: 70, titleY: 27, curve: 14,
  },
  rect: {
    outline: "M24 13 94 11q13 1 13 14l2 68q-1 15-15 15l-68 1q-15 0-15-15l1-67q0-14 12-14Z",
    span: 79, titleY: 31, curve: 3,
  },
  hanko: {
    outline: "M38 10 82 9q19 1 19 20l1 64q-1 16-17 17l-49 1q-16-1-17-18l1-64q0-18 18-19Z",
    span: 68, titleY: 30, curve: 3, sceneScale: .94,
  },
  hex: {
    outline: "M56 10q4-2 9 0l36 21q6 3 6 9l1 39q0 7-6 10l-36 21q-5 3-11 0L19 90q-7-4-7-11l1-39q0-6 6-10Z",
    span: 73, titleY: 29, curve: 12,
  },
  shield: {
    outline: "M15 22C34 23 47 16 60 10c14 7 29 12 45 11l1 32c-1 28-21 46-46 58-25-12-46-29-46-58Z",
    span: 76, titleY: 34, curve: 3, sceneY: 68, sceneScale: .87,
  },
  clover: {
    outline: "M59 19C77 4 101 14 106 34q3 14-10 26c24 24 0 56-25 48l-11-6c-24 17-52-1-48-26q2-9 12-17C1 39 16 10 37 12q11-1 22 7Z",
    span: 77, titleY: 33, curve: 1, sceneY: 72, sceneScale: .84,
  },
};

function lettering(title: string, frame: Frame, variant: number): string {
  const glyphs = Array.from(title);
  const widths = glyphs.map((char) => char === " " ? 4.1 : /^[!.,]$/u.test(char) ? 3.4 : 7);
  const gap = 2.4;
  const width = widths.reduce((total, advance) => total + advance + gap, 0) - gap;
  const scale = Math.min(1.55, frame.span / Math.max(1, width));
  const heightScale = Math.max(1.12, scale);
  let x = -(width * scale) / 2;

  return glyphs.map((char, index) => {
    const advance = widths[index]!;
    const center = x + advance * scale / 2;
    x += (advance + gap) * scale;
    if (char === " ") return "";

    const bend = center / (frame.span / 2);
    const wobble = ((index * 3 + variant) % 5) - 2;
    const y = frame.titleY + bend ** 2 * (frame.curve ?? 0) + wobble * 0.45;
    const angle = bend * (frame.curve ?? 0) * 1.6 + wobble;
    const path = Object.hasOwn(LETTERS, char) ? LETTERS[char] : undefined;
    const glyph = path
      ? `<path d="${path}"/>`
      : `<text x="${advance / 2}" y="9" text-anchor="middle" fill="currentColor" stroke="none" font-family="system-ui,sans-serif" font-weight="900" font-size="10">${escapeXml(char)}</text>`;
    return `<g transform="translate(${(60 + center).toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${scale.toFixed(3)} ${heightScale.toFixed(3)}) translate(${-advance / 2} -5)">${glyph}</g>`;
  }).join("");
}

const SCENES: Record<MascotId, string> = {
  // An envelope with ears, paws, and a note poking out.
  cat: `
    <path d="M-29 0 0-14 29-1M-18-6l-3-18 13 7q8-4 16-1l11-7-1 18 5 7m-44 0 4-8"/>
    <path d="M-30 1q0-4 5-4l51 1q5 0 5 5l-1 17q0 4-5 4l-51-1q-5 0-5-5Z"/>
    <path d="M-29 0-4 13q4 2 8 0L30 1M-28 21l14-11m42 12L14 11M-13-9v2m22-2v2m-13 1q2 3 5 0 2 4 5 0"/>
    <path d="M-18 0q3-7 7 0m20 0q3-6 7 0M-36-8l-5-4m75 5 5-4" stroke-width="2.8"/>`,
  coffee: `
    <path d="M-21-13q0-4 24-4 7 0 13 3 3 3-4 4-22 3-33-3Z"/>
    <path d="m-21-12 4 22q1 6 15 6t15-6l5-22m-2 7q14-7 14 3 0 8-16 9M-9 16l-6 12-9-1m25-12 11 10 8-5"/>
    <path d="M-10-2v2m13-2v2m-13 5q6 6 11 0M-13-23q-4-4 2-7m7 7q-4-5 2-8M-31 1h-7m10 6h-4m-2 12h-4" stroke-width="2.9"/>`,
  heart: `
    <path d="M0 24C-5 20-23 8-23-5c0-12 15-14 23-4 6-10 22-9 22 3 0 13-16 25-22 30Z"/>
    <path d="M-22 0c-4-6-11-10-16-9q0 5 7 10-8-3-9 0 2 6 12 7-8 0-7 3 4 5 14 2M22 0c4-6 11-10 16-9q0 5-7 10 8-3 9 0-2 6-12 7 8 0 7 3-4 5-14 2"/>
    <path d="M-15-3q0-5 5-7M-6 6q2-4 4 0m6 0q2-4 4 0m-9 4q3 3 5 0M-2-25l2 4 5 1-4 2-1 5-2-4-5-1 4-2Z" stroke-width="2.6"/>`,
  sun: `
    <path d="M-20 8a20 20 0 1 1 40-1M-30 11Q-11 9 0 15t30-2m-55 8q15-3 22 1t25 0"/>
    <path d="M-1-20v-7m-13 12-4-6m32 6 5-6M-25-6l-7-4m57 4 7-4m-60 15-8-1m64 1 8-2"/>
    <path d="M-10 2q2-5 4 0M6 2q2-5 4 0m-14 1q3 5 7 0m-18 4h3m24 0h3" stroke-width="2.7"/>`,
  book: `
    <path d="M0-13q-10-8-23-4l-4 30q13-3 27 4 11-7 27-4l-4-30Q9-21 0-13Zm0 1v28"/>
    <path d="m-15 13 1 10-8 1q-3 5 2 6l10-1 2-13m24-3-2 9 7 1q5 6-1 6l-10-1-2-11M-26-7l-9 4m61-4 9 4"/>
    <path d="M-18-9q5-1 12 2m-13 4q6-1 11 2m-11 4q5-1 10 1m16-11q6-3 13-2M7-1q6-3 13-2m-11 7q5-2 10-1" stroke-width="2.4"/>`,
  smile: `
    <path d="M-22 0c-8-12 5-21 14-12q8-3 16 0c8-10 22-1 15 12 8 6 5 16-4 20q-17 7-36 0C-28 16-29 7-22 0Z"/>
    <path d="M-20 19q-8 0-10 5 12 6 20-1m30-4q8 0 10 5-12 6-20-1M-15-6v2m28-2v2m-20 9q7 8 14 0"/>
    <path d="m-2-26 2 4 5 1-4 3v4l-3-3-5 1 2-4-2-4 4 1Zm29 13 6-4m-3 11h5m-63-7-5-3" stroke-width="2.6"/>`,
  moon: `
    <path d="M5-22a24 24 0 1 0 23 29C10 15-5 2 5-22Z"/>
    <path d="M-12 0q3 5 8 1m18 18 4-2m-33-11 3 1m26-24 10-1-8 8 11-1m-3-16 7-1-5 6 7-1" stroke-width="2.8"/>
    <path d="M-23-15l-3 4m-3-8-4 1M-25 18l-5 3" stroke-width="2.5"/>`,
  spark: `
    <path d="M-27 14c-12-13-4-31 11-33C-1-21 8-7 4 4c-3 8-13 10-19 4-8-7 1-17 7-13 3 2 3 6 0 8"/>
    <path d="M-27 14q-1 8 6 9l47 1q11 0 10-9 0-6-6-9-5-2-9 2l-6 9-17-1m24-8-1-10m9 8 3-10m-14 2h4m8-1 4 1"/>
    <path d="M26 14q2 4 6 1m-60 15 6-2m8 2 6-1m13 2 7-1" stroke-width="2.6"/>`,
  bear: `
    <path d="M-19-10a8 8 0 1 1 11-9q8-2 16 0a8 8 0 1 1 11 9c6 8 4 21-6 26q-13 5-26 0c-10-5-12-18-6-26Z"/>
    <path d="M-9 5q9-6 18 0c3 6-2 11-9 11S-12 11-9 5Zm6-1 6 0-3 3Z"/>
    <path d="M-10-4v2m20-2v2m-12 8q2 3 4 0" stroke-width="2.8"/>`,
  ghost: `
    <path d="M-20 20V-2a20 20 0 0 1 40 0v22l-7-5-6 5-7-5-7 5-6-5Z"/>
    <path d="M-8-3v3m16-3v3m-11 6q3 4 6 0" stroke-width="2.9"/>
    <path d="M-27-12l-5-3m54 3 5-3m-4-11 4-4" stroke-width="2.4"/>`,
  rocket: `
    <path d="M0-24c10 10 13 24 10 37H-10C-13 0-10-14 0-24Z"/>
    <path d="M-10 4-20 15h11m19-11 10 11H9M-5 15q5 12 10 0"/>
    <circle cx="0" cy="-3" r="5"/>
    <path d="M-24-14l-4 4m52-4 4 4" stroke-width="2.4"/>`,
  camera: `
    <path d="M-10-14-6-20H6l4 6m-32 0h44q5 0 5 5v24q0 5-5 5h-44q-5 0-5-5V-9q0-5 5-5Z"/>
    <circle cx="0" cy="3" r="10"/>
    <circle cx="0" cy="3" r="4.5" stroke-width="2.4"/>
    <path d="M15-6h4m-42-13-4-4" stroke-width="2.5"/>`,
  trophy: `
    <path d="M-16-18h32l-4 21c-2 8-22 8-24 0Z"/>
    <path d="M-16-14c-10 0-11 13-2 15m34-15c10 0 11 13 2 15M0 10v11m-11 1h22"/>
    <path d="M0-10l2 5h5l-4 3 1 5-4-3-4 3 1-5-4-3h5Z" stroke-width="2.3"/>`,
  shiba: `
    <path d="M-22 4c-3-10 1-20 5-25l8 9q9-2 18 0l8-9c4 5 8 15 5 25 0 12-9 18-22 18S-22 16-22 4Z"/>
    <path d="M-17 6q8-7 17 0 9-7 17 0"/>
    <path d="M-9-3v2m18-2v2m-12 5 6 0-3 3Zm-5 5q2 3 4 0m4 0q2 3 4 0" stroke-width="2.6"/>`,
};

export function renderCarvedStamp(shape: MarkShape, mascot: MascotId, color: string, title: string, hash: number): string {
  const frame = FRAMES[shape];
  return `
    <g color="${color}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <path d="${frame.outline}" stroke-width="3.8"/>
      <g stroke-width="2.05">${lettering(title, frame, hash % 5)}</g>
      <g stroke-width="3.45" transform="translate(60 ${frame.sceneY ?? 70}) scale(${frame.sceneScale ?? 1})">
        ${SCENES[mascot]}
      </g>
    </g>`;
}

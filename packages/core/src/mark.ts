import { MASCOTS, extractMonogram, renderHankoMaze } from "./emblems.js";
import { createPrng, hashSeed, intRange, pick, range } from "./prng.js";
import { SHAPE_GEOMETRIES } from "./shapes.js";
import {
  MARK_SHAPES,
  MARK_VARIETIES,
  type GeneratedMark,
  type MarkFinish,
  type MarkInk,
  type MarkOptions,
  type MarkShape,
  type MarkSize,
  type MarkState,
  type MarkVariety,
  type MarkWear,
  type NamedInk,
  type ResolvedColors,
} from "./types.js";

const NAMED_INK_HEX: Record<
  NamedInk,
  { hex: string; rim: string; hi: string; accent: string; css: string }
> = {
  red: {
    hex: "#D7263D",
    rim: "#9C1728",
    hi: "#F55368",
    accent: "#F7C85C",
    css: "var(--stamp, #D7263D)",
  },
  black: {
    hex: "#22201D",
    rim: "#12110F",
    hi: "#4A4640",
    accent: "#E85D4A",
    css: "var(--stamp-black, #22201D)",
  },
  indigo: {
    hex: "#2952A3",
    rim: "#1B3873",
    hi: "#4E78CC",
    accent: "#F7C85C",
    css: "var(--stamp-indigo, #2952A3)",
  },
  jade: {
    hex: "#1B805C",
    rim: "#11573E",
    hi: "#3BA680",
    accent: "#F7C85C",
    css: "var(--stamp-jade, #1B805C)",
  },
  gold: {
    hex: "#E59C1A",
    rim: "#B5780D",
    hi: "#F7BA45",
    accent: "#E05A47",
    css: "var(--stamp-gold, #E59C1A)",
  },
};

const LOCKED_COLORS: ResolvedColors = {
  primary: "#8A867D",
  primaryCss: "var(--silver-ink, #8A867D)",
  rim: "var(--silver-rim, #9F9B92)",
  face: "var(--silver-base, #D8D5CE)",
  highlight: "var(--silver-hi, #F5F3EE)",
  accentFill: "var(--silver-hi, #E4E1DA)",
  textOnFace: "var(--silver-ink, #6E6A62)",
};

const SIZE_MAP: Record<"sm" | "md" | "lg", number> = {
  sm: 40,
  md: 72,
  lg: 112,
};

function resolveSize(size: MarkSize | undefined): number {
  if (typeof size === "number" && Number.isFinite(size) && size > 0) {
    return Math.round(size);
  }
  if (size && size in SIZE_MAP) {
    return SIZE_MAP[size as keyof typeof SIZE_MAP];
  }
  return SIZE_MAP.md;
}

function resolveColors(ink: MarkInk | undefined, state: MarkState): ResolvedColors {
  if (state === "locked") {
    return LOCKED_COLORS;
  }

  const key = (ink ?? "red") as string;
  if (key in NAMED_INK_HEX) {
    const entry = NAMED_INK_HEX[key as NamedInk];
    return {
      primary: entry.hex,
      primaryCss: entry.css,
      rim: entry.rim,
      face: entry.hex,
      highlight: entry.hi,
      accentFill: entry.accent,
      textOnFace: "#FAF7F0",
    };
  }

  const hex = key.startsWith("#") ? key : `#${key}`;
  return {
    primary: hex,
    primaryCss: hex,
    rim: "#161513",
    face: hex,
    highlight: "#FFFFFF",
    accentFill: "#F7C85C",
    textOnFace: "#FAF7F0",
  };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildWearFilter(filterId: string, wear: MarkWear, prngSeed: number): string {
  if (wear === 0) return "";

  // Subtle organic ink paper grain without distorting crisp typography
  const scale = wear === 1 ? 0.35 : wear === 2 ? 0.65 : 0.95;
  const freq = wear === 1 ? "0.08" : wear === 2 ? "0.1" : "0.12";
  const seedNum = (prngSeed % 9973) + 1;

  return `<filter id="${filterId}" x="-6%" y="-6%" width="112%" height="112%">
    <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="${seedNum}" result="noise" />
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="${scale}" xChannelSelector="R" yChannelSelector="G" />
  </filter>`;
}

function buildPostagePath(): string {
  const step = 12;
  const r = 3.5;
  let d = `M 12 12 `;
  for (let x = 18; x <= 102; x += step) {
    d += `L ${x - r} 12 A ${r} ${r} 0 0 0 ${x + r} 12 `;
  }
  d += `L 108 12 `;
  for (let y = 18; y <= 102; y += step) {
    d += `L 108 ${y - r} A ${r} ${r} 0 0 0 108 ${y + r} `;
  }
  d += `L 108 108 `;
  for (let x = 102; x >= 18; x -= step) {
    d += `L ${x + r} 108 A ${r} ${r} 0 0 0 ${x - r} 108 `;
  }
  d += `L 12 108 `;
  for (let y = 102; y >= 18; y -= step) {
    d += `L 12 ${y + r} A ${r} ${r} 0 0 0 12 ${y - r} `;
  }
  d += `Z`;
  return d;
}

function fitFontSize(text: string, maxChars: number, baseSize: number, minSize: number): number {
  if (text.length <= maxChars) return baseSize;
  const ratio = maxChars / text.length;
  return Math.max(minSize, Number((baseSize * ratio).toFixed(1)));
}

/**
 * Generates a deterministic Mark (metadata + self-contained SVG string) from a seed and options.
 */
export function generateMark(options: MarkOptions): GeneratedMark {
  const seed = options.seed ?? "";
  const hash = hashSeed(seed);
  const rng = createPrng(hash);

  const variety: MarkVariety =
    !options.variety || options.variety === "auto"
      ? pick(rng, MARK_VARIETIES)
      : options.variety;

  const shape: MarkShape =
    !options.shape || options.shape === "auto"
      ? pick(rng, MARK_SHAPES)
      : options.shape;

  const mascotDef =
    !options.mascot || options.mascot === "auto"
      ? pick(rng, MASCOTS)
      : (MASCOTS.find((m) => m.id === options.mascot) ?? MASCOTS[0]!);

  const autoTilt = Number(range(rng, -5, 5).toFixed(2));
  const tilt =
    options.tilt === undefined || options.tilt === "auto"
      ? autoTilt
      : options.tilt;

  const finish: MarkFinish =
    options.finish ?? (variety === "enamel-pin" ? "enamel" : "ink");
  const wear: MarkWear = options.wear ?? (finish === "ink" ? 1 : 0);
  const state: MarkState = options.state ?? "idle";
  const sizePx = resolveSize(options.size);
  const colors = resolveColors(options.ink, state);

  const rawTop = (options.label ?? (seed.trim() || "NAMESTAMPER")).toUpperCase();
  const topText = escapeXml(rawTop.slice(0, 14));
  const rawBottom = (options.subtitle ?? "APPROVED • 2026").toUpperCase();
  const bottomText = escapeXml(rawBottom.slice(0, 15));
  const monogram = escapeXml(extractMonogram(seed));

  const geom = SHAPE_GEOMETRIES[shape];
  const ariaLabel = escapeXml(
    options.ariaLabel ?? `${seed || "Mark"} (${variety}, ${finish})`
  );

  const uid = hash.toString(36).slice(0, 7);
  const filterId = `ns-wear-${uid}-${wear}`;
  const bevelGradId = `ns-bevel-${uid}-${state}`;
  const topArcId = `ns-top-${uid}`;
  const botArcId = `ns-bot-${uid}`;

  const wearSeed = intRange(rng, 1, 9999);
  const wearFilter =
    finish === "ink" ? buildWearFilter(filterId, wear, wearSeed) : "";
  const filterAttr =
    finish === "ink" && wear > 0 ? ` filter="url(#${filterId})"` : "";

  const inkColor = colors.primaryCss;
  const paperColor = "var(--paper, #FAF7F0)";
  let bodyMarkup = "";

  if (finish === "enamel" || variety === "enamel-pin") {
    // Crisp hard-enamel pin: clean dark outline + metallic silver rim + vibrant flat enamel body + subtle top sheen
    const faceFill = state === "locked" ? colors.face : colors.face;
    const rimMetal = state === "locked" ? colors.rim : "#E4E1D9";
    const strokeCol = state === "locked" ? colors.textOnFace : "#181715";
    const fillCol = state === "locked" ? colors.face : "#FFFFFF";
    const accentCol = state === "locked" ? colors.highlight : colors.accentFill;

    const pillLabel = escapeXml(rawTop.slice(0, 11));
    const pillFontSize = fitFontSize(pillLabel, 8, 9, 6.8);
    const pillW = Math.min(84, Math.max(52, Math.round(pillLabel.length * (pillFontSize * 0.72) + 16)));
    const pillX = 60 - pillW / 2;

    bodyMarkup = `
      <defs>
        <linearGradient id="${bevelGradId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${colors.highlight}" />
          <stop offset="100%" stop-color="${colors.face}" />
        </linearGradient>
      </defs>
      <g transform="rotate(${tilt} 60 60)">
        <path d="${geom.outerPath}" fill="${state === "locked" ? faceFill : `url(#${bevelGradId})`}" stroke="${strokeCol}" stroke-width="5.2" stroke-linejoin="round" />
        <path d="${geom.outerPath}" fill="none" stroke="${rimMetal}" stroke-width="2.2" stroke-linejoin="round" />
        <path d="${geom.innerPath}" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="1.8" stroke-linejoin="round" />
        <path d="${geom.highlightPath}" fill="#FFFFFF" fill-opacity="0.22" />
        ${mascotDef.render(60, geom.centerY - 9, strokeCol, fillCol, accentCol, 0.96)}
        <rect x="${pillX}" y="${geom.centerY + 15}" width="${pillW}" height="17" rx="8.5" fill="${strokeCol}" stroke="${rimMetal}" stroke-width="1" />
        <text x="60" y="${geom.centerY + 26.8}" text-anchor="middle" fill="${fillCol}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="800" font-size="${pillFontSize}" letter-spacing="0.6">${pillLabel}</text>
      </g>`;
  } else if (variety === "hanko-maze") {
    bodyMarkup = `
      ${wearFilter ? `<defs>${wearFilter}</defs>` : ""}
      <g transform="rotate(${tilt} 60 60)"${filterAttr}>
        ${renderHankoMaze(60, 60, inkColor, rng, monogram)}
      </g>`;
  } else if (variety === "postal") {
    const pTopSize = fitFontSize(topText, 10, 8.2, 6.4);
    const pBotSize = fitFontSize(bottomText, 10, 7.6, 6);
    bodyMarkup = `
      ${wearFilter ? `<defs>${wearFilter}</defs>` : ""}
      <defs>
        <path id="${topArcId}" d="M 14 60 A 30 30 0 1 1 74 60" />
        <path id="${botArcId}" d="M 14 60 A 30 30 0 0 0 74 60" />
      </defs>
      <g transform="rotate(${tilt} 60 60)"${filterAttr}>
        <circle cx="44" cy="60" r="37" fill="none" stroke="${inkColor}" stroke-width="3.6" />
        <circle cx="44" cy="60" r="22" fill="none" stroke="${inkColor}" stroke-width="1.8" />
        <text fill="${inkColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="900" font-size="${pTopSize}" letter-spacing="0.8" dominant-baseline="central">
          <textPath href="#${topArcId}" startOffset="50%" text-anchor="middle">${topText.slice(0, 11)}</textPath>
        </text>
        <text fill="${inkColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="800" font-size="${pBotSize}" letter-spacing="0.8" dominant-baseline="central">
          <textPath href="#${botArcId}" startOffset="50%" text-anchor="middle">${bottomText.slice(0, 11)}</textPath>
        </text>
        ${mascotDef.render(44, 60, inkColor, paperColor, inkColor, 0.72)}
        <g fill="none" stroke="${inkColor}" stroke-width="2.8" stroke-linecap="round">
          <path d="M 75 45 Q 85 38 95 45 T 114 45" />
          <path d="M 78 55 Q 88 48 98 55 T 114 55" />
          <path d="M 78 65 Q 88 58 98 65 T 114 65" />
          <path d="M 75 75 Q 85 68 95 75 T 114 75" />
        </g>
      </g>`;
  } else if (variety === "postage") {
    const postagePath = buildPostagePath();
    const labelStr = escapeXml(rawTop.slice(0, 11));
    const fontSize = fitFontSize(labelStr, 8, 10, 7.5);
    bodyMarkup = `
      ${wearFilter ? `<defs>${wearFilter}</defs>` : ""}
      <g transform="rotate(${tilt} 60 60)"${filterAttr}>
        <path d="${postagePath}" fill="none" stroke="${inkColor}" stroke-width="3.4" stroke-linejoin="round" />
        <rect x="20" y="20" width="80" height="80" rx="2" fill="none" stroke="${inkColor}" stroke-width="1.8" />
        ${mascotDef.render(60, 52, inkColor, paperColor, inkColor, 0.92)}
        <text x="60" y="90" text-anchor="middle" fill="${inkColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="900" font-size="${fontSize}" letter-spacing="1">${labelStr}</text>
      </g>`;
  } else if (variety === "mascot") {
    const labelStr = escapeXml(rawTop.slice(0, 11));
    const fontSize = fitFontSize(labelStr, 7, 10, 7);
    bodyMarkup = `
      ${wearFilter ? `<defs>${wearFilter}</defs>` : ""}
      <g transform="rotate(${tilt} 60 60)"${filterAttr}>
        <path d="${geom.outerPath}" fill="none" stroke="${inkColor}" stroke-width="4" stroke-linejoin="round" />
        <path d="${geom.innerPath}" fill="none" stroke="${inkColor}" stroke-width="1.6" stroke-dasharray="3 2.5" />
        ${mascotDef.render(60, geom.centerY - 12, inkColor, paperColor, inkColor, 0.86)}
        <rect x="24" y="${geom.centerY + 13}" width="72" height="16" rx="3" fill="${inkColor}" />
        <text x="60" y="${geom.centerY + 24.2}" text-anchor="middle" fill="${paperColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="900" font-size="${fontSize}" letter-spacing="0.8">${labelStr}</text>
      </g>`;
  } else {
    // "ring-badge" — thick solid ink band (mizutama style) with knocked-out paper text reading upright on both top & bottom
    const rTopSize = fitFontSize(topText, 10, 9.5, 7);
    const rBotSize = fitFontSize(bottomText, 11, 8.6, 6.5);
    bodyMarkup = `
      ${wearFilter ? `<defs>${wearFilter}</defs>` : ""}
      <defs>
        <path id="${topArcId}" d="M 18 60 A 42 42 0 1 1 102 60" />
        <path id="${botArcId}" d="M 18 60 A 42 42 0 0 0 102 60" />
      </defs>
      <g transform="rotate(${tilt} 60 60)"${filterAttr}>
        <!-- Thick solid ink band -->
        <circle cx="60" cy="60" r="42" fill="none" stroke="${inkColor}" stroke-width="19" />
        <circle cx="60" cy="60" r="30" fill="${paperColor}" stroke="${inkColor}" stroke-width="2" />
        <!-- Knocked-out paper text on the ink band -->
        <text fill="${paperColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="900" font-size="${rTopSize}" letter-spacing="1.2" dominant-baseline="central">
          <textPath href="#${topArcId}" startOffset="50%" text-anchor="middle">${topText}</textPath>
        </text>
        <text fill="${paperColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="800" font-size="${rBotSize}" letter-spacing="1" dominant-baseline="central">
          <textPath href="#${botArcId}" startOffset="50%" text-anchor="middle">${bottomText}</textPath>
        </text>
        <!-- Left & right 4-point sparkles -->
        <path d="M 18 56.5 L 19.8 60 L 18 63.5 L 16.2 60 Z" fill="${paperColor}" />
        <path d="M 102 56.5 L 103.8 60 L 102 63.5 L 100.2 60 Z" fill="${paperColor}" />
        ${mascotDef.render(60, 60, inkColor, paperColor, inkColor, 0.94)}
      </g>`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${sizePx}" height="${sizePx}" role="img" aria-label="${ariaLabel}" data-seed="${escapeXml(seed)}" data-shape="${shape}" data-variety="${variety}" data-mascot="${mascotDef.id}" data-finish="${finish}" data-state="${state}">${bodyMarkup}</svg>`;

  return {
    seed,
    hash,
    shape,
    variety,
    mascotId: mascotDef.id,
    finish,
    wear,
    tilt,
    state,
    sizePx,
    monogram,
    emblemId: mascotDef.id,
    colors,
    svg,
  };
}

/**
 * Convenience helper returning just the SVG string.
 */
export function renderMarkSvg(options: MarkOptions): string {
  return generateMark(options).svg;
}

/**
 * Converts an SVG string to an embeddable UTF-8 data URI.
 */
export function markToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

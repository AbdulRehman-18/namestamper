import {
  escapeXml,
  renderEnamel,
  renderMascotStamp,
  renderPostage,
  renderPostal,
  renderRing,
} from "./artwork.js";
import { renderCarvedStamp } from "./carved.js";
import { renderDieCut, renderImageArtwork } from "./die-cut.js";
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

const AUTO_VARIETIES = MARK_VARIETIES.filter((variety) => variety !== "die-cut" && variety !== "carved");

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
  if (Object.prototype.hasOwnProperty.call(NAMED_INK_HEX, key)) {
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

  const value = key.replace(/^#/, "");
  const hex = /^(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)
    ? `#${value}`
    : NAMED_INK_HEX.red.hex;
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

function buildWearFilter(filterId: string, wear: MarkWear, prngSeed: number): string {
  if (wear === 0) return "";

  const distortion = [0, 0.45, 0.85, 1.3][wear];
  const grainCutoff = [0, 9.8, 9.2, 8.6][wear];
  const seed = (prngSeed % 9973) + 1;

  return `<filter id="${filterId}" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=".14" numOctaves="2" seed="${seed}" result="edgeNoise"/>
    <feDisplacementMap in="SourceGraphic" in2="edgeNoise" scale="${distortion}" xChannelSelector="R" yChannelSelector="G" result="roughInk"/>
    <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="${seed}" result="grain"/>
    <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -12 0 0 0 ${grainCutoff}" result="coverage"/>
    <feComposite in="roughInk" in2="coverage" operator="in"/>
  </filter>`;
}

/**
 * Generates a deterministic Mark (metadata + self-contained SVG string) from a seed and options.
 */
export function generateMark(options: MarkOptions): GeneratedMark {
  const seed = options.seed ?? "";
  const hash = hashSeed(seed);
  const rng = createPrng(hash);

  const image = typeof options.image === "string" && /^data:image\/png;base64,[a-z0-9+/]+={0,2}$/i.test(options.image)
    ? options.image
    : undefined;
  const selectedVariety = !options.variety || options.variety === "auto"
    ? pick(rng, AUTO_VARIETIES)
    : options.variety;
  const variety: MarkVariety = image ? "die-cut" : selectedVariety;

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
    options.finish ?? (variety === "enamel-pin" || variety === "die-cut" ? "enamel" : "ink");
  const wear: MarkWear = options.wear ?? (finish === "ink" ? 1 : 0);
  const state: MarkState = options.state ?? "idle";
  const sizePx = resolveSize(options.size);
  const colors = resolveColors(options.ink, state);

  const title = Array.from((options.label ?? (seed.trim() || "NAMESTAMPER")).toUpperCase()).slice(0, 14).join("");
  const subtitle = Array.from((options.subtitle ?? "APPROVED • 2026").toUpperCase()).slice(0, 15).join("");
  const monogram = extractMonogram(seed);
  const ariaLabel = escapeXml(
    options.ariaLabel ?? `${seed || "Mark"} (${image ? "custom image" : variety}, ${finish})`
  );

  const wearSeed = intRange(rng, 1, 9999);
  const id = hashSeed(JSON.stringify([seed, shape, variety, finish, colors.face, state, wear, wearSeed])).toString(36);
  const filterId = `ns-wear-${id}`;
  const wearFilter = finish === "ink" ? buildWearFilter(filterId, wear, wearSeed) : "";
  const filterAttr = wearFilter ? ` filter="url(#${filterId})"` : "";

  const artwork = {
    geometry: SHAPE_GEOMETRIES[shape],
    mascot: mascotDef,
    color: colors.primaryCss,
    title,
    subtitle,
    small: sizePx <= 42,
    id,
  };

  let design: string;
  if (variety === "die-cut") {
    const locked = state === "locked";
    const emblem = image ? renderImageArtwork(image) : mascotDef.render(
      60, 60,
      finish === "ink" ? colors.primaryCss : "#463022",
      finish === "ink" ? "var(--paper, #faf7f0)" : "#fff0d6",
      finish === "ink" ? colors.primaryCss : colors.face,
      1.95,
      finish === "ink" ? 0.24 : 1,
    );
    design = renderDieCut({ id, artwork: emblem, finish, colors, locked, custom: !!image });
  } else if (finish === "enamel") {
    design = renderEnamel({ ...artwork, shape, colors, locked: state === "locked" });
  } else {
    switch (variety) {
      case "carved":
        design = renderCarvedStamp(shape, mascotDef.id, artwork.color, title, hash);
        break;
      case "hanko-maze":
        design = renderHankoMaze(60, 60, artwork.color, rng, escapeXml(monogram));
        break;
      case "postal":
        design = renderPostal(artwork);
        break;
      case "postage":
        design = renderPostage(artwork);
        break;
      case "mascot":
      case "enamel-pin":
        design = renderMascotStamp(artwork);
        break;
      case "ring-badge":
        design = renderRing(artwork);
        break;
    }
  }

  const bodyMarkup = `
    ${wearFilter ? `<defs>${wearFilter}</defs>` : ""}
    <g transform="rotate(${tilt} 60 60)"${filterAttr}>${design}</g>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${sizePx}" height="${sizePx}" role="img" aria-label="${ariaLabel}" data-seed="${escapeXml(seed)}" data-shape="${shape}" data-variety="${variety}" data-mascot="${mascotDef.id}"${image ? ' data-image="custom"' : ""} data-finish="${finish}" data-state="${state}">${bodyMarkup}</svg>`;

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

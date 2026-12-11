export const MARK_SHAPES = [
  "rect",
  "round",
  "hanko",
  "hex",
  "arch",
  "shield",
  "clover",
] as const;

export type MarkShape = (typeof MARK_SHAPES)[number];
export type MarkShapeInput = MarkShape | "auto";

export const MARK_VARIETIES = [
  "ring-badge",
  "postal",
  "mascot",
  "hanko-maze",
  "postage",
  "enamel-pin",
  "die-cut",
  "carved",
] as const;

export type MarkVariety = (typeof MARK_VARIETIES)[number];
export type MarkVarietyInput = MarkVariety | "auto";

export const MASCOT_IDS = [
  "cat",
  "coffee",
  "heart",
  "sun",
  "book",
  "smile",
  "moon",
  "spark",
  "bear",
  "ghost",
  "rocket",
  "camera",
  "trophy",
  "shiba",
] as const;

export type MascotId = (typeof MASCOT_IDS)[number];
export type MascotInput = MascotId | "auto";

export const MARK_INKS = ["red", "black", "indigo", "jade", "gold"] as const;
export type NamedInk = (typeof MARK_INKS)[number];
export type MarkInk = NamedInk | (string & {});

export type MarkFinish = "ink" | "enamel";
export type MarkWear = 0 | 1 | 2 | 3;
export type MarkState = "idle" | "pressed" | "locked" | "earned";
export type MarkSize = "sm" | "md" | "lg" | number;

export interface MarkOptions {
  /** Any string; identical seed + options always yields identical SVG. */
  seed: string;
  /** Stamp/badge silhouette, or "auto" to derive from seed. */
  shape?: MarkShapeInput;
  /** Visual stamp/badge style variety, or "auto" to derive from seed. */
  variety?: MarkVarietyInput;
  /** Central illustrated mascot, or "auto" to derive from seed. */
  mascot?: MascotInput;
  /** Named ink/enamel palette key or any CSS hex color. */
  ink?: MarkInk;
  /** Flat worn stamp ("ink") or beveled pin ("enamel"). */
  finish?: MarkFinish;
  /** Ink bleed & dropout intensity (0 = crisp, 3 = heavy). */
  wear?: MarkWear;
  /** Rotation in degrees, or "auto" for deterministic subtle tilt. */
  tilt?: number | "auto";
  /** Visual state; "locked" renders desaturated silver. */
  state?: MarkState;
  /** Pixel size or preset ("sm" = 40, "md" = 72, "lg" = 112). */
  size?: MarkSize;
  /** Base64 PNG data URL. Its artwork and alpha replace the preset design. */
  image?: string;
  /** Optional override for the primary label/title inside the mark. */
  label?: string;
  /** Optional secondary bottom ring text (e.g. "2026", "APPROVED"). */
  subtitle?: string;
  /** Optional custom ARIA label. */
  ariaLabel?: string;
}

export interface ResolvedColors {
  primary: string;
  primaryCss: string;
  rim: string;
  face: string;
  highlight: string;
  accentFill: string;
  textOnFace: string;
}

export interface GeneratedMark {
  seed: string;
  hash: number;
  shape: MarkShape;
  variety: MarkVariety;
  mascotId: MascotId;
  finish: MarkFinish;
  wear: MarkWear;
  tilt: number;
  state: MarkState;
  sizePx: number;
  monogram: string;
  emblemId: string;
  colors: ResolvedColors;
  svg: string;
}

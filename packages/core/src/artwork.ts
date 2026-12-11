import type { MascotDef } from "./emblems.js";
import type { ShapeGeometry } from "./shapes.js";
import type { MarkShape, ResolvedColors } from "./types.js";

const PAPER = "var(--paper, #faf7f0)";
const SANS = "Arial, Helvetica, sans-serif";
const SERIF = "Georgia, serif";

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

type Lettering = {
  size: number;
  width: number;
  serif?: boolean;
  spacing?: number;
};

function lettering(text: string, { size, width, serif, spacing = 1 }: Lettering): string {
  const characters = Array.from(text);
  const glyphWidth = characters.reduce((total, char) => {
    if (/[\sI.!:;|'’]/u.test(char)) return total + 0.34;
    if (/[MW@%]|[^\u0000-\u024f]/u.test(char)) return total + 1;
    return total + 0.75;
  }, 0);
  const fontSize = Math.min(size, (width - Math.max(0, characters.length - 1) * spacing) / Math.max(1, glyphWidth));
  return `font-family="${serif ? SERIF : SANS}" font-weight="bold" font-size="${fontSize.toFixed(2)}" letter-spacing="${spacing}" text-anchor="middle"`;
}

function nameLine(value: string, y: number, fill: string, style: Lettering): string {
  return value ? `<text x="60" y="${y}" fill="${fill}" ${lettering(value, style)}>${escapeXml(value)}</text>` : "";
}

type InkArtwork = {
  geometry: ShapeGeometry;
  mascot: MascotDef;
  color: string;
  title: string;
  subtitle: string;
  small: boolean;
  id: string;
};

function inkEmblem(mascot: MascotDef, color: string, x: number, y: number, scale: number): string {
  return mascot.render(x, y, color, PAPER, color, scale, .24);
}

export function renderRing({ mascot, color, title, subtitle, small, id }: InkArtwork): string {
  const arcText = (value: string, arc: string, style: Lettering) => value
    ? `<text fill="${color}" ${lettering(value, style)}><textPath href="#${arc}" startOffset="50%">${escapeXml(value)}</textPath></text>`
    : "";

  return `
    <defs>
      <path id="top-${id}" d="M20 60a40 40 0 0 1 80 0"/>
      <path id="bottom-${id}" d="M13 60a47 47 0 0 0 94 0"/>
    </defs>
    <g fill="none" stroke="${color}">
      <circle cx="60" cy="60" r="50" stroke-width="3.5"/>
      <circle cx="60" cy="60" r="29" stroke-width="1.8"/>
    </g>
    <path d="m20 55 4 5-4 5-4-5Zm80 0 4 5-4 5-4-5Z" fill="${color}"/>
    ${small ? "" : arcText(title, `top-${id}`, { size: 10.6, width: 96, serif: true, spacing: 1.1 })}
    ${small ? "" : arcText(subtitle, `bottom-${id}`, { size: 8, width: 100 })}
    ${inkEmblem(mascot, color, 60, 60, 1.04)}`;
}

export function renderPostal({ mascot, color, title, subtitle, small }: InkArtwork): string {
  return `
    <g fill="none" stroke="${color}" stroke-linecap="round">
      <circle cx="42" cy="60" r="33" stroke-width="3"/>
      <circle cx="42" cy="60" r="29" stroke-width=".9"/>
      <path d="M27 42h30m-30 36h30" stroke-width="1"/>
      <path d="M79 45c12-8 21 8 33 0m-33 10c12-8 21 8 33 0m-33 10c12-8 21 8 33 0m-33 10c12-8 21 8 33 0" stroke-width="2.3"/>
    </g>
    ${inkEmblem(mascot, color, 42, 60, .68)}
    ${small ? "" : `<g transform="translate(-18)">
      ${nameLine(title, 38, color, { size: 7.5, width: 34, spacing: .25 })}
      ${nameLine(subtitle, 85, color, { size: 6, width: 35, spacing: .25 })}
    </g>`}`;
}

function perforatedEdge(): string {
  const edge = "M13 13h5" + "a3 3 0 0 0 6 0h7".repeat(6) + "a3 3 0 0 0 6 0h5";
  return [0, 90, 180, 270].map((rotation) =>
    `<path transform="rotate(${rotation} 60 60)" d="${edge}"/>`
  ).join("");
}

export function renderPostage({ mascot, color, title, subtitle, small }: InkArtwork): string {
  return `
    <g fill="none" stroke="${color}" stroke-linejoin="round" stroke-width="2.7">
      ${perforatedEdge()}
    </g>
    <path d="M24 24h72v72H24Z" fill="none" stroke="${color}" stroke-width="1.25"/>
    <path d="M30 75h60M30 30h8m44 0h8" stroke="${color}" stroke-width="1.25"/>
    ${inkEmblem(mascot, color, 60, 49, 1.02)}
    ${small ? "" : nameLine(title, 86, color, { size: 9, width: 60, serif: true, spacing: .5 })}
    ${small || subtitle === title ? "" : nameLine(subtitle, 93, color, { size: 5.8, width: 58, spacing: .45 })}`;
}

export function renderMascotStamp({ geometry, mascot, color, title, small }: InkArtwork): string {
  const { centerY, outerPath, innerPath } = geometry;
  return `
    <path d="${outerPath}" fill="none" stroke="${color}" stroke-width="3.8"/>
    <path d="${innerPath}" fill="none" stroke="${color}" stroke-width="1.3"/>
    ${inkEmblem(mascot, color, 60, centerY - (small ? 0 : 8), small ? 1.17 : 1.07)}
    ${small ? "" : `<path d="M42 ${centerY + 17}h36" stroke="${color}" stroke-width="1"/>
      ${nameLine(title, centerY + 29, color, { size: 9.6, width: 52, serif: true, spacing: .45 })}`}`;
}

const ENAMEL_METAL = {
  brass: {
    edge: "#553522",
    side: "#795032",
    light: "#fff0ca",
    mid: "#bd8e52",
    dark: "#8c6037",
    line: "#f2ce94",
    divider: "#68402a",
    fill: "#fff0d6",
    accent: "#eab97e",
  },
  silver: {
    edge: "#3b3b3a",
    side: "#5c5d5d",
    light: "#fffefa",
    mid: "#b6b7b6",
    dark: "#777a79",
    line: "#e1e1dd",
    divider: "#48494a",
    fill: "#f1f0ec",
    accent: "#c4c5c2",
  },
};

type EnamelArtwork = Pick<InkArtwork, "geometry" | "mascot" | "title" | "small" | "id"> & {
  shape: MarkShape;
  colors: ResolvedColors;
  locked: boolean;
};

export function renderEnamel({ geometry, mascot, title, small, id, shape, colors, locked }: EnamelArtwork): string {
  const metal = locked ? ENAMEL_METAL.silver : ENAMEL_METAL.brass;
  const face = locked ? "#8f9290" : colors.face;
  const { outerPath, innerPath, highlightPath, centerY } = geometry;
  const iconY = centerY - (small ? 1 : 10);
  const labelY = centerY + (shape === "shield" ? 27 : 30);
  const labelWidth = shape === "shield" ? 37 : shape === "hex" ? 45 : 57;
  const ornament = shape === "clover"
    ? `M40 31l2 3-2 3-2-3Zm40 0 2 3-2 3-2-3Z`
    : "M31 51l3 4-3 4-3-4Zm58 0 3 4-3 4-3-4Z";

  const mascotStroke = locked ? metal.divider : "#241d19";
  const mascotFill = locked ? metal.fill : "#fffdf7";
  const mascotAccent = locked ? metal.accent : colors.accentFill;

  return `
    <defs>
      <linearGradient id="metal-${id}" x1="12" y1="6" x2="98" y2="110" gradientUnits="userSpaceOnUse">
        <stop stop-color="${metal.mid}"/>
        <stop offset=".22" stop-color="${metal.light}"/>
        <stop offset=".5" stop-color="${metal.mid}"/>
        <stop offset=".68" stop-color="${metal.light}"/>
        <stop offset="1" stop-color="${metal.dark}"/>
      </linearGradient>
      <linearGradient id="glaze-${id}" x1="0%" y1="0%" x2="85%" y2="100%">
        <stop stop-color="#ffffff" stop-opacity=".28"/>
        <stop offset=".45" stop-color="#ffffff" stop-opacity=".04"/>
        <stop offset="1" stop-color="#000000" stop-opacity=".14"/>
      </linearGradient>
    </defs>
    <!-- 3D extruded pin base -->
    <path d="${outerPath}" transform="translate(0 3.2)" fill="${metal.side}" stroke="${metal.edge}" stroke-width="1.7"/>
    <!-- Metallic rim -->
    <path d="${outerPath}" fill="url(#metal-${id})" stroke="${metal.edge}" stroke-width="1.35"/>
    <!-- Vibrant hard-enamel well -->
    <path d="${innerPath}" fill="${face}" stroke="${metal.edge}" stroke-width="1.6"/>
    <!-- Subtle top-left enamel glass sheen -->
    <path d="${innerPath}" fill="url(#glaze-${id})"/>
    <!-- Inner specular rim highlight -->
    <path d="${highlightPath}" fill="none" stroke="#ffffff" stroke-opacity=".62" stroke-width="1.2" stroke-linecap="round"/>
    ${small ? "" : `<path d="${ornament}" fill="${metal.light}" opacity=".95"/>`}
    ${mascot.render(60, iconY, mascotStroke, mascotFill, mascotAccent, small ? 1.26 : 1.13)}
    ${small ? "" : `<path d="M49 ${labelY - 13}h22" stroke="${metal.light}" stroke-width="1.15" opacity=".85"/>
      ${nameLine(title, labelY, "#fffdf7", { size: 10, width: labelWidth, serif: true, spacing: .45 })}`}`;
}

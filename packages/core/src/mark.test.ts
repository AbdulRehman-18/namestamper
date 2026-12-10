import { describe, expect, it } from "vitest";
import {
  MARK_SHAPES,
  MARK_VARIETIES,
  MASCOT_IDS,
  generateMark,
  markToDataUri,
  renderMarkSvg,
} from "./index.js";

describe("generateMark determinism", () => {
  it("produces byte-for-byte identical SVG for the same seed and options", () => {
    const first = renderMarkSvg({ seed: "Ada Lovelace" });
    const second = renderMarkSvg({ seed: "Ada Lovelace" });
    expect(first).toBe(second);
  });

  it("produces different marks for different seeds", () => {
    const a = generateMark({ seed: "Ada Lovelace" });
    const b = generateMark({ seed: "Grace Hopper" });
    expect(a.hash).not.toBe(b.hash);
    expect(a.svg).not.toBe(b.svg);
    expect(a.monogram).toBe("AL");
    expect(b.monogram).toBe("GH");
  });

  it("supports all 7 shapes", () => {
    for (const shape of MARK_SHAPES) {
      const mark = generateMark({ seed: "Satoshi", shape });
      expect(mark.shape).toBe(shape);
      expect(mark.svg).toContain(`data-shape="${shape}"`);
    }
  });

  it("supports all 6 stamp varieties", () => {
    for (const variety of MARK_VARIETIES) {
      const mark = generateMark({ seed: "Mizutama", variety });
      expect(mark.variety).toBe(variety);
      expect(mark.svg).toContain(`data-variety="${variety}"`);
    }
  });

  it("supports all 8 mascots", () => {
    for (const mascot of MASCOT_IDS) {
      const mark = generateMark({ seed: "Ciri", mascot, variety: "ring-badge" });
      expect(mark.mascotId).toBe(mascot);
      expect(mark.svg).toContain(`data-mascot="${mascot}"`);
    }
  });

  it("applies SVG turbulence & displacement filters for ink wear > 0 and omits for wear = 0", () => {
    const worn = renderMarkSvg({ seed: "Kaito", finish: "ink", wear: 2, variety: "mascot" });
    expect(worn).toContain("<feTurbulence");
    expect(worn).toContain("<feDisplacementMap");

    const crisp = renderMarkSvg({ seed: "Kaito", finish: "ink", wear: 0, variety: "mascot" });
    expect(crisp).not.toContain("<filter");
  });

  it("renders enamel finish with bevel gradient", () => {
    const enamel = renderMarkSvg({
      seed: "Mizutama",
      finish: "enamel",
      ink: "jade",
    });
    expect(enamel).toContain("<linearGradient");
    expect(enamel).toContain('data-finish="enamel"');
  });

  it("renders locked state in silver palette", () => {
    const locked = generateMark({
      seed: "Locked Badge",
      finish: "enamel",
      ink: "gold",
      state: "locked",
    });
    expect(locked.state).toBe("locked");
    expect(locked.colors.face).toContain("silver");
    expect(locked.svg).toContain('data-state="locked"');
  });

  it("converts SVG to a valid UTF-8 data URI", () => {
    const svg = renderMarkSvg({ seed: "URI Test" });
    const uri = markToDataUri(svg);
    expect(uri.startsWith("data:image/svg+xml;utf8,")).toBe(true);
    expect(decodeURIComponent(uri.replace("data:image/svg+xml;utf8,", ""))).toBe(
      svg
    );
  });
});

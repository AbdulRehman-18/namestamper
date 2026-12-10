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

  it("supports every stamp variety", () => {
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

  it("honors an explicit ink finish for enamel pin presets", () => {
    const svg = renderMarkSvg({ seed: "Coffee Club", variety: "enamel-pin", finish: "ink" });

    expect(svg).toContain('data-finish="ink"');
    expect(svg).toContain("<feDisplacementMap");
    expect(svg).not.toContain("<linearGradient");
  });

  it("keeps user lettering intact when escaping SVG text", () => {
    const svg = renderMarkSvg({
      seed: "Ampersand",
      variety: "postal",
      label: "SALT & PEPPER",
      subtitle: "< AIR >",
    });

    expect(svg).toContain("SALT &amp; PEPPER");
    expect(svg).toContain("&lt; AIR &gt;");
  });

  it("renders editable rubber-stamp lettering as vector paths", () => {
    const options = { seed: "Frog", variety: "carved", mascot: "smile", shape: "round", wear: 0 } as const;
    const mark = generateMark({ ...options, label: "A" });

    expect(mark.finish).toBe("ink");
    expect(mark.svg).toContain('translate(60.00');
    expect(mark.svg).toContain('d="M0 10 3.4.4 7 10M1.5 6.4h4"');
    expect(mark.svg).not.toContain("<text");
    expect(renderMarkSvg({ ...options, label: "B" })).not.toBe(mark.svg);
  });

  it("renders a die-cut enamel rim around the artwork without a stock frame", () => {
    const options = { seed: "Moon", variety: "die-cut", mascot: "moon" } as const;
    const mark = generateMark(options);

    expect(mark.finish).toBe("enamel");
    expect(mark.svg).toContain('in="SourceAlpha" operator="dilate"');
    expect(mark.svg).not.toContain("<linearGradient");
    expect(renderMarkSvg({ ...options, finish: "ink" })).not.toContain("<feMorphology");
  });

  it("embeds the image in portable ink and enamel stamps", () => {
    const image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lG8AAAAASUVORK5CYII=";
    const options = { seed: "Artwork", image, variety: "postal" } as const;

    const mark = generateMark(options);
    expect(mark.variety).toBe("die-cut");
    expect(mark.svg).toContain(`<image href="${image}"`);
    const ink = renderMarkSvg({ ...options, finish: "ink" });
    expect(ink).toContain('result="impression"');
    expect(ink).not.toContain("<feMorphology");
  });

  it("ignores image sources that are not embedded PNG data", () => {
    const options = { seed: "Artwork", variety: "postal" } as const;
    const image = 'data:image/svg+xml,<svg onload="evil()"/>';
    expect(renderMarkSvg({ ...options, image })).toBe(renderMarkSvg(options));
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

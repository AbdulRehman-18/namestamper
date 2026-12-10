import type { MarkShape } from "./types.js";

export interface ShapeGeometry {
  /** Outer silhouette path in 120x120 viewBox */
  outerPath: string;
  /** Inner border path in 120x120 viewBox */
  innerPath: string;
  /** Top-left specular highlight path for enamel finish */
  highlightPath: string;
  /** Center Y offset for emblem & monogram */
  centerY: number;
}

export const SHAPE_GEOMETRIES: Record<MarkShape, ShapeGeometry> = {
  rect: {
    outerPath: "M 14 14 H 106 V 106 H 14 Z",
    innerPath: "M 21 21 H 99 V 99 H 21 Z",
    highlightPath: "M 20 20 H 98 L 90 30 H 28 V 84 L 20 92 Z",
    centerY: 60,
  },
  round: {
    outerPath:
      "M 60 8 A 52 52 0 1 1 59.99 8 Z",
    innerPath:
      "M 60 16 A 44 44 0 1 1 59.99 16 Z",
    highlightPath:
      "M 26 42 A 40 40 0 0 1 92 34 A 44 44 0 0 0 28 50 Z",
    centerY: 60,
  },
  hanko: {
    // Traditional vertical-pill / rounded-corner seal
    outerPath:
      "M 32 10 H 88 A 14 14 0 0 1 102 24 V 96 A 14 14 0 0 1 88 110 H 32 A 14 14 0 0 1 18 96 V 24 A 14 14 0 0 1 32 10 Z",
    innerPath:
      "M 35 17 H 85 A 9 9 0 0 1 94 26 V 94 A 9 9 0 0 1 85 103 H 35 A 9 9 0 0 1 26 94 V 26 A 9 9 0 0 1 35 17 Z",
    highlightPath:
      "M 27 32 A 10 10 0 0 1 37 20 H 82 L 74 28 H 35 V 78 L 27 86 Z",
    centerY: 60,
  },
  hex: {
    outerPath:
      "M 60 8 L 105 34 V 86 L 60 112 L 15 86 V 34 Z",
    innerPath:
      "M 60 16 L 98 38 V 82 L 60 104 L 22 82 V 38 Z",
    highlightPath:
      "M 24 40 L 60 19 L 94 38 L 84 44 L 60 30 L 30 47 Z",
    centerY: 60,
  },
  arch: {
    outerPath:
      "M 16 56 A 44 44 0 0 1 104 56 V 100 A 8 8 0 0 1 96 108 H 24 A 8 8 0 0 1 16 100 Z",
    innerPath:
      "M 23 57 A 37 37 0 0 1 97 57 V 97 A 4 4 0 0 1 93 101 H 27 A 4 4 0 0 1 23 97 Z",
    highlightPath:
      "M 24 54 A 37 37 0 0 1 88 30 L 79 38 A 30 30 0 0 0 30 58 Z",
    centerY: 64,
  },
  shield: {
    outerPath:
      "M 18 16 H 102 V 60 C 102 86 60 108 60 108 C 60 108 18 86 18 60 Z",
    innerPath:
      "M 25 23 H 95 V 58 C 95 79 60 99 60 99 C 60 99 25 79 25 58 Z",
    highlightPath:
      "M 25 23 H 93 L 85 32 H 33 V 66 L 25 74 Z",
    centerY: 56,
  },
  clover: {
    // 4-lobe scalloped clover badge
    outerPath:
      "M 60 10 C 76 10 82 22 80 32 C 90 28 106 34 108 50 C 110 66 96 74 86 72 C 92 84 86 102 70 106 C 58 109 50 98 48 88 C 38 96 22 92 16 78 C 10 64 20 52 30 50 C 20 42 22 24 36 16 C 46 11 54 12 60 10 Z",
    innerPath:
      "M 60 19 C 71 19 76 28 74 36 C 83 34 96 39 98 51 C 99 63 89 69 80 68 C 85 78 80 92 68 95 C 58 98 52 89 50 81 C 41 87 29 84 24 73 C 19 62 27 53 36 51 C 28 45 29 31 40 24 C 48 20 55 20 60 19 Z",
    highlightPath:
      "M 34 32 A 22 22 0 0 1 68 24 L 63 32 A 16 16 0 0 0 38 40 Z",
    centerY: 58,
  },
};

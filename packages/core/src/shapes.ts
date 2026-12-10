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
    outerPath: "M25 13H95Q107 13 107 25V95Q107 107 95 107H25Q13 107 13 95V25Q13 13 25 13Z",
    innerPath: "M25 19H95Q101 19 101 25V95Q101 101 95 101H25Q19 101 19 95V25Q19 19 25 19Z",
    highlightPath: "M19 38V26Q19 19 26 19H52",
    centerY: 60,
  },
  round: {
    outerPath: "M60 9a51 51 0 1 1 0 102 51 51 0 1 1 0-102Z",
    innerPath: "M60 15a45 45 0 1 1 0 90 45 45 0 1 1 0-90Z",
    highlightPath: "M22 43A42 42 0 0 1 57 18",
    centerY: 60,
  },
  hanko: {
    outerPath: "M36 9H84Q100 9 100 25V95Q100 111 84 111H36Q20 111 20 95V25Q20 9 36 9Z",
    innerPath: "M36 15H84Q94 15 94 25V95Q94 105 84 105H36Q26 105 26 95V25Q26 15 36 15Z",
    highlightPath: "M26 39V25Q26 15 36 15H56",
    centerY: 60,
  },
  hex: {
    outerPath: "M54 11Q60 8 66 11L100 31Q106 34 106 41V79Q106 86 100 89L66 109Q60 112 54 109L20 89Q14 86 14 79V41Q14 34 20 31Z",
    innerPath: "M57 17Q60 15 63 17L98 37Q100 38 100 41V79Q100 82 98 83L63 103Q60 105 57 103L22 83Q20 82 20 79V41Q20 38 22 37Z",
    highlightPath: "M21 49V41Q21 39 23 38L55 19",
    centerY: 60,
  },
  arch: {
    outerPath: "M15 55a45 45 0 1 1 90 0v43q0 10-10 10H25q-10 0-10-10Z",
    innerPath: "M21 55a39 39 0 1 1 78 0v43q0 4-4 4H25q-4 0-4-4Z",
    highlightPath: "M22 52A38 38 0 0 1 53 18",
    centerY: 63,
  },
  shield: {
    outerPath: "M17 19Q40 19 60 10Q80 19 103 19V57Q103 89 60 110Q17 89 17 57Z",
    innerPath: "M23 25Q42 24 60 17Q78 24 97 25V57Q97 85 60 103Q23 85 23 57Z",
    highlightPath: "M24 50V26Q42 25 59 18",
    centerY: 56,
  },
  clover: {
    outerPath: "M60 18C78 3 101 16 102 35Q103 47 93 60Q103 73 102 85C101 104 78 117 60 102C42 117 19 104 18 85Q17 73 27 60Q17 47 18 35C19 16 42 3 60 18Z",
    innerPath: "M60 26C77 10 95 21 96 36Q97 47 85 60Q97 73 96 84C95 99 77 110 60 94C43 110 25 99 24 84Q23 73 35 60Q23 47 24 36C25 21 43 10 60 26Z",
    highlightPath: "M25 38Q26 24 39 21Q46 19 53 23",
    centerY: 60,
  },
};

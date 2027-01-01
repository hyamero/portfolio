import { describe, expect, test } from "bun:test";

import { cellHash, fbm, pcg, starMapSvg, u01 } from "./star-field";

// Pinned from one vgpu/node run of noise.wgsl: index i, pcg(7919 i + 1), u01(cellHash(i − 8, 3 − i, 101)) and fbm(0.37 i, 1.3, 3, 7).
const GPU = [
  [0, 2831084092, 0.8332586884498596, 0.48246878385543823],
  [5, 1953814019, 0.38231366872787476, 0.5852159261703491],
  [11, 2418778161, 0.0745166540145874, 0.5071955919265747],
  [15, 2276300552, 0.8150473833084106, 0.2821023166179657],
] as const;

describe("the hash port", () => {
  for (const [i, hash, cell, noise] of GPU) {
    test(`matches the GPU at ${i}`, () => {
      expect(pcg(7919 * i + 1)).toBe(hash);
      expect(u01(cellHash(i - 8, 3 - i, 101))).toBe(cell);
      expect(fbm(Math.fround(Math.fround(0.37) * i), Math.fround(1.3), 3, 7)).toBeCloseTo(noise, 5);
    });
  }
});

describe("starMapSvg", () => {
  test("is 16 KB or less, gzipped", () => {
    expect(Bun.gzipSync(new TextEncoder().encode(starMapSvg(2560, 1600))).length).toBeLessThanOrEqual(16384);
  });
});

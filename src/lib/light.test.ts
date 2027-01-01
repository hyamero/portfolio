import { describe, expect, test } from "bun:test";

import { BG, encode, hex } from "./light";

describe("encode", () => {
  test("turns the linear background back into the page's #06070a", () => {
    expect(hex(encode(BG))).toBe("#06070a");
  });
});

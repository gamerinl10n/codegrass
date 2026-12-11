import test from "node:test";
import assert from "node:assert/strict";
import { colors, render, styles } from "./render.mjs";

const options = { handle: "demo", end: "2026-11-28", days: new Map([["2026-11-28", 7]]) };

test("all card options keep the selected width and daily total", () => {
  for (const style of styles) for (const color of colors) {
    for (const theme of ["light", "dark"]) for (const size of ["half", "full"]) {
      const svg = render({ ...options, style, color, theme, size, weeks: 13 });
      assert.ok(svg.includes(`width="${size === "half" ? 380 : 760}"`));
      assert.ok(svg.includes("7 solved"));
      assert.ok(!/NaN|undefined/.test(svg));
    }
  }
});

test("rejects unsupported sizes and impossible dates", () => {
  assert.throws(() => render({ ...options, size: "mini" }), RangeError);
  assert.throws(() => render({ ...options, end: "2026-02-29" }), RangeError);
});

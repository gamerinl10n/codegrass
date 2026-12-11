import test from "node:test";
import assert from "node:assert/strict";
import { render, styles } from "./render.mjs";

test("winter forest keeps 365 tiles and selects trees by daily solves", () => {
  assert.ok(styles.includes("winter-forest"));
  const end = "2026-11-28";
  const cases = [
    [0, null], [1, "sprout"], [2, "bare"], [3, "bare"],
    [4, "birch"], [6, "birch"], [7, "pine"], [9, "pine"],
    [10, "snowpine"], [19, "snowpine"], [20, "star"], [29, "star"],
    [30, "planetaria"], [100, "planetaria"],
  ];
  for (const theme of ["light", "dark"]) {
    for (const [count, tree] of cases) {
      const svg = render({
        handle: "demo", end, days: new Map([[end, count]]),
        style: "winter-forest", theme, size: "half",
      });
      const dates = [...svg.matchAll(/data-day="([^"]+)"/g)].map(m => m[1]);
      assert.equal(dates.length, 365);
      assert.equal(new Set(dates).size, 365);
      assert.ok(svg.includes(`data-day="${end}" data-count="${count}"`));
      const trees = [...svg.matchAll(/data-tree="([^"]+)"/g)].map(m => m[1]);
      assert.deepEqual(trees, tree ? [tree] : [], `${theme}: ${count} solved`);
    }
  }
});

test("omitting style selects Winter Forest and explicit Classic still works", () => {
  const end = "2026-11-28";
  const options = { handle: "demo", end, days: new Map([[end, 30]]) };
  const card = render(options);
  assert.equal(card, render({ ...options, style: "winter-forest" }));
  assert.ok(card.includes('data-tree="planetaria"'));
  assert.ok(!render({ ...options, style: "classic" }).includes("data-tree="));
});

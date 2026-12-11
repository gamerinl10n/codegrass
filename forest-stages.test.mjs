import test from "node:test";
import assert from "node:assert/strict";
import { forestScene } from "./forest.mjs";

test("forest trees follow daily solve thresholds in both themes", () => {
  const cases = [
    [0, null], [1, "sprout"], [2, "sapling"], [3, "sapling"],
    [4, "oak"], [6, "oak"], [7, "pine"], [9, "pine"],
    [10, "cherry"], [19, "cherry"], [20, "maple"], [29, "maple"],
    [30, "gold"], [100, "gold"],
  ];
  for (const theme of ["light", "dark"]) {
    for (const [count, species] of cases) {
      const svg = forestScene({
        width: 380, theme, palette: {}, title: "", description: "",
        days: [{ date: "2026-01-01", count }], total: count, activeDays: Number(count > 0),
      });
      const trees = [...svg.matchAll(/data-tree="([^"]+)"/g)].map(m => m[1]);
      assert.deepEqual(trees, species ? [species] : [], `${theme}: ${count} solved`);
    }
  }
});

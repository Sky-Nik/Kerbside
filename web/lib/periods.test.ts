import { test } from "node:test";
import assert from "node:assert/strict";
import { bucketOf, defaultWeekAt, series, shift, weekShares } from "./periods.ts";

test("week, month and financial-year buckets", () => {
  const w = bucketOf("week", "2026-11-15"); // a Sunday
  assert.deepEqual([w.start, w.end], ["2026-11-09", "2026-11-15"]);
  assert.equal(shift("week", w, -1).start, "2026-11-02");
  const m = bucketOf("month", "2026-02-14");
  assert.deepEqual([m.start, m.end, m.label], ["2026-02-01", "2026-02-28", "Feb 2026"]);
  assert.equal(shift("month", bucketOf("month", "2027-01-05"), -1).start, "2026-12-01");
  const y = bucketOf("year", "2026-03-01");
  assert.deepEqual([y.key, y.start, y.end], ["2025-26", "2025-07-01", "2026-06-30"]);
  assert.equal(shift("year", y, 1).key, "2026-27");
  assert.deepEqual(series("month", bucketOf("month", "2026-11-01"), 3).map((b) => b.short), ["Sep", "Oct", "Nov"]);
});

test("dashboard opens on last week until this week has entries", () => {
  assert.equal(defaultWeekAt("2026-11-16", ["2026-11-09"]), "2026-11-09");
  assert.equal(defaultWeekAt("2026-11-18", ["2026-11-09", "2026-11-16"]), "2026-11-18");
});

test("a monthly summary spreads across its weeks by days; a weekly entry stays in its week", () => {
  const nov = weekShares("2026-11-01", "2026-11-30");
  assert.equal(nov[0][0], "2026-10-26"); assert.ok(Math.abs(nov[0][1] - 1 / 30) < 1e-9);  // Sun 1 Nov is the last day of that week
  assert.ok(Math.abs(nov.reduce((t, [, k]) => t + k, 0) - 1) < 1e-9);
  assert.deepEqual(weekShares("2026-11-16", "2026-11-22"), [["2026-11-16", 1]]);
  assert.deepEqual(weekShares("2026-11-23", null), [["2026-11-23", 1]]);
});

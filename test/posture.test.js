import test from "node:test";
import assert from "node:assert/strict";
import { classifyPosture, DEFAULT_THRESHOLDS, summarize } from "../src/posture.js";

const classify = (distance, light, thresholds = DEFAULT_THRESHOLDS) =>
  classifyPosture({ distance, light }, thresholds);

test("classifies readings at the threshold boundaries", () => {
  assert.equal(classify(29, 100), "BAD POSTURE");
  assert.equal(classify(30, 100), "AVERAGE POSTURE");
  assert.equal(classify(39, 100), "AVERAGE POSTURE");
  assert.equal(classify(40, 100), "GOOD POSTURE");
  assert.equal(classify(60, 29), "BAD POSTURE");
});

test("uses the thresholds chosen in settings", () => {
  assert.equal(classify(45, 100, { distance: 50, light: 30 }), "BAD POSTURE");
});

test("counts consecutive bad readings as one event", () => {
  const readings = [50, 20, 25, 50, 20].map((distance) => ({ distance, light: 100 }));
  assert.deepEqual(summarize(readings, DEFAULT_THRESHOLDS), {
    goodPercent: 40,
    badEvents: 2,
    averageDistance: 33,
    averageLight: 100
  });
});

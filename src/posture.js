export const DEFAULT_THRESHOLDS = { distance: 30, light: 30 };

// Readings less than this far above a threshold count as "average".
const AVERAGE_MARGIN = 10;

const SCORES = {
  "GOOD POSTURE": 100,
  "AVERAGE POSTURE": 60,
  "BAD POSTURE": 20
};

export function classifyPosture({ distance, light }, thresholds) {
  const margin = Math.min(
    distance - thresholds.distance,
    light - thresholds.light
  );
  if (margin < 0) return "BAD POSTURE";
  if (margin < AVERAGE_MARGIN) return "AVERAGE POSTURE";
  return "GOOD POSTURE";
}

export function postureScore(status) {
  return SCORES[status];
}

export function summarize(readings, thresholds) {
  const statuses = readings.map((r) => classifyPosture(r, thresholds));
  const mean = (key) =>
    Math.round(readings.reduce((sum, r) => sum + r[key], 0) / readings.length);

  return {
    goodPercent: Math.round(
      (statuses.filter((s) => s === "GOOD POSTURE").length / statuses.length) * 100
    ),
    // An event starts when posture turns bad, however long it then stays bad.
    badEvents: statuses.filter(
      (s, i) => s === "BAD POSTURE" && statuses[i - 1] !== "BAD POSTURE"
    ).length,
    averageDistance: mean("distance"),
    averageLight: mean("light")
  };
}

import { useEffect, useState } from "react";

const MAX_READINGS = 80;

const step = (value, change, min, max) =>
  Math.round(
    Math.max(min, Math.min(max, value + (Math.random() * 2 - 1) * change))
  );

// Simulates a light and distance sensor and returns the latest readings.
export default function useSensorData() {
  const [readings, setReadings] = useState([{ light: 50, distance: 40 }]);

  useEffect(() => {
    const interval = setInterval(() => {
      setReadings((prev) => {
        const last = prev.at(-1);
        const next = {
          light: step(last.light, 20, 0, 200),
          distance: step(last.distance, 10, 20, 80)
        };
        return [...prev, next].slice(-MAX_READINGS);
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return readings;
}

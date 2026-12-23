import { Link } from "react-router-dom";
import LineChart from "../components/LineChart";
import { summarize } from "../posture";

const LIGHT_DOMAIN = [0, 200];

export default function History({ readings, thresholds }) {
  const summary = summarize(readings, thresholds);
  const cardStyle = {
    padding: "20px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "20px"
  };

  return (
    <div style={{ background: "#f3f3f3", minHeight: "100vh" }}>
      <div
        style={{
          color: "#000",
          padding: "30px",
          fontFamily: "Arial, sans-serif",
          maxWidth: "900px",
          margin: "0 auto"
        }}
      >
        <Link to="/">← Dashboard</Link>
        <h1>History</h1>
        <p>Based on the last {readings.length} simulated readings.</p>

        <div style={cardStyle}>
          <h2>Light Level Trend</h2>
          <LineChart
            values={readings.map((r) => r.light)}
            domain={LIGHT_DOMAIN}
            color="#7b5cff"
            label="Light level over time"
          />
        </div>

        <div style={cardStyle}>
          <h2>Session Summary</h2>
          <ul>
            <li>Good posture: {summary.goodPercent}%</li>
            <li>Bad posture events: {summary.badEvents}</li>
            <li>Average distance: {summary.averageDistance} cm</li>
            <li>Average light: {summary.averageLight} lux</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

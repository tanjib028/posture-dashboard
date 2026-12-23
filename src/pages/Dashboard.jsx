import { Link } from "react-router-dom";
import LightMeter from "../components/LightMeter";
import AlertBox from "../components/AlertBox";
import LineChart from "../components/LineChart";
import { classifyPosture, postureScore } from "../posture";

const LIGHT_DOMAIN = [0, 200];
const DISTANCE_DOMAIN = [20, 80];
const SCORE_DOMAIN = [0, 100];

export default function Dashboard({ readings, thresholds }) {
  const { light, distance } = readings.at(-1);
  const status = classifyPosture({ light, distance }, thresholds);

  const isBad = status === "BAD POSTURE";
  const isAverage = status === "AVERAGE POSTURE";

  const pageStyle = {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",

    // ⭐ Background color modes
    background: isBad
      ? "linear-gradient(135deg, #ff4d4d, #ff8080)" // RED MODE
      : isAverage
      ? "linear-gradient(135deg, #ffdd55, #ffe680)" // YELLOW MODE
      : "linear-gradient(135deg, #e9e9e9, #ffffff)", // NORMAL MODE

    transition: "background 0.6s ease",
    color: "#222",

    // ⭐ Glow animations
    animation: isBad
      ? "glowPulseRed 1.5s infinite"
      : isAverage
      ? "glowPulseYellow 1.5s infinite"
      : "none"
  };

  const cardStyle = {
    padding: "20px",
    background: "rgba(255,255,255,0.95)",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    color: "#333",
    transition: "transform 0.3s ease, box-shadow 0.3s ease"
  };

  const linkStyle = {
    padding: "10px",
    background: "#333",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none"
  };

  return (
    <div style={pageStyle}>
      {/* Sidebar */}
      <div
        style={{
          width: "220px",
          background: "#1e1e1e",
          color: "white",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}
      >
        <h2 style={{ margin: 0, fontSize: "22px" }}>Dashboard</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/settings" style={linkStyle}>Settings</Link>
          <Link to="/history" style={linkStyle}>History</Link>
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          padding: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          maxWidth: "900px",
          margin: "0 auto"
        }}
      >
        {/* ⭐ Headline Card */}
        <div
          style={{
            padding: "20px",
            background: "rgba(255,255,255,0.95)",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            textAlign: "center",
            marginBottom: "10px",
            transition: "transform 0.3s ease"
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h1
            style={{
              fontSize: "2.8rem",
              fontWeight: "700",
              background: "linear-gradient(90deg, #7b5cff, #ff6ec7)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              animation: "headlineBounce 2s ease infinite",
              letterSpacing: "1px",
              margin: 0
            }}
          >
            Posture Monitoring Dashboard
          </h1>
        </div>

        {/* Sensor Readings */}
        <div
          style={cardStyle}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h2>Sensor Readings</h2>
          <p>Light: {light} lux</p>
          <p>Distance: {distance} cm</p>
          <p
            style={{
              fontSize: "30px",
              fontWeight: "bold",
              color:
                status === "GOOD POSTURE"
                  ? "#00b359"
                  : status === "AVERAGE POSTURE"
                  ? "#ffcc00"
                  : "#ff3333",
              transition: "color 0.4s ease"
            }}
          >
            {status}
          </p>
        </div>

        {/* Light Meter */}
        <div
          style={cardStyle}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h2>Light Meter</h2>
          <LightMeter value={light} />
        </div>

        {/* Posture Alerts */}
        <div
          style={cardStyle}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h2>Posture Alerts</h2>
          <AlertBox status={status} />
        </div>

        {/* ⭐ Graphs Section */}
        <div
          style={cardStyle}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h2>Light History</h2>
          <LineChart
            values={readings.map((r) => r.light)}
            domain={LIGHT_DOMAIN}
            color="#7b5cff"
            label="Light level over time"
          />

          <h2 style={{ marginTop: "20px" }}>Distance History</h2>
          <LineChart
            values={readings.map((r) => r.distance)}
            domain={DISTANCE_DOMAIN}
            color="#ff6ec7"
            label="Distance over time"
          />

          <h2 style={{ marginTop: "20px" }}>Posture Score Trend</h2>
          <LineChart
            values={readings.map((r) =>
              postureScore(classifyPosture(r, thresholds))
            )}
            domain={SCORE_DOMAIN}
            color="#00b359"
            label="Posture score over time"
          />
        </div>
      </div>
    </div>
  );
}
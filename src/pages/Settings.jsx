import { Link } from "react-router-dom";

const FIELDS = [
  { key: "light", title: "Light Threshold", min: 0, max: 200, unit: "lux" },
  { key: "distance", title: "Distance Threshold", min: 10, max: 80, unit: "cm" }
];

export default function Settings({ thresholds, onChange }) {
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
          maxWidth: "700px",
          margin: "0 auto"
        }}
      >
        <Link to="/">← Dashboard</Link>
        <h1>Settings</h1>
        <p>Readings below a threshold count as bad posture.</p>

        {FIELDS.map(({ key, title, min, max, unit }) => (
          <div key={key} style={cardStyle}>
            <h2>
              <label htmlFor={key}>{title}</label>
            </h2>
            <input
              id={key}
              type="range"
              min={min}
              max={max}
              value={thresholds[key]}
              onChange={(e) =>
                onChange({ ...thresholds, [key]: Number(e.target.value) })
              }
            />
            <p>
              Current: {thresholds[key]} {unit}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

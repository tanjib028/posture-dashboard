export default function LightMeter({ value }) {
  const barStyle = {
    height: "20px",
    width: `${(value / 200) * 100}%`,
    background:
      value < 40 ? "#ff4d4d" : value < 80 ? "#ffcc00" : "#4dff88",
    borderRadius: "10px",
    transition: "width 0.4s ease, background 0.4s ease",
    boxShadow: value < 40 ? "0 0 15px #ff4d4d" : "0 0 10px #4dff88"
  };

  return (
    <div
      style={{
        width: "100%",
        background: "#ddd",
        borderRadius: "10px",
        overflow: "hidden"
      }}
    >
      <div style={barStyle}></div>
    </div>
  );
}
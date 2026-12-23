export default function AlertBox({ status }) {
  const isGood = status === "GOOD POSTURE";

  const alertStyle = {
    padding: "15px",
    borderRadius: "10px",
    background: isGood ? "#d4ffd4" : "#ffd4d4",
    color: isGood ? "#0a7a0a" : "#a30000",
    fontWeight: "bold",
    transition: "all 0.3s ease",
    animation: isGood ? "none" : "shake 0.4s ease"
  };

  return (
    <div style={alertStyle}>
      {isGood
        ? "Great! Your posture looks good."
        : "Warning: Your posture needs attention!"}
    </div>
  );
}
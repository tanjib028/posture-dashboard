import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import History from "./pages/History";
import useSensorData from "./hooks/useSensorData";
import { DEFAULT_THRESHOLDS } from "./posture";

export default function App() {
  const readings = useSensorData();
  const [thresholds, setThresholds] = useState(DEFAULT_THRESHOLDS);

  return (
    <Routes>
      <Route
        path="/"
        element={<Dashboard readings={readings} thresholds={thresholds} />}
      />
      <Route
        path="/settings"
        element={<Settings thresholds={thresholds} onChange={setThresholds} />}
      />
      <Route
        path="/history"
        element={<History readings={readings} thresholds={thresholds} />}
      />
    </Routes>
  );
}

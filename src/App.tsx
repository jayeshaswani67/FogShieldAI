
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ConfigProvider, App as AntApp, theme } from "antd";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import LiveMap from "./pages/LiveMap";

import "./App.css";
import RiskAnalysis from "./pages/RiskAnalysis";
import Alerts from "./pages/Alerts";
import History from "./pages/History";
import LandingPage from "./pages/LandingPage";
import Settings from "./pages/Settings";


function App() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: "#079669",
          colorBgBase: "#ffffff",
          colorTextBase: "#172536",
          colorBorder: "#e7edf2",
          borderRadius: 9,
          fontFamily: "Inter, sans-serif",
        },
      }}
    >
      <AntApp>
        <BrowserRouter>
  <Routes>
    {/* Public landing page */}
    <Route path="/" element={<LandingPage />} />

    {/* Dashboard application */}
    <Route element={<MainLayout />}>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/live-map" element={<LiveMap />} />
      <Route path="/risk-analysis" element={<RiskAnalysis />} />
      <Route path="/alerts" element={<Alerts />} />
      <Route path="/history" element={<History />} />
      <Route path="/settings" element={<Settings />} />
    </Route>
  </Routes>
</BrowserRouter>
      </AntApp>
    </ConfigProvider>
  );
}

export default App;

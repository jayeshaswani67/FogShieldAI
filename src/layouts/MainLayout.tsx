
import { Outlet } from "react-router-dom";
import { Bell, ShieldCheck } from "lucide-react";
import { Button, Tag } from "antd";

import Sidebar from "../components/Sidebar";

export default function MainLayout() {
  return (
    <div className="dashboard">
      <header className="topbar">
        <div className="topbar-left">
          <div className="brand-logo">
            <ShieldCheck size={23} />
          </div>

          <div>
            <div className="brand-name">
              FogShield<span>AI</span>
            </div>
            <div className="brand-caption">
              ROAD WEATHER INTELLIGENCE
            </div>
          </div>
        </div>

        <div className="topbar-right">
          <Tag color="green" className="live-tag">
            <span className="live-dot" />
            LIVE MONITORING
          </Tag>

          <Button
            type="text"
            className="icon-button"
            icon={<Bell size={19} />}
          />

          <div className="profile-avatar">F</div>
        </div>
      </header>

      <div className="dashboard-layout">
        <Sidebar />

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

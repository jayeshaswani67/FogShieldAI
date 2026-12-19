
import { Outlet } from "react-router-dom";
import { Bell, UserCircle } from "lucide-react";
import Sidebar from "./Sidebar";
import "./AppLayout.css";

export default function AppLayout() {
  return (
    <div className="fog-app-layout">
      <Sidebar />

      <div className="fog-main-area">
        <header className="fog-topbar">
          <div>
            <span className="topbar-label">
              ENVIRONMENTAL INTELLIGENCE
            </span>
          </div>

          <div className="topbar-actions">
            <button
              className="topbar-icon-button"
              aria-label="Notifications"
            >
              <Bell size={18} />
            </button>

            <div className="topbar-divider" />

            <div className="topbar-user">
              <UserCircle size={27} />
              <div>
                <strong>FogShield User</strong>
                <small>Monitoring Account</small>
              </div>
            </div>
          </div>
        </header>

        <main className="fog-page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

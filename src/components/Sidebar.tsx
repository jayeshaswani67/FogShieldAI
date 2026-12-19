
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  ChartNoAxesCombined,
  Bell,
  History,
  ShieldCheck,
  ChevronLeft,
  Settings,
} from "lucide-react";

import "./Sidebar.css";

const navigation = [
  {
    label: "Overview",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Live Map",
    path: "/live-map",
    icon: Map,
  },
  {
    label: "Risk Analysis",
    path: "/risk-analysis",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Alerts",
    path: "/alerts",
    icon: Bell,
  },
  {
    label: "History",
    path: "/history",
    icon: History,
  },
];

export default function Sidebar() {
  return (
    <aside className="fog-sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <ShieldCheck size={23} />
        </div>

        <div className="sidebar-brand-text">
          <h2>FogShield</h2>
          <span>ENVIRONMENTAL AI</span>
        </div>

        <button className="sidebar-collapse">
          <ChevronLeft size={17} />
        </button>
      </div>

      <div className="sidebar-section-label">
        WORKSPACE
      </div>

      <nav className="sidebar-navigation">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-section-label">
          PREFERENCES
        </div>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `sidebar-nav-link ${isActive ? "active" : ""}`
          }
        >
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <div className="sidebar-status">
          <span className="status-indicator" />
          <div>
            <strong>FogShield System</strong>
            <small>Monitoring enabled</small>
          </div>
        </div>

        <div className="sidebar-version">
          FogShield AI · v1.0.0
        </div>
      </div>
    </aside>
  );
}

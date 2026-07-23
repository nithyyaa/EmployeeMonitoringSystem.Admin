import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Monitor,
  Laptop,
  BarChart3,
  Settings,
 
  MonitorSmartphone,
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
      end: true,
    },
    {
      name: "Employees",
      path: "/employees",
      icon: Users,
    },
    {
      name: "Live Monitoring",
      path: "/monitoring",
      icon: Monitor,
      live: true,
    },
    {
      name: "Devices",
      path: "/devices",
      icon: Laptop,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: BarChart3,
    },
  
  
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="sidebar shell-scroll">
      <div className="sidebar-logo">
        <div className="sidebar-logo-mark">
          <MonitorSmartphone size={20} strokeWidth={2.25} />
        </div>

        <div className="sidebar-logo-text">
          <h2>Employee Monitoring</h2>
          <p>Admin Dashboard</p>
        </div>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `menu-item${isActive ? " active" : ""}`
              }
            >
              <span className="menu-item-icon">
                <Icon size={18} strokeWidth={2} />
              </span>

              <span className="menu-item-label">{item.name}</span>

              {item.live && (
                <span className="menu-item-live" aria-label="Live">
                  <span className="menu-item-live-dot" />
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
  <div className="sidebar-status">
    <span className="sidebar-status-dot" />
    <span>System Online</span>
  </div>
</div>
    </aside>
  );
}

export default Sidebar;
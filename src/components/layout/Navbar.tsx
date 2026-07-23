import "./Navbar.css";
import { useNavigate } from "react-router-dom";
import { Bell, LogOut, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import NotificationDropdown from "./NotificationDropdown";

function Navbar() {
  const navigate = useNavigate();

  const employeeName =
    localStorage.getItem("employeeName") ?? "Admin";

  const [showNotifications, setShowNotifications] =
    useState(false);

  const notificationRef =
    useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(
          event.target as Node
        )
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("employeeId");
    localStorage.removeItem("employeeName");
    localStorage.removeItem("role");

    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-search">
        <Search
          size={18}
          className="navbar-search-icon"
        />

        <input
          type="text"
          placeholder="Global Search (Coming Soon)"
          disabled
        />
      </div>

      <div className="navbar-right">
        <div
          className="notification-wrapper"
          ref={notificationRef}
        >
          <button
            className="notification-button"
            aria-label="Notifications"
            onClick={() =>
              setShowNotifications(
                !showNotifications
              )
            }
          >
            <Bell size={20} />
            <span className="notification-dot" />
          </button>

          {showNotifications && (
            <NotificationDropdown />
          )}
        </div>

        <div className="profile-card">
          <div className="profile-avatar">
            {employeeName.charAt(0).toUpperCase()}
          </div>

          <span className="profile-name">
            {employeeName}
          </span>
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
import "./NotificationDropdown.css";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../services/api";

interface Alert {
  auditLogId: string;
  employeeName: string;
  alertType: string;
  message: string;
  createdAt: string;
}

function NotificationDropdown() {
  const navigate = useNavigate();

  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      const response = await api.get("/Alert");

      setAlerts(response.data);
    } catch (error) {
      console.error("Failed to load alerts", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="notification-dropdown">
      <div className="notification-header">
        <Bell size={18} />
        <span>Notifications</span>
      </div>

      {loading ? (
        <div className="notification-item">
          Loading...
        </div>
      ) : alerts.length === 0 ? (
        <div className="notification-item">
          No notifications
        </div>
      ) : (
        alerts.slice(0, 5).map((alert) => (
          <div
            key={alert.auditLogId}
            className="notification-item"
          >
            <div className="notification-title">
              {alert.alertType}
            </div>

            <div className="notification-description">
              <strong>{alert.employeeName}</strong>
              {" - "}
              {alert.message}
            </div>

            <div className="notification-time">
              {new Date(
                alert.createdAt
              ).toLocaleString()}
            </div>
          </div>
        ))
      )}

      <button
        className="view-all-button"
        onClick={() => navigate("/alerts")}
      >
        View All Alerts
      </button>
    </div>
  );
}

export default NotificationDropdown;
import "./ActivityItem.css";
import { Clock3 } from "lucide-react";

type ActivityItemProps = {
  title: string;
  subtitle: string;
  time: string;
  color?: "blue" | "green" | "orange" | "red";
};

function ActivityItem({
  title,
  subtitle,
  time,
  color = "blue",
}: ActivityItemProps) {
  return (
    <div className="activity-item">

      <div className={`activity-dot ${color}`} />

      <div className="activity-content">

        <h4>{title}</h4>

        <p>{subtitle}</p>

      </div>

      <div className="activity-time">

        <Clock3 size={14} />

        <span>{time}</span>

      </div>

    </div>
  );
}

export default ActivityItem;
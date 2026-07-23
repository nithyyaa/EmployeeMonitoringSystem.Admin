import "./MetricCard.css";
import type { ReactNode } from "react";

type MetricCardProps = {
  title: string;
  value: number | string;
  subtitle: string;
  icon: ReactNode;
};

function MetricCard({
  title,
  value,
  subtitle,
  icon,
}: MetricCardProps) {
  return (
    <div className="metric-card">

      <div className="metric-card-top">

        <span className="metric-card-title">
          {title}
        </span>

        <div className="metric-card-icon">
          {icon}
        </div>

      </div>

      <div className="metric-card-value">
        {value}
      </div>

      <div className="metric-card-footer">

        <span className="metric-card-dot" />

        <span>{subtitle}</span>

      </div>

    </div>
  );
}

export default MetricCard;
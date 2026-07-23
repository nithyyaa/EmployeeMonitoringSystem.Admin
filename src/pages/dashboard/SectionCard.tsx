import "./SectionCard.css";
import type { ReactNode } from "react";

type SectionCardProps = {
  title: string;
  children: ReactNode;
};

function SectionCard({
  title,
  children,
}: SectionCardProps) {
  return (
    <section className="section-card">

      <div className="section-card-header">

        <h2>{title}</h2>

      </div>

      <div className="section-card-body">

        {children}

      </div>

    </section>
  );
}

export default SectionCard;
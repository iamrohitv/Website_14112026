import type { ReactNode } from "react";
import { SparkleIcon } from "./Icons";

type BadgeProps = {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  icon?: boolean;
};

export function Badge({ children, tone = "dark", className = "", icon = true }: BadgeProps) {
  return (
    <span className={`badge badge-${tone} ${className}`}>
      {icon ? <SparkleIcon className="badgeIcon" /> : null}
      <span>{children}</span>
    </span>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "./Icons";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "text";
  className?: string;
  arrow?: boolean;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = false,
  external = false,
}: ButtonProps) {
  const classes = `btn btn-${variant} ${className}`.trim();

  if (external) {
    return (
      <a className={classes} href={href} target="_blank" rel="noreferrer">
        <span>{children}</span>
        {arrow ? <ArrowRightIcon className="btnArrow" /> : null}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      <span>{children}</span>
      {arrow ? <ArrowRightIcon className="btnArrow" /> : null}
    </Link>
  );
}

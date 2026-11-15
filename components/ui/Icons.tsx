import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true,
} as const;

export function SparkleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" {...base} {...props}>
      <path
        d="M8 1.5c.42 3.37 2.13 5.08 5.5 5.5-3.37.42-5.08 2.13-5.5 5.5C7.58 9.13 5.87 7.42 2.5 7 5.87 6.58 7.58 4.87 8 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
      <path
        d="m3.5 8.3 2.7 2.7 6.3-6.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WarningIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
      <path
        d="M8 2.2 14 13H2L8 2.2Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M8 6v3.1" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="8" cy="11.2" r=".7" fill="currentColor" />
    </svg>
  );
}

export function DotIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
      <circle cx="8" cy="8" r="1.35" fill="currentColor" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" {...base} {...props}>
      <path
        d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" {...base} {...props}>
      <path
        d="M2.8 8h10.4M9.2 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" {...base} {...props}>
      <path
        d="M3 6h14M3 10h14M3 14h14"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" {...base} {...props}>
      <path
        d="m5 5 10 10M15 5 5 15"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SpeakerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" {...base} {...props}>
      <path
        d="M4 8v4h2.6L10.5 15V5L6.6 8H4Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth=".8"
        strokeLinejoin="round"
      />
      <path
        d="M13 7.2a4 4 0 0 1 0 5.6M15.2 5a7.2 7.2 0 0 1 0 10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" {...base} {...props}>
      <path
        d="m4 6 4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="10" height="10" {...base} {...props}>
      <path d="M5.2 3.2 12 8l-6.8 4.8V3.2Z" fill="currentColor" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" {...base} {...props}>
      <path
        d="M5.9 7.7v7.1M5.9 4.9v.1M9.1 14.8V7.7m0 3.1c0-1.8.9-3.1 2.7-3.1 1.6 0 2.3 1 2.3 2.8v4.3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...props}>
      <path
        d="M4 4.5l12 11M16 4.5l-12 11"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SparkBarsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" {...base} {...props}>
      <path d="M2 12.5V9.8M6 12.5V6.4M10 12.5V8.2M14 12.5V3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MarketingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" {...base} {...props}>
      <path
        d="M3.5 8.2v3.4l3 .8c.3 1.6 1.1 2.6 2.4 2.6 1.2 0 1.6-1 1.6-2.4l5.3 1.6V4L7.4 7.4l-3.9.8Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M14.9 7v6" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
    </svg>
  );
}

export function SalesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" {...base} {...props}>
      <circle cx="8" cy="6.5" r="2.6" stroke="currentColor" strokeWidth="1.15" />
      <path
        d="M3.2 15c.4-2.5 2-3.8 4.8-3.8s4.4 1.3 4.8 3.8M15.5 5v6M13.2 7.3h4.1c.5 0 .9.4.9.9v.7"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SuccessIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" {...base} {...props}>
      <path
        d="M4 12.5v-3A6 6 0 0 1 16 9.5v3"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <rect x="2.8" y="11.2" width="3" height="4.8" rx="1.4" stroke="currentColor" strokeWidth="1.1" />
      <rect x="14.2" y="11.2" width="3" height="4.8" rx="1.4" stroke="currentColor" strokeWidth="1.1" />
      <path d="M15.7 16c-.6 1.2-1.7 1.8-3.4 1.8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function ClockAlertIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" {...base} {...props}>
      <circle cx="8" cy="8" r="5.4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 5.2V8l2 1.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function SpinnerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" {...base} {...props}>
      <circle cx="8" cy="8" r="5.3" stroke="currentColor" strokeOpacity=".25" strokeWidth="1.5" />
      <path d="M8 2.7a5.3 5.3 0 0 1 5.3 5.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function TrendIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 28 16" width="28" height="16" {...base} {...props}>
      <path d="m1 13 6-6 4 3 6-7 4 3 6-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlusMarkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="10" height="10" {...base} {...props}>
      <path d="M2.5 8h11M8 2.5v11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export const logoMarkPaths = [
  "clover",
  "hubspot",
  "salon",
  "attio",
  "palate",
  "canary",
  "hyperspell",
] as const;

export type LogoMarkName = (typeof logoMarkPaths)[number];

export function BrandMark({ mark, ...props }: IconProps & { mark: LogoMarkName }) {
  switch (mark) {
    case "clover":
      return (
        <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
          <path d="M8 5.1c.8-2.2 3.2-2.7 4.1-1.2.9 1.5-.4 3.1-2.7 3.4 2.4.3 3.6 1.9 2.7 3.4-.9 1.5-3.3 1-4.1-1.2-.8 2.2-3.2 2.7-4.1 1.2-.9-1.5.4-3.1 2.7-3.4-2.4-.3-3.6-1.9-2.7-3.4.9-1.5 3.3-1 4.1 1.2Z" fill="currentColor" />
        </svg>
      );
    case "hubspot":
      return (
        <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
          <circle cx="10.7" cy="9.5" r="2.7" stroke="currentColor" strokeWidth="1.15" />
          <path d="M10.7 6.8V3.4M10.7 3.4h2.1M3.2 12.4l5.2-2.1M3.2 12.4a1.5 1.5 0 1 1 0-.1ZM10.7 3.4l-.1-.1" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );
    case "salon":
      return (
        <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
          <circle cx="5" cy="5" r="2.1" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="11" cy="11" r="2.1" stroke="currentColor" strokeWidth="1.2" />
          <path d="M6.5 6.5 9.5 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "attio":
      return (
        <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
          <circle cx="8" cy="8" r="5.6" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8 2.4v11.2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "palate":
      return (
        <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
          <path d="M8 2.2C4.8 2.2 2.5 4.4 2.5 7.4c0 2.7 1.7 4.4 4.1 4.4h.6v2h1.6v-2h.5c2.6 0 4.2-1.7 4.2-4.4 0-3-2.2-5.2-5.5-5.2Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
        </svg>
      );
    case "canary":
      return (
        <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
          <path d="M13.6 3.2c-1.7 0-2.6.8-3.2 2.1-.5 1.1-1.5 1.9-2.9 2.1C4.7 7.8 3 8.9 3 11c0 1.1.6 1.9 1.8 1.9 2.8 0 6.9-2.5 8.8-9.7Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M5.4 11.6c.8-2.1 2.1-3.5 4-4.6" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" />
        </svg>
      );
    case "hyperspell":
      return (
        <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
          <path d="M8 2 14 13.5H2L8 2Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M8 6.4v4.1M6.2 10.5h3.6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
  }
}

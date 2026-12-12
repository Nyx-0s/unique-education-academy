import type { ReactNode } from "react";
import type { IconProps } from "./Icons";

/**
 * The small line icons the header and feature cards use.
 * 24px grid, 1.7 stroke, no fills — they sit inside pills and cards.
 */
type P = IconProps;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Svg({ size = 16, className, children }: P & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...base}
    >
      {children}
    </svg>
  );
}

export function IconHome(p: P) {
  return (
    <Svg {...p}>
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
    </Svg>
  );
}

export function IconCap(p: P) {
  return (
    <Svg {...p}>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5z" />
      <path d="M6 11v4.6c0 1.3 2.7 2.9 6 2.9s6-1.6 6-2.9V11" />
      <path d="M21.5 9v5" />
    </Svg>
  );
}

export function IconGlobe(p: P) {
  return (
    <Svg {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9Z" />
    </Svg>
  );
}

export function IconExam(p: P) {
  return (
    <Svg {...p}>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </Svg>
  );
}

export function IconChat(p: P) {
  return (
    <Svg {...p}>
      <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.5 9.5 0 0 1-3.3-.6L3 21l1.7-4.5A8.3 8.3 0 0 1 3.6 11.5a8.4 8.4 0 0 1 9-8.4 8.4 8.4 0 0 1 8.4 8.4Z" />
      <path d="M9 11h6M9 14h4" />
    </Svg>
  );
}

export function IconMail(p: P) {
  return (
    <Svg {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </Svg>
  );
}

export function IconClock(p: P) {
  return (
    <Svg {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.4 2" />
    </Svg>
  );
}

export function IconPin(p: P) {
  return (
    <Svg {...p}>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </Svg>
  );
}

export function IconShield(p: P) {
  return (
    <Svg {...p}>
      <path d="M12 3 5 6v5.5c0 4.3 3 7.7 7 9.5 4-1.8 7-5.2 7-9.5V6z" />
      <path d="m9 12 2 2 4-4" />
    </Svg>
  );
}

export function IconUsers(p: P) {
  return (
    <Svg {...p}>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0" />
      <path d="M16.5 5.2a3.4 3.4 0 0 1 0 6.4M18 14.2a6 6 0 0 1 3.2 4.6" />
    </Svg>
  );
}

export function IconPlane(p: P) {
  return (
    <Svg {...p}>
      <path d="M3 13.5 21 4l-4.5 17-4-6.5z" />
      <path d="m8.5 14.5 4 3.5" />
    </Svg>
  );
}

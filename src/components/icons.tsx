import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export const ToothIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 5.5c1.7-1.7 5.5-2.6 6.7.6 1 2.7-.4 5-1 7.6-.5 2-.4 4.8-1.8 6-1.6 1.3-2.2-2.6-2.6-4.2-.3-1-.7-1.6-1.3-1.6s-1 .6-1.3 1.6c-.4 1.6-1 5.5-2.6 4.2-1.4-1.2-1.3-4-1.8-6-.6-2.6-2-4.9-1-7.6 1.2-3.2 5-2.3 6.7-.6Z" />
  </svg>
);

export const PhoneIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 4h3l1.6 4-2 1.4a12 12 0 0 0 5 5l1.4-2 4 1.6V19a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4 6.2 2 2 0 0 1 5 4Z" />
  </svg>
);

export const PinIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const ClockIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 1.8" />
  </svg>
);

export const CalendarIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
  </svg>
);

export const CheckIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

export const MenuIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ChevronLeft = (p: P) => (
  <svg {...base} {...p}>
    <path d="m15 5-7 7 7 7" />
  </svg>
);

export const ChevronRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);

export const UserIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);

export const PercentIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 18 18 6" />
    <circle cx="7.5" cy="7.5" r="2.2" />
    <circle cx="16.5" cy="16.5" r="2.2" />
  </svg>
);

export const GiftIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 11h16v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8Z" />
    <path d="M3 8h18v3H3zM12 8v12.5M12 8S10.5 4 8.3 4.5C6.5 5 7 8 9 8h3Zm0 0s1.5-4 3.7-3.5C17.5 5 17 8 15 8h-3Z" />
  </svg>
);

export const ScanIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
    <path d="M7 12h10" />
  </svg>
);

export const CubeIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
    <path d="m4 7 8 4 8-4M12 11v10" />
  </svg>
);

export const RobotIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="5" y="8" width="14" height="11" rx="2.5" />
    <path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5" />
    <circle cx="12" cy="4" r="1.2" />
  </svg>
);

export const FactoryIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 20V10l5 3V10l5 3V6l6 14H4Z" />
    <path d="M8.5 16.5h.01M13 16.5h.01" />
  </svg>
);

export const ShieldIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3 5 6v5c0 4.4 3 7.7 7 9 4-1.3 7-4.6 7-9V6l-7-3Z" />
    <path d="m9 11.5 2 2 4-4.2" />
  </svg>
);

export const PlayIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </svg>
);

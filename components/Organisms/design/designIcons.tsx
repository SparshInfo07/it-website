import React from "react";

/** Stroke-icon paths (24×24 viewBox) keyed by offering id from data/coreServices.ts. */
export const OFFERING_ICONS: Record<string, string> = {
  // UI/UX
  "ux-research": "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5",
  "user-flows": "M5 5h5v5H5zM14 14h5v5h-5zM7.5 10v4a2 2 0 0 0 2 2H14",
  "wireframes-prototypes": "M3 4h18v12H3zM8 20h8M12 16v4",
  "visual-ui-design": "M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z",
  "design-systems": "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  "usability-testing": "M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11",
  // App
  "ios-android": "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2",
  "cross-platform": "M3 5h10v14H3zM11 8h10v11H11",
  "web-apps": "M3 5h18v14H3zM3 9h18M6 7h1",
  dashboards: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  "backend-apis":
    "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  mvp: "M5 15c-1 1-1.5 4-1.5 4s3-.5 4-1.5M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12zM14 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
};

export const ARROW_PATH = "M5 12h14M13 6l6 6-6 6";
export const CHECK_PATH = "M5 12l5 5 9-10";

export function StrokeIcon({
  d,
  size = 24,
  strokeWidth = 1.8,
  className,
}: {
  d: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

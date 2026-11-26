import type { ReactNode } from 'react'

// Arayüz ikonları: hepsi aynı çizgi kalınlığında, rengi yazıdan alan SVG.
const PATHS = {
  briefcase: <><rect x="3" y="8" width="18" height="12" rx="2" /><path d="M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M3 13h18" /></>,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  code: <path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  layers: <path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5" />,
  wrench: <path d="M15 4a5 5 0 0 0-5 6.500L4 16.500 7.500 20l6-6A5 5 0 0 0 20 9l-3 3-4-4 3-3z" />,
  bulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 11c.6.5 1 1.200 1 2h5c0-.8.4-1.500 1-2A6 6 0 0 0 12 3z" />,
  cap: <path d="m2 9 10-5 10 5-10 5zM6 11.500V16c3 3 9 3 12 0v-4.500M22 9v5" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18z" /></>,
} satisfies Record<string, ReactNode>

export type AppIconName = keyof typeof PATHS

export function AppIcon(props: { name: AppIconName; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={props.size ?? 20}
      height={props.size ?? 20}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[props.name]}
    </svg>
  )
}

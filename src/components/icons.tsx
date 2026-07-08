import type { SVGProps } from 'react'

export function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

export function Play(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
      <polygon points="6 4 20 12 6 20 6 4" />
    </svg>
  )
}

export function ClockIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function GlobeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <path d="M12 3c2.8 2.7 4.2 6 4.2 9s-1.4 6.3-4.2 9" />
      <path d="M12 3c-2.8 2.7-4.2 6-4.2 9s1.4 6.3 4.2 9" />
    </svg>
  )
}

export function ImageIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
      <path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2ZM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5Z" />
    </svg>
  )
}

export function MovieIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
      <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4h-4Z" />
    </svg>
  )
}

export function LightbulbIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
      <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z" />
    </svg>
  )
}

export function NestIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" width={48} height={48} fill="none" {...props}>
      {/* Nest bowl */}
      <ellipse cx="24" cy="26" rx="14" ry="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Twigs */}
      <path d="M10 26c2-3 6-5 10-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M38 26c-2-3-6-5-10-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M14 28c3-2 7-3 10-3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M34 28c-3-2-7-3-10-3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      {/* Eggs */}
      <ellipse cx="20" cy="26" rx="2.5" ry="3" fill="currentColor" opacity="0.6" />
      <ellipse cx="28" cy="26" rx="2.5" ry="3" fill="currentColor" opacity="0.6" />
    </svg>
  )
}

export function FeatherIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" width={48} height={48} fill="none" {...props}>
      {/* Feather quill */}
      <path
        d="M24 44C24 44 10 30 10 16c0-6 4-10 8-12l6 6-4 4c-2 2-2 6 0 8s6 2 8 0l4-4 6 6c-2 4-6 8-10 10l-4-6-4 6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Barbs */}
      <path d="M14 18c3 2 6 2 10 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M12 22c4 2 8 2 12 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M16 14c3 2 5 3 8 2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

export function SeagullIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" width={48} height={48} fill="none" {...props}>
      {/* Left wing */}
      <path
        d="M24 26c-4-6-10-10-16-12 3 4 5 8 6 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right wing */}
      <path
        d="M24 26c4-6 10-10 16-12-3 4-5 8-6 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Body */}
      <ellipse cx="24" cy="26" rx="3" ry="6" stroke="currentColor" strokeWidth="1.2" />
      {/* Tail */}
      <path d="M22 31c-2 2-5 4-8 5 3-1 5-2 7-4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      {/* Head */}
      <circle cx="24" cy="19" r="2.5" stroke="currentColor" strokeWidth="1.2" />
      {/* Beak */}
      <path d="M26.5 19l3-.5-2.5 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

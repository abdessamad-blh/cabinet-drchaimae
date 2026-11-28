import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: '0 0 24 24', 'aria-hidden': true } as const;
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const IconWhatsApp = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} strokeWidth={1.8} d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L3 21l4.4-1.1A9.2 9.2 0 1 0 12 2.8z" />
    <path
      fill="currentColor"
      d="M9.1 7.6c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.8 1 1.5 1.7 2.1.6.5 1.2.8 1.6 1 .2.1.4 0 .5-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .3 0 1.1-.6 1.6-.5.5-1.4.8-2.2.6-1-.2-2.6-.8-4.1-2.2-1.6-1.5-2.4-3-2.7-4-.2-.9.2-1.9.8-2.5.2-.3.5-.4.7-.4z"
    />
  </svg>
);

export const IconPhone = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const IconPin = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle {...stroke} cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const IconClock = (p: P) => (
  <svg {...base} {...p}>
    <circle {...stroke} cx="12" cy="12" r="9" />
    <path {...stroke} d="M12 7v5l3 2" />
  </svg>
);

export const IconInstagram = (p: P) => (
  <svg {...base} {...p}>
    <rect {...stroke} x="3" y="3" width="18" height="18" rx="5" />
    <circle {...stroke} cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
  </svg>
);

export const IconStar = (p: P) => (
  <svg {...base} {...p}>
    <path fill="currentColor" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
  </svg>
);

export const IconArrow = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconCheck = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const IconAlert = (p: P) => (
  <svg {...base} {...p}>
    <circle {...stroke} cx="12" cy="12" r="9" />
    <path {...stroke} d="M12 7.5v5.5M12 16.5h.01" />
  </svg>
);

export const IconChevron = (p: P) => (
  <svg viewBox="0 0 12 12" aria-hidden {...p}>
    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth={1.5} />
  </svg>
);

export const IconMenu = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconClose = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const IconAccess = (p: P) => (
  <svg {...base} {...p}>
    <circle {...stroke} cx="12" cy="4.5" r="1.8" />
    <path {...stroke} d="M7 8.5h10M12 8.5v5l-3 6M12 13.5l3 6" />
  </svg>
);

/* Category icons */
const categoryPaths = {
  laser: 'M13 2L4 14h7l-1 8 9-12h-7z',
  lifting: 'M12 20V6M6 11l6-6 6 6M5 20h14',
  syringe: 'M18 2l4 4M17 7l3-3M19 9L9 19l-4 1 1-4L16 6zM14 8l2 2M11 11l2 2',
  drop: 'M12 2.7S6 9.3 6 14a6 6 0 0 0 12 0c0-4.7-6-11.3-6-11.3z',
  leaf: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.1-6',
} as const;

export function CategoryIcon({ name, ...p }: P & { name: keyof typeof categoryPaths }) {
  return (
    <svg {...base} {...p}>
      <path {...stroke} d={categoryPaths[name]} />
    </svg>
  );
}

/**
 * Redrawn brand marks.
 * - LogoDR: primary logo ("DR Chaimae — Médecine esthétique"), inherits currentColor.
 * - MonogramAC: gold "AC" monogram from the cabinet's signage, used as a secondary accent.
 * Pass a unique `uid` when rendering MonogramAC more than once on a page (SVG ids must be unique).
 */

export function LogoDR({ className, title = 'Dr Chaimae — Médecine esthétique' }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 220 104" className={className} role="img" aria-label={title}>
      <text
        x="110"
        y="52"
        textAnchor="middle"
        fontSize="62"
        fontWeight="500"
        letterSpacing="2"
        fill="currentColor"
        style={{ fontFamily: 'var(--font-cormorant), serif' }}
      >
        DR
      </text>
      <text x="116" y="80" textAnchor="middle" fontSize="40" fill="currentColor" style={{ fontFamily: 'var(--font-pinyon), cursive' }}>
        Chaimae
      </text>
      <text
        x="110"
        y="97"
        textAnchor="middle"
        fontSize="8.6"
        fontWeight="500"
        letterSpacing="3.2"
        fill="currentColor"
        style={{ fontFamily: 'var(--font-jost), sans-serif' }}
      >
        MÉDECINE ESTHÉTIQUE
      </text>
    </svg>
  );
}

export function MonogramAC({ className, uid = 'ac' }: { className?: string; uid?: string }) {
  const grad = `${uid}-gold`;
  const arc = `${uid}-arc`;
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Monogramme AC — Dr Al-Idrissi Chaimae">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8F6D33" />
          <stop offset=".45" stopColor="#E2C88E" />
          <stop offset=".75" stopColor="#A9823F" />
          <stop offset="1" stopColor="#D8BD84" />
        </linearGradient>
        <path id={arc} d="M28 104 A72 72 0 0 1 172 104" fill="none" />
      </defs>
      <text fontSize="15" fontWeight="600" letterSpacing="1.5" fill={`url(#${grad})`} style={{ fontFamily: 'var(--font-jost), sans-serif' }}>
        <textPath href={`#${arc}`} startOffset="50%" textAnchor="middle">
          Dr. Al-Idrissi Chaimae
        </textPath>
      </text>
      <text x="84" y="150" textAnchor="middle" fontSize="118" fill={`url(#${grad})`} style={{ fontFamily: 'var(--font-cormorant), serif' }}>
        A
      </text>
      <text x="122" y="146" textAnchor="middle" fontSize="122" fill={`url(#${grad})`} style={{ fontFamily: 'var(--font-pinyon), cursive' }}>
        C
      </text>
      <path d="M30 116 A70 70 0 0 0 170 116" fill="none" stroke={`url(#${grad})`} strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

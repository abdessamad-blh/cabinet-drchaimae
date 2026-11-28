/** Decorative DOT grid echoing the fractional-laser "DOT" motif. */
export function DotPattern({ className }: { className?: string }) {
  const rows = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <g fill="#fff">
        {rows.flatMap((r) =>
          rows.map((c) => {
            const dist = Math.abs(r - c);
            const center = r === 2 && c === 2;
            return (
              <circle
                key={`${r}-${c}`}
                cx={40 + c * 30}
                cy={40 + r * 30}
                r={center ? 9 : 6}
                opacity={center ? 1 : Math.max(0.15, 0.9 - dist * 0.2)}
              />
            );
          }),
        )}
      </g>
    </svg>
  );
}

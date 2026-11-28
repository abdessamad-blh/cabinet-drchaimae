'use client';

import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

function isOpenNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Casablanca',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday')) + 1;
  const mins = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
  const toMin = (hhmm: string) => {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  };
  return site.hours.some(
    (h) => (h.days as readonly number[]).includes(day) && h.open && h.close && mins >= toMin(h.open) && mins < toMin(h.close),
  );
}

/** Live "Ouvert maintenant / Fermé actuellement" badge. Renders nothing until hydrated (static export). */
export default function OpenStatus({ className = '', short = false }: { className?: string; short?: boolean }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOpen(isOpenNow());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (open === null) return <span className={className} aria-hidden />;
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className={`h-2 w-2 rounded-full ${open ? 'bg-wa' : 'bg-rose'}`} />
      {open ? (short ? 'Ouvert' : 'Ouvert maintenant') : short ? 'Fermé' : 'Fermé actuellement'}
    </span>
  );
}

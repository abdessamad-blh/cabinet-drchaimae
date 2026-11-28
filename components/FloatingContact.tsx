import { site, waLink } from '@/lib/site';
import { IconPhone, IconWhatsApp } from './icons';

/** Floating WhatsApp button (desktop) + sticky Call/WhatsApp bar (mobile). */
export default function FloatingContact() {
  return (
    <>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener"
        aria-label="Contacter le cabinet sur WhatsApp"
        className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-xl shadow-wa/30 transition hover:scale-105 lg:grid"
      >
        <IconWhatsApp className="relative h-7 w-7" />
        <span className="absolute inset-0 animate-ping rounded-full bg-wa opacity-20 motion-reduce:hidden" />
      </a>

      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-blush bg-white/95 p-3 backdrop-blur lg:hidden">
        <a
          href={`tel:${site.phones.landline.tel}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-mauve/40 py-3 font-medium text-mauve"
        >
          <IconPhone className="h-5 w-5" /> Appeler
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-wa py-3 font-medium text-white"
        >
          <IconWhatsApp className="h-5 w-5" /> WhatsApp
        </a>
      </div>
    </>
  );
}

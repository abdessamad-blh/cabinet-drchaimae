import Link from 'next/link';
import type { ReactNode } from 'react';
import { CategoryIcon, IconArrow, IconClock, IconInstagram, IconPhone, IconPin, IconWhatsApp } from './icons';
import OpenStatus from './OpenStatus';
import { getCategorie, type Soin } from '@/lib/soins';
import { site, waLink } from '@/lib/site';

/* ───────── Section heading ───────── */
export function SectionHeading({
  eyebrow,
  children,
  intro,
  light = false,
  className = '',
}: {
  eyebrow: string;
  children: ReactNode;
  intro?: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`reveal max-w-2xl ${className}`}>
      <p className={`eyebrow ${light ? 'text-goldlight' : 'text-gold'}`}>{eyebrow}</p>
      <h2 className="h-section mt-4">{children}</h2>
      {intro && <p className={`mt-5 leading-relaxed ${light ? 'text-white/70' : 'text-ink/65'}`}>{intro}</p>}
    </div>
  );
}

/* ───────── Inner-page hero ───────── */
export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumb?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-petal to-cream">
      <div className="dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_85%_30%,black,transparent_60%)]" />
      <div className="container-site relative pb-16 pt-10 lg:pb-20 lg:pt-14">
        {breadcrumb && (
          <nav aria-label="Fil d’Ariane" className="mb-8 text-sm text-ink/50">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-mauve">Accueil</Link></li>
              {breadcrumb.map((b) => (
                <li key={b.href} className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  <Link href={b.href} className="hover:text-mauve">{b.label}</Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="reveal max-w-3xl">
          <p className="eyebrow text-gold">{eyebrow}</p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05] sm:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

/* ───────── Contact buttons ───────── */
export function ContactButtons({ message, className = '' }: { message?: string; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={waLink(message)} target="_blank" rel="noopener" className="btn-wa">
        <IconWhatsApp className="h-5 w-5" /> Réserver sur WhatsApp
      </a>
      <a href={`tel:${site.phones.mobile.tel}`} className="btn-outline">
        <IconPhone className="h-5 w-5" /> {site.phones.mobile.display}
      </a>
    </div>
  );
}

/* ───────── Category card ───────── */
export function CategoryCard({ slug, soins, featured = false }: { slug: Soin['categorie']; soins: Soin[]; featured?: boolean }) {
  const c = getCategorie(slug);
  if (featured) {
    return (
      <div className="reveal group relative flex flex-col overflow-hidden rounded-3xl bg-linear-to-br from-plum to-mauve p-8 text-white lg:row-span-2">
        <div className="dots-light absolute inset-0 opacity-70" />
        <div className="relative">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15">
            <CategoryIcon name={c.icon} className="h-6 w-6" />
          </span>
          <h3 className="mt-6 font-serif text-3xl">{c.nom}</h3>
          <p className="mt-3 leading-relaxed text-white/80">{c.intro}</p>
        </div>
        <ul className="relative mt-8 space-y-3 text-white/90">
          {soins.map((s) => (
            <li key={s.slug}>
              <Link href={`/soins/${s.slug}/`} className="group/l flex items-center justify-between border-t border-white/20 pt-3 hover:text-goldlight">
                {s.nom}
                {s.sousTitre && <span className="ml-2 mr-auto hidden text-xs text-white/50 sm:inline">{s.sousTitre.split('·')[0]}</span>}
                <IconArrow className="h-4 w-4 opacity-60 transition group-hover/l:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div className="reveal rounded-3xl border border-blush bg-petal p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-plum/10">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-mauve">
        <CategoryIcon name={c.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-6 font-serif text-2xl">{c.slug === 'peau' ? c.court : c.nom}</h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/65">{c.intro}</p>
      <p className="mt-5 flex flex-wrap gap-x-2 gap-y-1 text-sm text-mauve">
        {soins.map((s, i) => (
          <span key={s.slug}>
            <Link href={`/soins/${s.slug}/`} className="underline-offset-4 hover:underline">{s.nom}</Link>
            {i < soins.length - 1 && <span className="ml-2 text-rose">·</span>}
          </span>
        ))}
      </p>
    </div>
  );
}

/* ───────── Treatment card ───────── */
export function SoinCard({ soin }: { soin: Soin }) {
  const c = getCategorie(soin.categorie);
  return (
    <Link
      href={`/soins/${soin.slug}/`}
      className="group flex flex-col rounded-3xl border border-blush bg-white p-7 transition hover:-translate-y-1 hover:border-rose/50 hover:shadow-xl hover:shadow-plum/10"
    >
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-petal text-mauve">
          <CategoryIcon name={c.icon} className="h-5 w-5" />
        </span>
        <IconArrow className="h-5 w-5 text-rose transition group-hover:translate-x-1 group-hover:text-mauve" />
      </div>
      <h3 className="mt-5 font-serif text-2xl">{soin.nom}</h3>
      {soin.sousTitre && <p className="text-sm text-gold">{soin.sousTitre}</p>}
      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{soin.resume}</p>
    </Link>
  );
}

/* ───────── FAQ ───────── */
export function Faq({ items }: { items: { q: string; r: string }[] }) {
  return (
    <div className="reveal divide-y divide-rose/25 border-y border-rose/25">
      {items.map((it, i) => (
        <details key={it.q} className="group py-5" open={i === 0}>
          <summary className="flex cursor-pointer items-center justify-between gap-6 font-serif text-xl sm:text-2xl">
            {it.q}
            <span className="faq-plus font-sans text-3xl font-light text-mauve transition">+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-ink/65">{it.r}</p>
        </details>
      ))}
    </div>
  );
}

/* ───────── CTA band ───────── */
export function CtaBand({
  title = 'Prête à prendre soin de vous ?',
  text = 'Réservez votre consultation en quelques secondes.',
  message,
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-plum to-mauve text-white">
      <div className="dots-light absolute inset-0 opacity-60" />
      <div className="container-site relative flex flex-col items-center justify-between gap-8 py-16 text-center md:flex-row md:text-left">
        <div>
          <h2 className="font-serif text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-3 text-white/80">{text}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={waLink(message)} target="_blank" rel="noopener" className="bg-white text-plum hover:bg-blush inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-medium transition">
            <IconWhatsApp className="h-5 w-5 text-wa" /> WhatsApp
          </a>
          <a href={`tel:${site.phones.landline.tel}`} className="inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-3.5 font-medium transition hover:bg-white/10">
            <IconPhone className="h-5 w-5" /> Appeler
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── Contact block (info + map) ───────── */
export function ContactBlock({ heading = true }: { heading?: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
      <div className="reveal">
        {heading && (
          <>
            <p className="eyebrow text-gold">Contact</p>
            <h2 className="h-section mt-4">
              Nous <em className="text-mauve">trouver</em>
            </h2>
          </>
        )}
        <div className={`space-y-7 ${heading ? 'mt-10' : ''}`}>
          <InfoRow icon={<IconPin className="h-5 w-5" />} title="Adresse">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.country}
          </InfoRow>
          <InfoRow icon={<IconPhone className="h-5 w-5" />} title="Téléphone">
            <a className="hover:text-mauve" href={`tel:${site.phones.landline.tel}`}>{site.phones.landline.display}</a>
            <br />
            <a className="hover:text-mauve" href={`tel:${site.phones.mobile.tel}`}>{site.phones.mobile.display}</a>{' '}
            <a href={waLink()} target="_blank" rel="noopener" className="text-xs text-wa hover:underline">· WhatsApp</a>
          </InfoRow>
          <InfoRow
            icon={<IconClock className="h-5 w-5" />}
            title={
              <span className="flex items-center gap-3">
                Horaires <OpenStatus className="rounded-full bg-petal px-2.5 py-0.5 text-xs font-normal" />
              </span>
            }
          >
            <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-8 gap-y-1 text-[0.95rem]">
              {site.hours.map((h) => (
                <div key={h.label} className="contents">
                  <dt>{h.label}</dt>
                  <dd>{h.open ? `${h.open.replace(':', 'h')} – ${h.close!.replace(':', 'h')}` : 'Fermé'}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-sm text-ink/50">Sur rendez-vous</p>
          </InfoRow>
          <InfoRow icon={<IconInstagram className="h-5 w-5" />} title="Instagram">
            <a href={site.instagram.url} target="_blank" rel="noopener" className="hover:text-mauve">{site.instagram.handle}</a>
          </InfoRow>
        </div>
      </div>
      <MapEmbed />
    </div>
  );
}

function InfoRow({ icon, title, children }: { icon: ReactNode; title: ReactNode; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-mauve">{icon}</span>
      <div className="flex-1">
        <p className="font-medium">{title}</p>
        <div className="text-ink/65">{children}</div>
      </div>
    </div>
  );
}

export function MapEmbed() {
  return (
    <div className="reveal relative min-h-[420px] overflow-hidden rounded-3xl border border-blush shadow-xl shadow-plum/5">
      <iframe
        title={`Plan d’accès au cabinet du ${site.doctor}`}
        src={site.mapsEmbedUrl}
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <a
        href={site.mapsUrl}
        target="_blank"
        rel="noopener"
        className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-plum shadow-lg hover:bg-petal"
      >
        <IconPin className="h-4 w-4" /> Itinéraire
      </a>
    </div>
  );
}

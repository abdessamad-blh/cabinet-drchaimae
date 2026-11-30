'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LogoDR } from './Logo';
import { IconChevron, IconClose, IconMenu, IconPhone, IconWhatsApp } from './icons';
import { categories, soinsByCategorie } from '@/lib/soins';
import { nav, site, waLink } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-blush bg-cream/85 backdrop-blur">
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Link href="/" className="shrink-0 text-mauve" aria-label="Accueil">
          <LogoDR className="h-14 w-auto" />
        </Link>

        <nav className="hidden items-center gap-9 text-[0.95rem] text-ink/80 lg:flex" aria-label="Navigation principale">
          {/* Mega menu "Nos soins" */}
          <div className="group relative">
            <Link
              href="/soins/"
              className={`inline-flex items-center gap-1 py-7 hover:text-mauve ${isActive('/soins/') ? 'text-mauve' : ''}`}
            >
              Nos soins <IconChevron className="h-3 w-3 transition group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute left-1/2 top-full grid w-[820px] -translate-x-1/2 grid-cols-5 gap-6 rounded-2xl border border-blush bg-white p-7 text-sm opacity-0 shadow-xl shadow-plum/10 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {categories.map((c) => (
                <div key={c.slug}>
                  <p className="eyebrow mb-3 text-gold">{c.court}</p>
                  <ul className="space-y-2">
                    {soinsByCategorie(c.slug).map((s) => (
                      <li key={s.slug}>
                        <Link className="hover:text-mauve" href={`/soins/${s.slug}/`}>
                          {s.nom}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          {nav.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className={`hover:text-mauve ${isActive(n.href) ? 'text-mauve' : ''}`}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phones.landline.tel}`}
            className="hidden items-center gap-2 text-sm text-ink/70 hover:text-mauve xl:inline-flex"
          >
            <IconPhone className="h-4 w-4" /> {site.phones.landline.display}
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-2 rounded-full bg-mauve px-5 py-2.5 text-sm font-medium text-white transition hover:bg-plum sm:inline-flex"
          >
            <IconWhatsApp className="h-4 w-4" /> Prendre RDV
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-blush text-plum lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu — rendered outside <header>: its backdrop-filter would otherwise
          become the containing block for this fixed element and collapse it to 0 height. */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-cream lg:hidden">
          <nav className="container-site py-8" aria-label="Navigation mobile">
            <Link href="/" className="block border-b border-blush py-4 font-serif text-2xl">
              Accueil
            </Link>
            <details className="border-b border-blush py-4" open>
              <summary className="flex cursor-pointer items-center justify-between font-serif text-2xl">
                Nos soins <IconChevron className="h-4 w-4" />
              </summary>
              <div className="mt-4 space-y-5">
                {categories.map((c) => (
                  <div key={c.slug}>
                    <p className="eyebrow mb-2 text-gold">{c.court}</p>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-ink/80">
                      {soinsByCategorie(c.slug).map((s) => (
                        <li key={s.slug}>
                          <Link href={`/soins/${s.slug}/`}>{s.nom}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
            {nav.slice(1).map((n) => (
              <Link key={n.href} href={n.href} className="block border-b border-blush py-4 font-serif text-2xl">
                {n.label}
              </Link>
            ))}
            <div className="mt-8 grid gap-3 pb-24">
              <a href={waLink()} target="_blank" rel="noopener" className="btn-wa">
                <IconWhatsApp className="h-5 w-5" /> Réserver sur WhatsApp
              </a>
              <a href={`tel:${site.phones.landline.tel}`} className="btn-outline">
                <IconPhone className="h-5 w-5" /> {site.phones.landline.display}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

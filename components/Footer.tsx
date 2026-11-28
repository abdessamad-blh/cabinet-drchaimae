import Link from 'next/link';
import { LogoDR, MonogramAC } from './Logo';
import { IconInstagram, IconPhone, IconPin } from './icons';
import { categories } from '@/lib/soins';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-ink pb-24 text-white/70 lg:pb-0">
      <div className="container-site grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <div className="flex items-center gap-5">
            <MonogramAC uid="ac-footer" className="h-24 w-24 shrink-0" />
            <LogoDR className="h-14 w-auto text-white" />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Cabinet de médecine esthétique, lasers médicaux et nutrition à {site.address.city}.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-4 text-goldlight">Soins</p>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/soins/#${c.slug}`} className="hover:text-white">
                  {c.slug === 'peau' ? c.court : c.nom}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-goldlight">Cabinet</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/soins/" className="hover:text-white">Tous nos soins</Link></li>
            <li><Link href="/technologies/" className="hover:text-white">Technologies</Link></li>
            <li><Link href="/le-cabinet/" className="hover:text-white">Le cabinet</Link></li>
            <li><Link href="/contact/" className="hover:text-white">Contact</Link></li>
            <li><Link href="/mentions-legales/" className="hover:text-white">Mentions légales</Link></li>
          </ul>
        </div>

        <div className="space-y-4 text-sm">
          <p className="eyebrow text-goldlight">Contact</p>
          <p className="flex gap-2"><IconPin className="mt-0.5 h-4 w-4 shrink-0" />{site.address.street}, {site.address.city}</p>
          <p className="flex gap-2">
            <IconPhone className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <a href={`tel:${site.phones.landline.tel}`} className="hover:text-white">{site.phones.landline.display}</a>
              <br />
              <a href={`tel:${site.phones.mobile.tel}`} className="hover:text-white">{site.phones.mobile.display}</a>
            </span>
          </p>
          <p>Lun – Ven : 10h – 19h<br />Sam – Dim : fermé</p>
          <a href={site.instagram.url} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-white">
            <IconInstagram className="h-5 w-5" /> {site.instagram.handle}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-wrap justify-between gap-3 py-6 text-xs text-white/45">
          <p>© {new Date().getFullYear()} {site.name}. Tous droits réservés.</p>
          <p>Les résultats peuvent varier d’une personne à l’autre. Chaque soin est précédé d’une consultation médicale.</p>
        </div>
      </div>
    </footer>
  );
}

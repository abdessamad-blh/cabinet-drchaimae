import type { Metadata } from 'next';
import { IconAccess, IconWhatsApp } from '@/components/icons';
import { ContactBlock, PageHero } from '@/components/sections';
import { site, waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact & rendez-vous',
  description: `Prenez rendez-vous au cabinet du ${site.doctor} à ${site.address.city} : WhatsApp ${site.phones.mobile.display}, téléphone ${site.phones.landline.display}. Ouvert du lundi au vendredi, 10h – 19h.`,
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Prendre <em className="text-mauve">rendez-vous</em>
          </>
        }
        intro="Le moyen le plus rapide : un message WhatsApp. Nous vous répondons pendant les horaires d’ouverture."
        breadcrumb={[{ href: '/contact/', label: 'Contact' }]}
      >
        <a href={waLink()} target="_blank" rel="noopener" className="btn-wa mt-9">
          <IconWhatsApp className="h-5 w-5" /> Écrire sur WhatsApp
        </a>
      </PageHero>

      <section className="py-20 lg:py-24">
        <div className="container-site">
          <ContactBlock heading={false} />

          <div className="reveal mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-3xl bg-petal px-7 py-5 text-sm text-ink/70">
            <span className="flex items-center gap-2 font-medium text-ink">
              <IconAccess className="h-5 w-5 text-mauve" /> Accessibilité
            </span>
            {site.accessibility.map((a) => (
              <span key={a}>{a}</span>
            ))}
            <span className="text-ink/50">Code plus : {site.address.plusCode}</span>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import Image from 'next/image';
import { MonogramAC } from '@/components/Logo';
import { IconAccess, IconStar } from '@/components/icons';
import { ContactButtons, CtaBand, PageHero } from '@/components/sections';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Le cabinet & le Dr Chaimae Al-Idrissi',
  description: `Découvrez le ${site.doctor} et son cabinet de médecine esthétique, lasers médicaux et nutrition à ${site.address.city}.`,
  alternates: { canonical: '/le-cabinet/' },
};

const valeurs = [
  {
    titre: 'Une approche naturelle',
    texte: 'Corriger sans transformer : chaque soin vise un résultat harmonieux, qui respecte vos traits et vos expressions.',
  },
  {
    titre: 'La sécurité médicale',
    texte: 'Des soins réalisés par le médecin, avec des dispositifs médicaux reconnus et des produits traçables.',
  },
  {
    titre: 'Un suivi personnalisé',
    texte: 'Diagnostic, plan de traitement sur mesure, conseils avant et après la séance, et suivi des résultats.',
  },
  {
    titre: 'Une vision globale',
    texte: 'Médecine esthétique, lasers et nutrition réunis pour prendre soin de vous dans votre ensemble.',
  },
];

const photos = [
  { src: '/images/accueil.jpg', alt: 'Espace d’accueil et salle d’attente', label: 'L’accueil' },
  { src: '/images/bureau.jpg', alt: 'Bureau de consultation', label: 'Le bureau de consultation' },
  { src: '/images/salle-soins-1.jpg', alt: 'Salle de soins', label: 'La salle de soins' },
  { src: '/images/salle-laser.jpg', alt: 'Salle laser', label: 'La salle laser' },
  { src: '/images/facade.jpg', alt: 'Façade du cabinet', label: 'La façade' },
];

export default function CabinetPage() {
  return (
    <>
      <PageHero
        eyebrow="Le cabinet"
        title={
          <>
            Un lieu pensé pour votre <em className="text-mauve">confort</em>.
          </>
        }
        intro={`Au cœur de ${site.address.city}, un cabinet lumineux et apaisant, entièrement dédié à la médecine esthétique, aux lasers médicaux et à la nutrition.`}
        breadcrumb={[{ href: '/le-cabinet/', label: 'Le cabinet' }]}
      />

      {/* Doctor */}
      <section className="py-20 lg:py-24">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-full border border-goldlight/60" />
            <div className="relative aspect-square overflow-hidden rounded-full shadow-2xl shadow-plum/20 ring-8 ring-white">
              <Image src="/images/portrait.jpg" alt={site.doctor} fill sizes="(min-width: 1024px) 448px, 90vw" className="scale-[1.06] object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-2 grid h-32 w-32 place-items-center rounded-full bg-white p-4 shadow-xl shadow-plum/10">
              <MonogramAC uid="ac-cabinet" className="h-full w-full" />
            </div>
          </div>

          <div className="reveal relative">
            <MonogramAC uid="ac-cabinet-wm" className="pointer-events-none absolute -right-4 -top-10 h-64 w-64 opacity-[0.06]" />
            <p className="eyebrow text-gold">Votre médecin</p>
            <h2 className="h-section mt-4">
              Dr Chaimae <span className="gold-text">Al-Idrissi</span>
            </h2>
            <p className="mt-2 text-ink/55">Médecin esthétique · Lasers médicaux · Nutrition</p>
            <div className="prose-site mt-6 text-lg leading-relaxed text-ink/70">
              <p>
                Le {site.doctor} accueille ses patientes et patients dans un cabinet pensé pour le confort et la sécurité. Sa conviction : un beau
                résultat est un résultat <em className="font-serif text-xl text-mauve">naturel</em>.
              </p>
              <p>
                Chaque prise en charge commence par une écoute attentive et une analyse personnalisée de la peau, du visage et des attentes, pour
                proposer le soin le plus juste, au bon moment.
              </p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm">
              {['Médecine esthétique', 'Lasers médicaux : Alexandrite, Nd:YAG, CO2', 'Nutrition'].map((t) => (
                <li key={t} className="rounded-full bg-petal px-4 py-2 text-plum">{t}</li>
              ))}
            </ul>
            <ContactButtons className="mt-9" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-petal py-20 lg:py-24">
        <div className="container-site">
          <div className="reveal max-w-2xl">
            <p className="eyebrow text-gold">Notre philosophie</p>
            <h2 className="h-section mt-4">
              Ce qui guide <em className="text-mauve">chaque soin</em>
            </h2>
          </div>
          <div className="reveal mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valeurs.map((v, i) => (
              <div key={v.titre} className="rounded-3xl bg-white p-7">
                <span className="font-serif text-4xl text-goldlight">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-serif text-2xl text-plum">{v.titre}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{v.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 lg:py-24">
        <div className="container-site">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">En images</p>
              <h2 className="h-section mt-4">Visitez le cabinet</h2>
            </div>
          </div>
          <div className="reveal mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((p, i) => (
              <figure key={p.src} className={`group relative overflow-hidden rounded-3xl ${i === 0 ? 'aspect-[4/3] sm:col-span-2 lg:row-span-2 lg:aspect-auto' : i === photos.length - 1 ? 'aspect-[4/3] lg:col-span-2 lg:aspect-auto' : 'aspect-[4/3]'}`}>
                <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, 50vw'} className="object-cover transition duration-700 group-hover:scale-105" />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs backdrop-blur">{p.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Access + rating */}
      <section className="pb-20 lg:pb-24">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <div className="reveal rounded-3xl border border-blush p-8">
            <div className="flex items-center gap-3">
              <IconAccess className="h-7 w-7 text-mauve" />
              <h2 className="font-serif text-3xl">Accessibilité</h2>
            </div>
            <ul className="mt-5 space-y-2 text-ink/70">
              {site.accessibility.map((a) => (
                <li key={a} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mauve" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink/50">Rendez-vous recommandé.</p>
          </div>
          <a href={site.mapsUrl} target="_blank" rel="noopener" className="reveal group flex items-center gap-6 rounded-3xl bg-linear-to-br from-plum to-mauve p-8 text-white">
            <span className="font-serif text-7xl leading-none">{site.google.rating.toString().replace('.', ',')}</span>
            <div>
              <span className="flex text-goldlight">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar key={i} className="h-5 w-5" />
                ))}
              </span>
              <p className="mt-2 text-lg">Note Google</p>
              <p className="text-sm text-white/70 group-hover:underline">Basée sur {site.google.reviews} avis · Voir sur Google Maps</p>
            </div>
          </a>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

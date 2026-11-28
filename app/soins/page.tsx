import type { Metadata } from 'next';
import { CategoryIcon } from '@/components/icons';
import { CtaBand, PageHero, SoinCard } from '@/components/sections';
import { categories, soinsByCategorie } from '@/lib/soins';

export const metadata: Metadata = {
  title: 'Nos soins',
  description:
    'Lasers médicaux, lifting sans chirurgie, injections esthétiques, qualité de peau et nutrition : découvrez tous les soins du cabinet du Dr Chaimae Al-Idrissi à Larache.',
  alternates: { canonical: '/soins/' },
};

export default function SoinsPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos soins"
        title={
          <>
            Des soins médicaux, <em className="text-mauve">sur mesure</em>.
          </>
        }
        intro="Chaque traitement est proposé après une consultation médicale, pour un résultat naturel, sûr et adapté à votre peau."
      >
        <nav aria-label="Catégories" className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <a key={c.slug} href={`#${c.slug}`} className="rounded-full border border-blush bg-white px-4 py-2 text-sm transition hover:border-mauve hover:text-mauve">
              {c.slug === 'peau' ? c.court : c.nom}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="container-site space-y-24 py-20 lg:py-24">
        {categories.map((c) => (
          <section key={c.slug} id={c.slug} className="scroll-mt-28">
            <div className="reveal grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-blush text-mauve">
                  <CategoryIcon name={c.icon} className="h-7 w-7" />
                </span>
                <h2 className="h-section">{c.nom}</h2>
              </div>
              <p className="leading-relaxed text-ink/65">{c.intro}</p>
            </div>
            <div className="reveal mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {soinsByCategorie(c.slug).map((s) => (
                <SoinCard key={s.slug} soin={s} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <CtaBand title="Vous hésitez entre plusieurs soins ?" text="Le médecin vous oriente lors d’une consultation personnalisée." />
    </>
  );
}

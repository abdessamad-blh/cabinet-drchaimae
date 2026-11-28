import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DotPattern } from '@/components/DotPattern';
import { IconArrow } from '@/components/icons';
import { CtaBand, PageHero } from '@/components/sections';
import { getSoin } from '@/lib/soins';
import { technologies } from '@/lib/technologies';

export const metadata: Metadata = {
  title: 'Nos technologies',
  description:
    'Laser Duetto MT (Alexandrite & Nd:YAG), laser CO2 SmartXide Punto de DEKA avec CoolPeel, HIFU et Plexr : les équipements médicaux du cabinet du Dr Chaimae Al-Idrissi à Larache.',
  alternates: { canonical: '/technologies/' },
};

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos technologies"
        title={
          <>
            Des plateformes médicales <em className="text-mauve">de référence</em>.
          </>
        }
        intro="Le cabinet s’appuie sur des dispositifs médicaux reconnus, réglés pour chaque patient et chaque phototype."
        breadcrumb={[{ href: '/technologies/', label: 'Technologies' }]}
      >
        <nav aria-label="Équipements" className="mt-8 flex flex-wrap gap-2">
          {technologies.map((t) => (
            <a key={t.slug} href={`#${t.slug}`} className="rounded-full border border-blush bg-white px-4 py-2 text-sm transition hover:border-mauve hover:text-mauve">
              {t.nom}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="container-site space-y-24 py-20 lg:space-y-32 lg:py-24">
        {technologies.map((t, i) => (
          <section key={t.slug} id={t.slug} className="scroll-mt-28">
            <div className={`grid items-start gap-12 lg:grid-cols-2 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              {/* Visual */}
              <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-linear-to-br from-plum to-mauve shadow-xl shadow-plum/10">
                {t.image ? (
                  <Image src={t.image} alt={`${t.nom} au cabinet`} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                ) : (
                  <>
                    <DotPattern className="absolute inset-0 h-full w-full opacity-40" />
                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-plum/80 to-transparent p-7 pt-20">
                      {t.marque && <p className="eyebrow text-goldlight">{t.marque}</p>}
                      <p className="mt-1 font-serif text-5xl text-white">{t.nom}</p>
                    </div>
                  </>
                )}
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-1.5 text-sm text-plum backdrop-blur">{t.type}</span>
              </div>

              {/* Text */}
              <div className="reveal">
                {t.marque && <p className="eyebrow text-gold">{t.marque}</p>}
                <h2 className="h-section mt-3">{t.nom}</h2>
                <p className="mt-4 text-lg text-ink/75">{t.resume}</p>
                <div className="prose-site mt-5 leading-relaxed text-ink/65">
                  {t.description.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2 text-xs">
                  {t.badges.map((b) => (
                    <span key={b} className="rounded-full border border-rose/40 px-3 py-1 text-plum">{b}</span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  {t.soins.map((s) => (
                    <Link key={s} href={`/soins/${s}/`} className="inline-flex items-center gap-2 rounded-full bg-petal px-5 py-2.5 text-sm font-medium text-mauve transition hover:bg-blush">
                      {getSoin(s)!.nom} <IconArrow className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Key points */}
            <div className={`reveal mt-10 grid gap-5 sm:grid-cols-2 ${t.points.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
              {t.points.map((p) => (
                <div key={p.titre} className="rounded-3xl border border-blush bg-white p-6">
                  <h3 className="font-serif text-xl text-plum">{p.titre}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{p.texte}</p>
                </div>
              ))}
            </div>

            {/* Specs */}
            {t.specs && (
              <div className="reveal mt-10 overflow-hidden rounded-3xl border border-blush">
                <p className="bg-plum px-6 py-4 font-medium uppercase tracking-[0.2em] text-white text-xs">Caractéristiques techniques</p>
                <dl className="divide-y divide-blush bg-white">
                  {t.specs.map((s) => (
                    <div key={s.label} className="grid gap-1 px-6 py-3.5 text-sm sm:grid-cols-[220px_1fr]">
                      <dt className="font-medium">{s.label}</dt>
                      <dd className="text-ink/65">{s.valeur}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </section>
        ))}
      </div>

      <CtaBand title="Quelle technologie pour votre peau ?" text="Le médecin choisit le dispositif et les réglages adaptés lors de la consultation." />
    </>
  );
}

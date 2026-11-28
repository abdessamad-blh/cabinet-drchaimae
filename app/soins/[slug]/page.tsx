import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IconAlert, IconArrow, IconCheck, IconWhatsApp } from '@/components/icons';
import { ContactButtons, CtaBand, Faq, PageHero, SoinCard } from '@/components/sections';
import { getCategorie, getSoin, leNom, soins } from '@/lib/soins';
import { getTechnologie } from '@/lib/technologies';
import { site, waLink } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return soins.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const soin = getSoin(slug);
  if (!soin) return {};
  return {
    title: `${soin.nom}${soin.sousTitre ? ` (${soin.sousTitre})` : ''} à ${site.address.city}`,
    description: `${soin.accroche} ${soin.resume} Cabinet du ${site.doctor}, ${site.address.city}.`,
    alternates: { canonical: `/soins/${soin.slug}/` },
  };
}

export default async function SoinPage({ params }: Props) {
  const { slug } = await params;
  const soin = getSoin(slug);
  if (!soin) notFound();

  const cat = getCategorie(soin.categorie);
  const tech = soin.technologie ? getTechnologie(soin.technologie) : undefined;
  const associes = soin.associes.map(getSoin).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const waMessage = `Bonjour Dr Chaimae, je souhaite des informations sur le soin : ${soin.nom}.`;

  const faqJsonLd = soin.faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: soin.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
      }
    : null;

  return (
    <>
      <PageHero
        eyebrow={cat.nom}
        title={soin.nom}
        intro={soin.accroche}
        breadcrumb={[
          { href: '/soins/', label: 'Nos soins' },
          { href: `/soins/${soin.slug}/`, label: soin.nom },
        ]}
      >
        {soin.sousTitre && <p className="mt-3 font-serif text-2xl italic text-mauve">{soin.sousTitre}</p>}
        <ContactButtons message={waMessage} className="mt-9" />
      </PageHero>

      {/* En bref */}
      <section className="border-y border-blush bg-white">
        <dl className="container-site grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          {soin.enBref.map((f) => (
            <div key={f.label} className="text-center md:text-left">
              <dt className="eyebrow text-gold">{f.label}</dt>
              <dd className="mt-2 font-serif text-xl text-plum">{f.valeur}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="container-site grid gap-16 py-20 lg:grid-cols-[1fr_340px] lg:py-24">
        <div className="min-w-0 space-y-20">
          {/* Présentation */}
          <section className="reveal">
            <p className="eyebrow text-gold">Le soin</p>
            <h2 className="h-section mt-4">Qu’est-ce que {leNom(soin)} ?</h2>
            <div className="prose-site mt-6 text-lg leading-relaxed text-ink/70">
              {soin.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </section>

          {/* Indications */}
          <section className="reveal">
            <p className="eyebrow text-gold">Indications</p>
            <h2 className="h-section mt-4">Ce que ce soin peut traiter</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {soin.indications.map((i) => (
                <li key={i} className="flex items-start gap-3 rounded-2xl bg-petal px-5 py-4">
                  <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-mauve" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Extra block */}
          {soin.extra && (
            <section className="reveal">
              <h2 className="h-section">{soin.extra.titre}</h2>
              {soin.extra.intro && <p className="mt-4 text-ink/65">{soin.extra.intro}</p>}
              {soin.extra.items.some((it) => it.texte) ? (
                <div className={`mt-8 grid gap-5 md:grid-cols-2 ${soin.extra.items.length === 3 ? 'xl:grid-cols-3' : ''}`}>
                  {soin.extra.items.map((it) => (
                    <div key={it.titre} className="rounded-3xl border border-blush bg-white p-7">
                      <h3 className="font-serif text-2xl text-plum">{it.titre}</h3>
                      {it.texte && <p className="mt-3 leading-relaxed text-ink/65">{it.texte}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {soin.extra.items.map((it, i) => (
                    <li key={it.titre} className="flex items-center gap-4 rounded-2xl border border-blush bg-white px-5 py-4">
                      <span className="font-serif text-2xl text-goldlight">{String(i + 1).padStart(2, '0')}</span>
                      <span>{it.titre}</span>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          )}

          {/* Déroulement */}
          <section className="reveal">
            <p className="eyebrow text-gold">Déroulement</p>
            <h2 className="h-section mt-4">Votre séance, étape par étape</h2>
            <ol className="mt-8 space-y-0">
              {soin.deroulement.map((step, i) => (
                <li key={step} className="relative flex gap-6 pb-8 last:pb-0">
                  {i < soin.deroulement.length - 1 && <span className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-rose/40" aria-hidden />}
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mauve font-serif text-lg text-white">{i + 1}</span>
                  <p className="pt-2 leading-relaxed text-ink/75">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Conseils */}
          <section className="reveal">
            <p className="eyebrow text-gold">Conseils</p>
            <h2 className="h-section mt-4">Avant et après la séance</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {[
                ['Avant', soin.conseils.avant],
                ['Après', soin.conseils.apres],
              ].map(([t, list]) => (
                <div key={t as string} className="rounded-3xl bg-petal p-7">
                  <h3 className="font-serif text-2xl text-plum">{t as string}</h3>
                  <ul className="mt-4 space-y-3">
                    {(list as string[]).map((c) => (
                      <li key={c} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/70">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mauve" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Contre-indications */}
          {soin.contreIndications.length > 0 && (
            <section className="reveal rounded-3xl border border-rose/30 p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <IconAlert className="h-6 w-6 text-mauve" />
                <h2 className="font-serif text-3xl">Contre-indications</h2>
              </div>
              <ul className="mt-5 grid gap-x-8 gap-y-2 text-ink/70 sm:grid-cols-2">
                {soin.contreIndications.map((c) => (
                  <li key={c} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-rose" />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-ink/50">Cette liste n’est pas exhaustive : le médecin vérifie votre éligibilité lors de la consultation.</p>
            </section>
          )}

          {/* FAQ */}
          {soin.faq.length > 0 && (
            <section>
              <p className="reveal eyebrow text-gold">Questions fréquentes</p>
              <h2 className="reveal h-section mb-8 mt-4">Vos questions sur {leNom(soin)}</h2>
              <Faq items={soin.faq} />
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="space-y-6">
            <div className="rounded-3xl bg-linear-to-br from-plum to-mauve p-7 text-white">
              <p className="eyebrow text-goldlight">Tarif</p>
              <p className="mt-2 font-serif text-3xl">Sur consultation</p>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Le tarif dépend de la zone et du nombre de séances. Demandez-le simplement par WhatsApp.
              </p>
              <a href={waLink(waMessage)} target="_blank" rel="noopener" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-white py-3 font-medium text-plum transition hover:bg-blush">
                <IconWhatsApp className="h-5 w-5 text-wa" /> Demander un tarif
              </a>
            </div>

            {tech && (
              <Link href={`/technologies/#${tech.slug}`} className="group block rounded-3xl border border-blush bg-white p-7 transition hover:shadow-xl hover:shadow-plum/10">
                <p className="eyebrow text-gold">Technologie utilisée</p>
                <p className="mt-3 font-serif text-2xl">{tech.nom}</p>
                <p className="text-sm text-ink/55">{[tech.marque, tech.type].filter(Boolean).join(' · ')}</p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm text-mauve transition-all group-hover:gap-3">
                  Découvrir <IconArrow className="h-4 w-4" />
                </p>
              </Link>
            )}

            <div className="rounded-3xl border border-blush bg-petal p-7 text-sm leading-relaxed text-ink/65">
              <p className="font-medium text-ink">Consultation préalable</p>
              <p className="mt-2">Chaque soin est précédé d’une consultation médicale. Les résultats peuvent varier d’une personne à l’autre.</p>
            </div>
          </div>
        </aside>
      </div>

      {/* Soins associés */}
      {associes.length > 0 && (
        <section className="bg-petal py-20">
          <div className="container-site">
            <p className="reveal eyebrow text-gold">À découvrir aussi</p>
            <h2 className="reveal h-section mt-4">Soins associés</h2>
            <div className="reveal mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {associes.map((s) => (
                <SoinCard key={s.slug} soin={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title={`Envie d’en savoir plus sur ${leNom(soin)} ?`} message={waMessage} />

      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />}
    </>
  );
}

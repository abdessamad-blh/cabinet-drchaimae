import Image from 'next/image';
import Link from 'next/link';
import { MonogramAC } from '@/components/Logo';
import OpenStatus from '@/components/OpenStatus';
import { IconArrow, IconClock, IconPhone, IconPin, IconStar, IconWhatsApp } from '@/components/icons';
import { CategoryCard, ContactBlock, CtaBand, Faq, SectionHeading } from '@/components/sections';
import { DotPattern } from '@/components/DotPattern';
import { besoins, getSoin, soins, soinsByCategorie } from '@/lib/soins';
import { site, waLink } from '@/lib/site';

const faqAccueil = [
  {
    q: 'Une consultation est-elle nécessaire avant un soin ?',
    r: 'Oui. Chaque prise en charge commence par une consultation médicale : analyse de votre peau, de vos antécédents et de vos attentes, afin de vous proposer le soin le plus adapté et le plus sûr.',
  },
  {
    q: 'Quels sont vos tarifs ?',
    r: 'Les tarifs dépendent du soin, de la zone traitée et du nombre de séances. Ils vous sont communiqués lors de la consultation ou sur simple demande par WhatsApp.',
  },
  {
    q: 'L’épilation laser convient-elle aux peaux mates et foncées ?',
    r: 'Oui. Le Duetto MT associe l’Alexandrite et le Nd:YAG, une longueur d’onde adaptée aux peaux mates et foncées. Les paramètres sont réglés selon votre phototype.',
  },
  {
    q: 'Pourrai-je reprendre mes activités après la séance ?',
    r: 'Cela dépend du soin. Le HIFU, le CoolPeel ou le peeling aux acides de fruits permettent une reprise rapide. Les traitements plus intensifs, comme le laser CO2 fractionné, peuvent nécessiter quelques jours de récupération. Le médecin vous en informe à l’avance.',
  },
  {
    q: 'Comment prendre rendez-vous ?',
    r: `Par WhatsApp au ${site.phones.mobile.display} ou par téléphone au ${site.phones.landline.display}, du lundi au vendredi de 10h à 19h.`,
  },
];

const gallery = [
  { src: '/images/accueil.jpg', alt: 'Espace d’accueil du cabinet', label: 'L’accueil' },
  { src: '/images/facade.jpg', alt: 'Façade du cabinet à Larache', label: 'La façade' },
  { src: '/images/salle-soins-1.jpg', alt: 'Salle de soins', label: 'Salle de soins' },
  { src: '/images/bureau.jpg', alt: 'Bureau de consultation', label: 'Consultation' },
  { src: '/images/salle-laser.jpg', alt: 'Salle laser', label: 'Salle laser' },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-linear-to-b from-petal to-cream">
        <div className="dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_80%_40%,black,transparent_65%)]" />
        <div className="container-site relative grid items-center gap-14 pb-20 pt-14 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-20">
          <div className="reveal">
            <p className="eyebrow text-gold">{site.tagline}</p>
            <h1 className="mt-5 font-serif text-[2.9rem] leading-[1.05] text-ink sm:text-6xl lg:text-[4.4rem]">
              Sublimer votre peau,
              <br />
              <em className="font-normal text-mauve">naturellement.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              Le {site.doctor} vous accueille à {site.address.city} pour des soins esthétiques médicaux personnalisés :
              lasers de dernière génération, lifting sans chirurgie, injections et soins de la peau.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener" className="btn-wa">
                <IconWhatsApp className="h-5 w-5" /> Réserver sur WhatsApp
              </a>
              <a href={`tel:${site.phones.mobile.tel}`} className="btn-outline">
                <IconPhone className="h-5 w-5" /> {site.phones.mobile.display}
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-ink/70">
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-mauve">
                <span className="flex text-goldlight">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <IconStar key={i} className="h-4 w-4" />
                  ))}
                </span>
                <span>
                  <strong className="text-ink">{site.google.rating.toString().replace('.', ',')}/5</strong> sur Google
                </span>
              </a>
              <span className="flex items-center gap-2">
                <IconPin className="h-4 w-4 text-mauve" /> {site.address.city}
              </span>
              <span className="flex items-center gap-2">
                <IconClock className="h-4 w-4 text-mauve" /> Lun – Ven · 10h – 19h
              </span>
            </div>
          </div>

          <div className="reveal relative mx-auto w-full max-w-[480px]">
            <div className="absolute -inset-6 rounded-full border border-goldlight/60" />
            <div className="absolute -inset-12 rounded-full border border-blush" />
            <div className="relative aspect-square overflow-hidden rounded-full shadow-2xl shadow-plum/20 ring-8 ring-white">
              <Image
                src="/images/portrait.jpg"
                alt={`${site.doctor} dans son cabinet`}
                fill
                priority
                sizes="(min-width: 1024px) 480px, 90vw"
                className="scale-[1.06] object-cover"
              />
            </div>
            <div className="absolute -left-4 bottom-10 flex items-center gap-3 rounded-2xl bg-white/95 px-5 py-4 shadow-xl shadow-plum/10 backdrop-blur sm:-left-10">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-blush font-serif text-lg text-mauve">
                {site.google.rating.toString().replace('.', ',')}
              </span>
              <div className="text-sm leading-tight">
                <p className="font-medium">Avis Google</p>
                <p className="text-ink/60">{site.google.reviews} avis patients</p>
              </div>
            </div>
            <div className="absolute -right-6 top-8 hidden rounded-2xl bg-white/95 px-5 py-3.5 text-sm shadow-xl shadow-plum/10 backdrop-blur sm:block">
              <OpenStatus className="font-medium" />
              <p className="text-ink/60">Sur rendez-vous</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="border-y border-blush bg-white">
        <div className="container-site grid grid-cols-2 gap-6 py-8 text-center md:grid-cols-4">
          {[
            [String(soins.length), 'soins médicaux'],
            ['4', 'plateformes de pointe'],
            [`${site.google.rating.toString().replace('.', ',')}★`, 'note Google'],
            ['15K', 'abonnés Instagram'],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="font-serif text-4xl text-mauve">{n}</p>
              <p className="mt-1 text-sm text-ink/60">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── NOS SOINS ── */}
      <section className="py-24 lg:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="Nos soins">
            Des expertises <em className="text-mauve">complémentaires</em>, une seule exigence : votre peau.
          </SectionHeading>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <CategoryCard slug="lasers" soins={soinsByCategorie('lasers')} featured />
            <CategoryCard slug="lifting" soins={soinsByCategorie('lifting')} />
            <CategoryCard slug="injections" soins={soinsByCategorie('injections')} />
            <CategoryCard slug="peau" soins={soinsByCategorie('peau')} />
            <CategoryCard slug="nutrition" soins={soinsByCategorie('nutrition')} />
          </div>
          <div className="reveal mt-10 text-center">
            <Link href="/soins/" className="inline-flex items-center gap-2 font-medium text-mauve transition-all hover:gap-3">
              Voir tous les soins <IconArrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── VOS BESOINS ── */}
      <section className="relative overflow-hidden bg-petal py-20">
        <div className="dots absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-60" />
        <div className="container-site relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Vos besoins"
            intro="Choisissez votre préoccupation, nous vous orientons vers les soins adaptés. Le traitement définitif est toujours décidé lors de la consultation."
          >
            Qu’aimeriez-vous <em className="text-mauve">améliorer</em> ?
          </SectionHeading>
          <div className="reveal flex flex-wrap gap-3">
            {besoins.map((b) => (
              <Link
                key={b.label}
                href={`/soins/${b.soins[0]}/`}
                className="group inline-flex items-center gap-3 rounded-full border border-blush bg-white px-5 py-3 transition hover:border-mauve hover:text-mauve"
              >
                <span>{b.label}</span>
                <span className="text-xs text-ink/45 group-hover:text-mauve/70">
                  {b.soins.map((s) => getSoin(s)!.nom.replace('Laser ', '').replace(' médicaux', '')).join(' · ')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── LE DOCTEUR ── */}
      <section className="py-24 lg:py-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl shadow-plum/10">
              <Image src="/images/bureau.jpg" alt={`Bureau de consultation du ${site.doctor}`} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-10 -right-4 grid h-40 w-40 place-items-center rounded-full bg-white p-5 shadow-xl shadow-plum/10 sm:-right-10 sm:h-48 sm:w-48">
              <MonogramAC uid="ac-home" className="h-full w-full" />
            </div>
          </div>

          <div className="reveal relative">
            <MonogramAC uid="ac-home-wm" className="pointer-events-none absolute -right-6 -top-16 h-72 w-72 opacity-[0.07]" />
            <p className="eyebrow text-gold">Votre médecin</p>
            <h2 className="h-section mt-4">
              Dr Chaimae <span className="gold-text">Al-Idrissi</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/70">
              Une conviction guide chaque consultation : un beau résultat est un résultat{' '}
              <em className="font-serif text-xl text-mauve">naturel</em>. Chaque soin commence par une analyse personnalisée de votre peau,
              de votre visage et de vos attentes.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ['Écoute', 'Consultation et diagnostic personnalisés'],
                ['Sécurité', 'Dispositifs médicaux certifiés'],
                ['Globalité', 'Esthétique, lasers et nutrition'],
              ].map(([t, d]) => (
                <li key={t} className="rounded-2xl bg-petal p-5">
                  <p className="font-serif text-xl text-plum">{t}</p>
                  <p className="mt-1 text-sm text-ink/60">{d}</p>
                </li>
              ))}
            </ul>
            <Link href="/le-cabinet/" className="mt-8 inline-flex items-center gap-2 font-medium text-mauve transition-all hover:gap-3">
              Découvrir le cabinet <IconArrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGIES ── */}
      <section className="relative overflow-hidden bg-ink py-24 text-white lg:py-28">
        <div className="dots-light absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="container-site relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Nos technologies" light>
              Des plateformes médicales <em className="text-rose">de référence</em>.
            </SectionHeading>
            <Link href="/technologies/" className="reveal inline-flex items-center gap-2 text-goldlight transition-all hover:gap-3">
              Tous nos équipements <IconArrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <article className="reveal grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] sm:grid-cols-[1fr_1.1fr]">
              <div className="relative h-64 sm:h-full">
                <Image src="/images/salle-laser.jpg" alt="Salle laser équipée du Duetto MT" fill sizes="(min-width: 640px) 300px, 100vw" className="object-cover" />
              </div>
              <div className="p-8">
                <p className="eyebrow text-goldlight">Quanta System</p>
                <h3 className="mt-3 font-serif text-3xl">Duetto MT</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/70">
                  Technologie mixte Alexandrite (755 nm) et Nd:YAG (1064 nm) émises simultanément, pour une épilation médicale durable sur tous
                  les types de peau.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 text-xs">
                  {['755 nm', '1064 nm', 'Tous phototypes'].map((b) => (
                    <span key={b} className="rounded-full border border-white/20 px-3 py-1">{b}</span>
                  ))}
                </div>
                <Link href="/technologies/#duetto-mt" className="mt-6 inline-flex items-center gap-2 text-sm text-goldlight hover:gap-3 transition-all">
                  En savoir plus <IconArrow className="h-4 w-4" />
                </Link>
              </div>
            </article>

            <article className="reveal grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] sm:grid-cols-[1fr_1.1fr]">
              <div className="relative h-64 overflow-hidden bg-linear-to-br from-plum to-mauve sm:h-full">
                <DotPattern className="absolute inset-0 h-full w-full" />
                <p className="absolute bottom-5 left-6 font-serif text-xl italic text-white/90">CO₂ · 10 600 nm</p>
              </div>
              <div className="p-8">
                <p className="eyebrow text-goldlight">DEKA</p>
                <h3 className="mt-3 font-serif text-3xl">SmartXide Punto</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/70">
                  Laser CO2 fractionné de référence, avec technologie exclusive PSD et fonction SmartStack : cicatrices d’acné, vergetures, rides
                  marquées, pores dilatés et fermeté.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 text-xs">
                  {['Technologie PSD', 'SmartStack 1–5', 'CoolPeel'].map((b) => (
                    <span key={b} className="rounded-full border border-white/20 px-3 py-1">{b}</span>
                  ))}
                </div>
                <Link href="/technologies/#smartxide-punto" className="mt-6 inline-flex items-center gap-2 text-sm text-goldlight hover:gap-3 transition-all">
                  En savoir plus <IconArrow className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>

          <div className="reveal mt-6 grid gap-6 sm:grid-cols-2">
            {[
              ['03', 'HIFU', 'Ultrasons focalisés de haute intensité : un lifting médical non chirurgical, sans éviction sociale.', 'hifu'],
              ['04', 'Plexr', 'Énergie plasma pour une rétraction cutanée précise, sans incision : paupières, ridules péri-buccales, pattes d’oie.', 'plexr'],
            ].map(([n, t, d, slug]) => (
              <Link key={t} href={`/soins/${slug}/`} className="flex items-start gap-5 rounded-3xl border border-white/10 p-7 transition hover:bg-white/[0.04]">
                <span className="font-serif text-4xl leading-none text-goldlight">{n}</span>
                <div>
                  <h3 className="font-serif text-2xl">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{d}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── COOLPEEL ── */}
      <section className="relative overflow-hidden bg-linear-to-br from-blush via-petal to-cream py-24 lg:py-28">
        <div className="dots absolute left-0 top-0 h-full w-1/2 opacity-50 [mask-image:linear-gradient(to_right,black,transparent)]" />
        <div className="reveal container-site relative max-w-5xl text-center">
          <p className="eyebrow text-gold">Soin signature</p>
          <h2 className="mt-5 font-sans text-6xl font-light tracking-tight text-coolpeel sm:text-7xl">
            <span className="font-semibold">cool</span>peel
          </h2>
          <p className="mt-6 font-serif text-3xl leading-snug sm:text-4xl">
            Les bienfaits du laser CO2,
            <br className="hidden sm:block" /> <em className="text-mauve">avec une récupération minimale.</em>
          </p>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-ink/65">
            Une impulsion courte à haute puissance et un mode d’émission aléatoire ciblent la couche superficielle de la peau : texture affinée,
            teint unifié, éclat retrouvé, et un retour rapide à vos activités.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm">
            <span className="rounded-full bg-white px-5 py-2.5 shadow-sm">
              <strong className="text-plum">H</strong>igh<strong className="text-plum">P</strong>ulse
            </span>
            <span className="text-2xl text-mauve">+</span>
            <span className="rounded-full bg-white px-5 py-2.5 shadow-sm">
              <strong className="text-plum">R</strong>andomized<strong className="text-plum">M</strong>icro<strong className="text-plum">S</strong>pot
            </span>
            <span className="text-2xl text-mauve">=</span>
            <span className="rounded-full bg-coolpeel px-5 py-2.5 font-medium text-white shadow-sm">CoolPeel</span>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/soins/coolpeel/" className="btn-primary">
              En savoir plus <IconArrow className="h-4 w-4" />
            </Link>
            <a
              href={waLink('Bonjour Dr Chaimae, je souhaite des informations sur le soin CoolPeel.')}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-mauve/40 px-7 py-3.5 font-medium text-mauve transition hover:bg-white"
            >
              <IconWhatsApp className="h-4 w-4" /> Poser une question
            </a>
          </div>
        </div>
      </section>

      {/* ── LE CABINET ── */}
      <section className="py-24 lg:py-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Le cabinet">
              Un lieu pensé pour votre <em className="text-mauve">confort</em>.
            </SectionHeading>
            <p className="reveal max-w-sm text-ink/60">Accessible aux personnes à mobilité réduite · Parking accessible · Sur rendez-vous</p>
          </div>
          <div className="reveal mt-12 grid grid-cols-2 gap-4 lg:h-[560px] lg:grid-cols-4 lg:grid-rows-2">
            {gallery.map((g, i) => (
              <figure
                key={g.src}
                className={`group relative overflow-hidden rounded-3xl ${i === 0 ? 'col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto' : 'aspect-square lg:aspect-auto'}`}
              >
                <Image src={g.src} alt={g.alt} fill sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'} className="object-cover transition duration-700 group-hover:scale-105" />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs backdrop-blur">{g.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-petal py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal">
            <p className="eyebrow text-gold">Questions fréquentes</p>
            <h2 className="h-section mt-4">
              Vous vous <em className="text-mauve">demandez</em>…
            </h2>
            <p className="mt-5 text-ink/65">Une autre question ? Écrivez-nous, nous vous répondons rapidement.</p>
            <a href={waLink()} target="_blank" rel="noopener" className="btn-wa mt-6">
              <IconWhatsApp className="h-4 w-4" /> Nous écrire
            </a>
          </div>
          <Faq items={faqAccueil} />
        </div>
      </section>

      <CtaBand />

      {/* ── CONTACT ── */}
      <section className="py-24 lg:py-28">
        <div className="container-site">
          <ContactBlock />
        </div>
      </section>
    </>
  );
}

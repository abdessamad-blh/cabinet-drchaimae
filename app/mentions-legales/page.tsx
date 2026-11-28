import type { Metadata } from 'next';
import { PageHero } from '@/components/sections';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Mentions légales',
  robots: { index: false },
  alternates: { canonical: '/mentions-legales/' },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero eyebrow="Informations" title="Mentions légales" breadcrumb={[{ href: '/mentions-legales/', label: 'Mentions légales' }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site max-w-3xl space-y-10 leading-relaxed text-ink/70">
          <div>
            <h2 className="font-serif text-3xl text-ink">Éditeur du site</h2>
            <p className="mt-3">
              Cabinet de médecine esthétique {site.doctor}
              <br />
              {site.address.street}, {site.address.city}, {site.address.country}
              <br />
              Téléphone : {site.phones.landline.display} · {site.phones.mobile.display}
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-ink">Hébergement</h2>
            <p className="mt-3">
              Netlify, Inc. — San Francisco, Californie, États-Unis —{' '}
              <a href="https://www.netlify.com" target="_blank" rel="noopener" className="text-mauve hover:underline">www.netlify.com</a>
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-ink">Information médicale</h2>
            <p className="mt-3">
              Les contenus de ce site sont fournis à titre informatif et ne remplacent pas une consultation médicale. Chaque soin est précédé
              d’une consultation permettant d’évaluer son indication et ses éventuelles contre-indications. Les résultats peuvent varier d’une
              personne à l’autre.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-ink">Données personnelles</h2>
            <p className="mt-3">
              Ce site ne comporte pas de formulaire et ne collecte pas de données personnelles. La prise de contact s’effectue par téléphone ou
              via WhatsApp, service soumis à ses propres conditions d’utilisation. Conformément à la loi n° 09-08 relative à la protection des
              personnes physiques à l’égard du traitement des données à caractère personnel, vous pouvez exercer vos droits en contactant le
              cabinet.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-ink">Propriété intellectuelle</h2>
            <p className="mt-3">
              L’ensemble des contenus (textes, photographies, logos) est la propriété du cabinet ou de leurs auteurs respectifs. Les noms de
              produits et marques cités (DEKA, SmartXide Punto, CoolPeel, Quanta System, Duetto MT, Plexr…) appartiennent à leurs propriétaires.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

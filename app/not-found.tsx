import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-site grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="eyebrow text-gold">Erreur 404</p>
        <h1 className="mt-4 font-serif text-5xl">Cette page est introuvable</h1>
        <p className="mt-4 text-ink/65">La page que vous cherchez n’existe pas ou a été déplacée.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Retour à l’accueil</Link>
          <Link href="/soins/" className="btn-outline">Voir nos soins</Link>
        </div>
      </div>
    </section>
  );
}

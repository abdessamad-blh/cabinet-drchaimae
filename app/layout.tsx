import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Jost, Pinyon_Script } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import RevealObserver from '@/components/RevealObserver';
import { site } from '@/lib/site';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});
const jost = Jost({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-jost', display: 'swap' });
const pinyon = Pinyon_Script({ subsets: ['latin'], weight: '400', variable: '--font-pinyon', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.doctor} — Médecine Esthétique & Lasers Médicaux à ${site.address.city}`,
    template: `%s | ${site.shortName} — Médecine Esthétique ${site.address.city}`,
  },
  description: site.description,
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    siteName: site.name,
    images: [{ url: '/images/accueil.jpg', width: 1024, height: 768, alt: 'Cabinet du Dr Chaimae Al-Idrissi' }],
  },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = { themeColor: '#FFFCFA' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: `Cabinet de médecine esthétique ${site.doctor}`,
  url: site.url,
  image: `${site.url}/images/facade.jpg`,
  telephone: site.phones.landline.tel,
  medicalSpecialty: 'Dermatology',
  priceRange: 'Sur consultation',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressCountry: site.address.countryCode,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.mapsUrl,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '19:00',
    },
  ],
  sameAs: [site.instagram.url],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${jost.variable} ${pinyon.variable}`}>
      <body>
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <FloatingContact />
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}

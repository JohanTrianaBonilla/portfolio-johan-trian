import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { LanguageProvider } from './_components/language-context';
import { themeInitScript } from './_components/theme-toggle';
import { site } from './_data/site';
import './globals.css';

// Fuentes descargadas en el build y servidas desde el propio sitio (iguales en todos los dispositivos).
const bodyFont = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const displayFont = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  // Base para convertir rutas relativas (imágenes, sitemap) en URLs completas.
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.jobTitle.es}`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description.es,
  authors: [{ name: site.name, url: site.url }],
  keywords: [
    'Johan Triana',
    'Ingeniero de Sistemas',
    'Desarrollador Full Stack',
    'FastAPI',
    'React',
    'PostgreSQL',
    'Docker',
    'RAG',
    'LLM',
    'Pamplona',
    'Colombia',
  ],
  alternates: { canonical: '/' },
  // Tarjeta al compartir en LinkedIn, WhatsApp, Facebook… La imagen sale de opengraph-image.tsx.
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    title: `${site.name} | ${site.jobTitle.es}`,
    description: site.description.es,
    locale: 'es_CO',
    alternateLocale: ['en_US'],
  },
  // Tarjeta al compartir en X (Twitter).
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.jobTitle.es}`,
    description: site.description.es,
  },
};

// Datos estructurados (JSON-LD): le dicen a Google que esta página es de una persona.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  image: `${site.url}/profile.jpg`,
  jobTitle: site.jobTitle.es,
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Universidad de Pamplona' },
    { '@type': 'EducationalOrganization', name: 'SENA' },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Pamplona', addressRegion: 'Norte de Santander', addressCountry: 'CO' },
  knowsAbout: ['FastAPI', 'Python', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'RAG', 'LLMs', 'ISO/IEC 27001'],
  sameAs: site.sameAs,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: el script de abajo agrega data-theme antes de que React cargue.
    <html lang="es" className={`${bodyFont.variable} ${displayFont.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <LanguageProvider>{children}</LanguageProvider>
        {/* Contador de visitas de Vercel (sin cookies). Solo envía datos en el sitio publicado en Vercel. */}
        <Analytics />
      </body>
    </html>
  );
}

/** Datos generales del sitio usados en SEO, sitemap e imágenes para compartir. */
export const site = {
  // URL de producción. Si cambias de dominio, cámbiala solo aquí.
  url: 'https://portfolio-johan-trian.vercel.app',
  name: 'Johan Sebastian Triana Bonilla',
  shortName: 'Johan Triana',
  jobTitle: {
    es: 'Ingeniero de Sistemas · Desarrollador Full Stack con IA aplicada',
    en: 'Systems Engineer · Full Stack Developer · Applied AI',
  },
  description: {
    es: 'Ingeniero de Sistemas y desarrollador Full Stack con IA aplicada. Construyo aplicaciones web completas con FastAPI, PostgreSQL, React y Docker, e integro modelos de lenguaje cuando aportan valor.',
    en: 'Systems Engineer and Full Stack Developer with applied AI. I build complete web applications with FastAPI, PostgreSQL, React, and Docker, and integrate language models where they add value.',
  },
  stack: ['FastAPI', 'PostgreSQL', 'React', 'Docker', 'RAG · LLMs'],
  sameAs: ['https://github.com/JohanTrianaBonilla', 'https://www.linkedin.com/in/johan-triana-bonilla'],
} as const;

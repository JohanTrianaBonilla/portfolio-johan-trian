import type { MetadataRoute } from 'next';

import { caseStudies } from './_data/case-studies';
import { projects } from './_data/portfolio-content';
import { site } from './_data/site';

// Genera /sitemap.xml: la lista de páginas que Google debe indexar.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    ...projects
      .filter((project) => caseStudies[project.id])
      .map((project) => ({
        url: `${site.url}/proyectos/${project.id}`,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
  ];
}

import { ImageResponse } from 'next/og';

import { OgCard, ogSize, profilePhoto } from '../../_components/og-card';
import { caseStudies } from '../../_data/case-studies';
import { projects } from '../../_data/portfolio-content';

// Imagen que aparece al compartir un caso de estudio: una por proyecto.
export const alt = 'Caso de estudio';
export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
  return projects.filter((project) => caseStudies[project.id]).map((project) => ({ id: project.id }));
}

export default async function ProjectOpengraphImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id) ?? projects[0];

  return new ImageResponse(
    (
      <OgCard
        photo={await profilePhoto()}
        kicker={`Caso de estudio · ${project.kind.es} · ${project.year}`}
        title={project.title.es}
        subtitle={project.subtitle.es}
        chips={project.stack.slice(0, 4)}
      />
    ),
    size,
  );
}

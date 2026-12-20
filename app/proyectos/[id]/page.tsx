import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { caseStudies } from '../../_data/case-studies';
import { projects } from '../../_data/portfolio-content';
import { ProjectDetail } from './project-detail';

// Genera una página estática por cada proyecto que tenga caso de estudio.
export function generateStaticParams() {
  return projects.filter((project) => caseStudies[project.id]).map((project) => ({ id: project.id }));
}

// Cualquier otra ruta /proyectos/... devuelve 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return {};
  const title = `${project.title.es} · ${project.subtitle.es}`;
  return {
    title,
    description: project.problem.es,
    alternates: { canonical: `/proyectos/${id}` },
    openGraph: { type: 'article', url: `/proyectos/${id}`, title, description: project.problem.es },
    twitter: { card: 'summary_large_image', title, description: project.problem.es },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  const caseStudy = caseStudies[id];
  if (!project || !caseStudy) notFound();

  return <ProjectDetail projectId={id} />;
}

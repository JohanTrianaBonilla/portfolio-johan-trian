'use client';

import Link from 'next/link';

import { caseStudies } from '../../_data/case-studies';
import { content, projects } from '../../_data/portfolio-content';
import { useLanguage } from '../../_components/language-context';
import { LanguageToggle, PendingText, buttonClass } from '../../_components/portfolio-sections';
import { revealDelay, ScrollReveal } from '../../_components/scroll-reveal';
import { ThemeToggle } from '../../_components/theme-toggle';
import { ScreenshotGallery } from './screenshot-gallery';

const kickerClass = 'text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]';
const panelClass =
  'rounded-[2rem] border border-[var(--line-soft)] bg-[var(--bg-panel-strong)] p-7 shadow-[var(--shadow-soft)]';

export function ProjectDetail({ projectId }: { projectId: string }) {
  const { language, setLanguage } = useLanguage();
  const t = content[language];
  // page.tsx ya comprobó que ambos existen.
  const project = projects.find((item) => item.id === projectId)!;
  const study = caseStudies[projectId];
  const title = project.title[language];

  return (
    <main className="min-h-screen pb-20 text-[var(--text-main)]">
      <ScrollReveal />
      <header className="sticky top-0 z-40 border-b border-[var(--line-soft)] bg-[var(--nav-bg)] md:backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4 md:px-8">
          <Link
            href="/#projects"
            className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-soft)] transition hover:text-[var(--text-main)]"
          >
            ← {t.caseStudy.back}
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle labels={t.theme} />
            <LanguageToggle language={language} setLanguage={setLanguage} label={t.languageSwitch.label} />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-8 px-6 pt-12 md:px-8">
        {/* Encabezado */}
        <section>
          <span className="inline-block rounded-full border border-[var(--accent-soft)] bg-[var(--chip-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--chip-text)]">
            {project.kind[language]} · {project.year}
          </span>
          <p className="mt-4 text-sm uppercase tracking-[0.28em] text-[var(--secondary)]">{project.subtitle[language]}</p>
          <h1 className="mt-3 font-display text-5xl leading-tight md:text-6xl">{title}</h1>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full bg-[var(--bg-soft-strong)] px-4 py-2 text-sm font-medium text-[var(--text-main)]"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.privateCode ? (
              <span className="rounded-full border border-dashed border-[var(--line-strong)] px-4 py-2 text-sm text-[var(--text-soft)]">
                {t.projects.privateCode}
              </span>
            ) : (
              project.repos?.map((repo) => (
                <a key={repo.href} href={repo.href} target="_blank" rel="noreferrer" className={buttonClass}>
                  {project.repos!.length > 1
                    ? `${t.projects.codeLabel} · ${repo.label[language]}`
                    : t.projects.codeLabel}
                </a>
              ))
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className={buttonClass}>
                {t.projects.demoLabel}
              </a>
            )}
          </div>
        </section>

        {/* Demostración y capturas: van arriba para que se vean sin bajar */}
        {study.walkthrough && (
          <section data-reveal className={panelClass}>
            <p className={kickerClass}>{t.caseStudy.demo}</p>
            <figure className="mt-5">
              <picture>
                <source media="(prefers-reduced-motion: reduce)" srcSet={study.walkthrough.still} />
                {/* <img> normal: next/image no optimiza animaciones y aquí se necesita <picture>. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={study.walkthrough.src}
                  alt={study.walkthrough.caption[language]}
                  width={study.walkthrough.width}
                  height={study.walkthrough.height}
                  loading="lazy"
                  className="h-auto w-full rounded-[1.25rem] border border-[var(--line-soft)]"
                />
              </picture>
              <figcaption className="mt-3 text-sm text-[var(--text-soft)]">
                {study.walkthrough.caption[language]}
              </figcaption>
            </figure>
          </section>
        )}
        {study.screenshots && study.screenshots.length > 0 && (
          <section data-reveal className={panelClass}>
            <p className={kickerClass}>{t.caseStudy.screenshots}</p>
            <ScreenshotGallery
              screenshots={study.screenshots}
              language={language}
              labels={{ enlarge: t.caseStudy.enlarge, close: t.caseStudy.close }}
            />
          </section>
        )}

        {/* Contexto y rol */}
        <section data-reveal className={panelClass}>
          <p className={kickerClass}>{t.caseStudy.context}</p>
          <p className="mt-3 text-lg leading-8 text-[var(--text-soft)]">{study.context[language]}</p>
          <p className={`${kickerClass} mt-6`}>{t.projects.roleLabel}</p>
          <p className="mt-2 text-base leading-7 text-[var(--text-soft)]">
            <PendingText text={project.role[language]} />
          </p>
        </section>

        {/* Arquitectura: cajas unidas por flechas (en columna en móvil) */}
        <section data-reveal className={panelClass}>
          <p className={kickerClass}>{t.caseStudy.architecture}</p>
          <ol className="mt-6 flex flex-col items-stretch gap-2 md:flex-row md:flex-wrap md:items-center">
            {study.architecture.map((step, index) => (
              <li key={step.name} className="flex flex-col items-center gap-2 md:flex-row">
                {index > 0 && (
                  <span aria-hidden className="text-xl text-[var(--accent)]">
                    <span className="md:hidden">↓</span>
                    <span className="hidden md:inline">→</span>
                  </span>
                )}
                <div
                  className={`w-full rounded-[1.25rem] border bg-[var(--bg-soft)] px-4 py-3 text-center md:w-auto md:min-w-[9rem] ${
                    step.note ? 'border-dashed border-[var(--line-strong)]' : 'border-[var(--line-soft)]'
                  }`}
                >
                  <p className="font-semibold text-[var(--text-main)]">{step.name}</p>
                  <p className="mt-1 text-xs text-[var(--text-soft)]">{step.detail[language]}</p>
                  {step.note && (
                    <p className="mt-1 text-[11px] italic text-[var(--secondary)]">{step.note[language]}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Componentes */}
          <section data-reveal className={panelClass}>
            <p className={kickerClass}>{t.caseStudy.components}</p>
            <ul className="mt-4 space-y-2">
              {study.components.map((item) => (
                <li key={item.es} className="flex gap-3 leading-7 text-[var(--text-soft)]">
                  <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item[language]}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Logros */}
          {project.highlights && project.highlights.length > 0 && (
            <section data-reveal style={revealDelay(1)} className={panelClass}>
              <p className={kickerClass}>{t.projects.highlightsLabel}</p>
              <ul className="mt-4 space-y-2">
                {project.highlights.map((item) => (
                  <li key={item.es} className="flex gap-3 leading-7 text-[var(--text-soft)]">
                    <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item[language]}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Decisiones técnicas */}
        <section data-reveal className={panelClass}>
          <p className={kickerClass}>{t.caseStudy.decisions}</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {study.decisions.map((decision) => (
              <div key={decision.title.es} className="rounded-[1.25rem] bg-[var(--bg-soft)] p-5">
                <h2 className="font-semibold text-[var(--text-main)]">{decision.title[language]}</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">{decision.text[language]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Aprendizajes */}
        <section data-reveal className={panelClass}>
          <p className={kickerClass}>{t.caseStudy.learnings}</p>
          <ul className="mt-4 space-y-2">
            {study.learnings.map((item) => (
              <li key={item.es} className="flex gap-3 leading-7 text-[var(--text-soft)]">
                <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{item[language]}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Sin capturas todavía: espacio reservado */}
        {!study.screenshots?.length && (
          <section data-reveal className={panelClass}>
            <p className={kickerClass}>{t.caseStudy.screenshots}</p>
            <div className="mt-5 flex aspect-[16/6] items-center justify-center rounded-[1.25rem] border border-dashed border-[var(--line-strong)] text-xs uppercase tracking-[0.28em] text-[var(--text-soft)]">
              {t.projects.imagePlaceholder}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

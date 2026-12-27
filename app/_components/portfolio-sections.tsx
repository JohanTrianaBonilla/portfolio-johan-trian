import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import {
  content,
  projects,
  skillGroups,
  socialLinks,
  type Language,
  type PortfolioContent,
  type Project,
} from '../_data/portfolio-content';
import { caseStudies } from '../_data/case-studies';
import { SkillIcon, SocialIcon } from './portfolio-icons';
import { CountUp } from './count-up';
import { revealDelay } from './scroll-reveal';
import { ThemeToggle } from './theme-toggle';

export function SocialRail({ language }: { language: Language }) {
  return (
    <div className="fixed left-0 top-[62%] z-30 hidden -translate-y-1/2 lg:block">
      <div className="overflow-hidden rounded-r-[1.4rem] border border-l-0 border-[var(--line-soft)] bg-[var(--rail-bg)] shadow-[var(--shadow-strong)] backdrop-blur">
        {socialLinks.map((link, index) => (
          <a
            key={link.id}
            href={link.href}
            target={link.id === 'email' ? undefined : '_blank'}
            rel={link.id === 'email' ? undefined : 'noreferrer'}
            className={`flex h-[3.15rem] w-[3.15rem] items-center justify-center bg-[var(--rail-bg)] text-[var(--rail-text)] transition hover:bg-[var(--rail-hover-bg)] hover:text-[var(--rail-hover-text)] ${
              index !== socialLinks.length - 1 ? 'border-b border-[var(--line-soft)]' : ''
            }`}
            aria-label={link.label[language]}
          >
            <span className="scale-75">
              <SocialIcon id={link.id} />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function LanguageToggle({
  language,
  setLanguage,
  label,
}: {
  language: Language;
  setLanguage: (language: Language) => void;
  label: string;
}) {
  const options: Language[] = ['es', 'en'];

  return (
    <div
      role="group"
      aria-label={label}
      className="flex shrink-0 items-center rounded-full border border-[var(--line-soft)] bg-[var(--bg-soft)] p-1"
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLanguage(option)}
          aria-pressed={language === option}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] transition ${
            language === option
              ? 'bg-[var(--accent)] text-[var(--text-inverse)]'
              : 'text-[var(--text-soft)] hover:text-[var(--text-main)]'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

const SECTION_IDS = ['about', 'projects', 'skills', 'experience', 'contact'] as const;
type SectionId = (typeof SECTION_IDS)[number];

/**
 * Devuelve la sección en la que está el usuario: la última cuyo borde superior
 * ya cruzó una línea al 35 % de la pantalla. Al final de la página, siempre la última.
 */
function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: SectionId | null = null;
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atBottom ? SECTION_IDS[SECTION_IDS.length - 1] : current);
    };

    // requestAnimationFrame: como mucho un cálculo por cuadro, aunque el scroll dispare muchos eventos.
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}

export function PortfolioNav({
  language,
  setLanguage,
  t,
}: {
  language: Language;
  setLanguage: (language: Language) => void;
  t: PortfolioContent;
}) {
  const links: { id: SectionId; label: string }[] = [
    { id: 'about', label: t.nav.about },
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    { id: 'experience', label: t.nav.experience },
    { id: 'contact', label: t.nav.contact },
  ];
  const active = useActiveSection();
  const mobileRowRef = useRef<HTMLDivElement>(null);

  // En móvil, desliza la fila de botones para que el activo quede a la vista.
  useEffect(() => {
    const row = mobileRowRef.current;
    const chip = active ? row?.querySelector<HTMLElement>(`[data-section="${active}"]`) : null;
    if (!row || !chip) return;
    row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <nav className="fixed inset-x-0 top-0 z-40 border-b border-[var(--line-soft)] bg-[var(--nav-bg)] shadow-[var(--shadow-soft)] md:backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-4 md:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[var(--accent-soft)] shadow-sm">
            <Image
              src="/profile.jpg"
              alt={t.photoAlt}
              fill
              className="object-cover"
              sizes="48px"
              priority
            />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
              {t.kickers.portfolio}
            </p>
            <h1 className="font-display text-lg text-[var(--text-main)]">Johan Sebastian Triana Bonilla</h1>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-soft)] lg:flex">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? 'location' : undefined}
                className={`relative py-1 transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[var(--accent)] after:transition-transform after:duration-300 ${
                  active === link.id
                    ? 'text-[var(--accent)] after:scale-x-100'
                    : 'after:scale-x-0 hover:text-[var(--text-main)]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle labels={t.theme} />
            <LanguageToggle language={language} setLanguage={setLanguage} label={t.languageSwitch.label} />
          </div>
        </div>
      </div>

      <div
        ref={mobileRowRef}
        className="relative mx-auto flex max-w-7xl gap-3 overflow-x-auto px-6 pb-4 text-sm text-[var(--text-soft)] md:px-8 lg:hidden"
      >
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            data-section={link.id}
            aria-current={active === link.id ? 'location' : undefined}
            className={`shrink-0 rounded-full border px-4 py-2 transition ${
              active === link.id
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--text-inverse)]'
                : 'border-[var(--line-soft)] hover:text-[var(--text-main)]'
            }`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

/** Pinta `highlight` (si aparece dentro de `text`) con el degradado turquesa → coral. */
function HighlightedTitle({ text, highlight }: { text: string; highlight: string }) {
  const index = text.indexOf(highlight);
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <span className="text-gradient">{highlight}</span>
      {text.slice(index + highlight.length)}
    </>
  );
}

/** Tarjeta decorativa tipo editor de código con un resumen del perfil. */
function CodeCard({ card }: { card: PortfolioContent['hero']['codeCard'] }) {
  return (
    <div aria-hidden className="code-card float-slow w-[20rem] rounded-2xl font-mono text-[12px] leading-6 sm:w-[22rem] sm:text-[12.5px]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff8a73]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#f5c46b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#5fb3bc]" />
        <span className="ml-2 text-[11px] text-white/50">{card.file}</span>
      </div>
      <pre className="overflow-hidden px-4 py-3 whitespace-pre-wrap">
        <span className="text-[#ff9b85]">const</span> <span className="text-white">{card.variable}</span> = {'{'}
        {'\n'}
        {card.fields.map(([key, value]) => (
          <span key={key}>
            {'  '}
            <span className="text-[#8fd0d7]">{key}</span>:{' '}
            <span className={value.startsWith('"') || value.startsWith('[') ? 'text-[#f5c9a8]' : 'text-[#7fd4a8]'}>
              {value}
            </span>
            ,{'\n'}
          </span>
        ))}
        {'}'};
      </pre>
    </div>
  );
}

export function HeroSection({ t }: { t: PortfolioContent }) {
  return (
    <>
      <div className="hero-mesh relative overflow-hidden border-b border-[var(--line-soft)] px-6 py-14 md:px-8 md:py-20">
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          {/* Texto */}
          <div className="text-center lg:text-left">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.38em] text-[var(--accent)]">
              {t.hero.eyebrow}
            </p>
            <div className="mb-6 inline-block rounded-full border border-[var(--accent-soft)] bg-[var(--chip-bg)] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--chip-text)] md:text-xs md:tracking-[0.3em]">
              {t.hero.kicker}
            </div>
            <h2 className="break-words text-[2.1rem] font-display font-bold uppercase leading-[0.98] tracking-[-0.04em] text-[var(--text-main)] sm:text-5xl xl:text-[4.4rem]">
              <HighlightedTitle text={t.hero.title} highlight={t.hero.titleHighlight} />
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-medium text-[var(--text-main)] md:text-[1.3rem] lg:mx-0">
              {t.hero.lead}
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[var(--text-soft)] md:text-[1.02rem] lg:mx-0">
              {t.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                className="rounded-md bg-[var(--warm)] px-8 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--warm-text)] shadow-[0_12px_28px_color-mix(in_srgb,var(--warm)_35%,transparent)] transition hover:-translate-y-0.5 hover:bg-[var(--warm-hover)]"
                href="#projects"
              >
                {t.hero.projectsCta}
              </a>
              <a
                className="rounded-md border border-[var(--line-strong)] bg-[var(--bg-panel-strong)] px-8 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--text-main)] transition hover:border-[var(--accent-soft)]"
                href={t.hero.resumeHref}
                target="_blank"
                rel="noreferrer"
              >
                {t.hero.resumeCta}
              </a>
            </div>
          </div>

          {/* Foto + etiqueta + tarjeta de código */}
          <div className="relative mx-auto w-full max-w-[19rem] pb-36 sm:max-w-[21rem] lg:mr-0 lg:pb-20">
            <div className="rounded-[2.2rem] bg-[linear-gradient(140deg,var(--accent),var(--warm))] p-[3px] shadow-[var(--shadow-strong)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.05rem] bg-[var(--bg-panel)]">
                <Image
                  src="/profile.jpg"
                  alt={t.photoAlt}
                  fill
                  priority
                  sizes="(min-width: 640px) 336px, 304px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute -right-3 top-6 flex items-center gap-2 rounded-full border border-[var(--line-soft)] bg-[var(--bg-panel-strong)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-main)] shadow-[var(--shadow-soft)] sm:-right-8">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--warm)] opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--warm)]" />
              </span>
              {t.profile.availability}
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 lg:-left-40 lg:bottom-0 lg:translate-x-0">
              <CodeCard card={t.hero.codeCard} />
            </div>
          </div>
        </div>
      </div>

      {/* Banda de números */}
      <div className="mx-auto mt-10 max-w-7xl px-6 md:px-8">
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.stats.map((stat, index) => (
            <div
              key={stat.label}
              data-reveal
              style={revealDelay(index)}
              className="glow-card flex flex-col-reverse justify-end rounded-[1.5rem] border border-[var(--line-soft)] bg-[var(--bg-panel-strong)] p-5 text-center shadow-[var(--shadow-soft)] md:p-6"
            >
              <dt className="mt-3 text-[11px] font-semibold uppercase leading-5 tracking-[0.16em] text-[var(--text-soft)] md:text-xs">
                {stat.label}
              </dt>
              <dd className="text-gradient font-display font-bold leading-none tracking-[-0.04em] text-[2.6rem] md:text-6xl">
                <CountUp value={stat.value} />
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}

export function AboutSection({ t }: { t: PortfolioContent }) {
  return (
    <section id="about" className="relative mt-6 overflow-hidden bg-[linear-gradient(135deg,var(--section-dark-start)_0%,var(--section-dark-mid)_55%,var(--section-dark-end)_100%)] py-18">
      <div className="absolute inset-0 opacity-100">
        <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-[var(--section-glow-primary)] blur-3xl max-md:hidden" />
        <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-[var(--section-glow-secondary)] blur-3xl max-md:hidden" />
        <div className="absolute inset-0 [background-image:var(--section-overlay)]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 md:px-8 lg:pl-20 xl:pl-24">
        <div data-reveal className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--dark-kicker)]">
              {t.about.title}
            </p>
            <h2 className="mt-4 font-display text-5xl leading-[1.02] text-[var(--dark-heading)] [text-shadow:0_10px_30px_rgba(0,0,0,0.24)] md:text-7xl">
              {t.about.headline}
            </h2>
          </div>

          <div className="max-w-3xl">
            <p className="text-lg leading-9 text-[var(--dark-body)] md:text-[1.35rem]">
              {t.about.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection({
  language,
  t,
}: {
  language: Language;
  t: PortfolioContent;
}) {
  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-12 md:px-8">
      <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
            {t.kickers.projects}
          </p>
          <h2 className="mt-3 font-display text-4xl text-[var(--text-main)] md:text-5xl">
            {t.projects.title}
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-[var(--text-soft)] md:text-[0.97rem]">{t.projects.subtitle}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} language={language} t={t} />
        ))}
      </div>
    </section>
  );
}

export const buttonClass =
  'rounded-full border border-[var(--line-strong)] bg-[var(--bg-panel-strong)] px-4 py-2 text-sm font-semibold text-[var(--text-main)] transition hover:border-[var(--accent-soft)] hover:bg-[var(--chip-bg)]';

/** Muestra un texto; si empieza por '[' lo resalta como pendiente de completar. */
export function PendingText({ text }: { text: string }) {
  const index = text.indexOf('[');
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-md border border-dashed border-[var(--accent)] bg-transparent px-1.5 text-[var(--accent)]">
        {text.slice(index)}
      </mark>
    </>
  );
}

/** Dibujo sencillo según el tipo de proyecto (decorativo). */
function CoverMotif({ motif }: { motif: Project['cover']['motif'] }) {
  const line = { stroke: 'rgba(255,255,255,0.55)', strokeWidth: 2, fill: 'none', strokeLinecap: 'round' as const };
  const soft = 'rgba(255,255,255,0.14)';
  switch (motif) {
    case 'shop': // catálogo de productos + carrito
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full">
          {[0, 1, 2].map((col) =>
            [0, 1].map((row) => (
              <g key={`${col}-${row}`} transform={`translate(${col * 34 + 4} ${row * 40 + 4})`}>
                <rect width="28" height="34" rx="5" fill={soft} />
                <rect x="5" y="5" width="18" height="13" rx="3" fill="rgba(255,255,255,0.22)" />
                <rect x="5" y="22" width="12" height="3" rx="1.5" fill="rgba(255,255,255,0.45)" />
                <rect x="5" y="27" width="8" height="3" rx="1.5" className="tone-bg" />
              </g>
            )),
          )}
        </svg>
      );
    case 'realtime': // campana con ondas + avisos
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full">
          <g className="tone">
            <path d="M40 58 V40 a14 14 0 0 1 28 0 V58 l5 6 H35 Z" fill="currentColor" />
            <circle cx="54" cy="70" r="4" fill="currentColor" />
          </g>
          <path d="M80 30 a22 22 0 0 1 0 32" {...line} />
          <path d="M90 22 a34 34 0 0 1 0 48" {...line} opacity="0.5" />
          <path d="M28 30 a22 22 0 0 0 0 32" {...line} />
          <path d="M18 22 a34 34 0 0 0 0 48" {...line} opacity="0.5" />
        </svg>
      );
    case 'dashboard': // barras + línea de ventas
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full">
          {[30, 48, 38, 62, 54, 76].map((h, i) => (
            <rect key={i} x={6 + i * 19} y={84 - h} width="12" height={h} rx="3" fill={i === 5 ? undefined : soft} className={i === 5 ? 'tone-bg' : undefined} />
          ))}
          <polyline points="12,52 31,40 50,46 69,26 88,32 107,12" {...line} />
        </svg>
      );
    case 'ai': // grafo de vectores conectados
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full">
          {[
            [20, 20, 60, 45], [20, 70, 60, 45], [60, 45, 100, 18], [60, 45, 100, 72], [100, 18, 100, 72], [20, 20, 20, 70],
          ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          ))}
          {[[20, 20], [20, 70], [100, 18], [100, 72]].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill="rgba(255,255,255,0.3)" />
          ))}
          <circle cx="60" cy="45" r="11" fill="currentColor" className="tone" />
        </svg>
      );
  }
}

/** Portada generada con código: ventana estilizada con el dato clave del proyecto. */
function ProjectCover({ project, language, large }: { project: Project; language: Language; large?: boolean }) {
  const { tone, motif, metric } = project.cover;
  return (
    <div aria-hidden data-tone={tone} className="project-cover @container absolute inset-0 flex items-center justify-center p-5 @md:p-8">
      <div className={`relative w-full rounded-xl border border-white/15 ${large ? 'max-w-lg' : 'max-w-md'} bg-black/25 shadow-[0_20px_40px_rgba(0,0,0,0.35)]`}>
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="ml-2 truncate font-mono text-[10px] text-white/55">{project.id}</span>
        </div>
        <div className={`flex items-center gap-4 ${large ? 'p-6 lg:p-8' : 'p-4 @md:p-5'}`}>
          <div className="min-w-0 flex-1">
            <p className={`truncate font-display font-bold leading-none tracking-[-0.04em] ${large ? 'text-5xl lg:text-7xl' : 'text-[2rem] @sm:text-[2.6rem]'}`}>
              {metric.value}
            </p>
            <p className="mt-2 text-[10px] font-semibold uppercase leading-4 tracking-[0.16em] text-white/70 @sm:text-[11px]">
              {metric.label[language]}
            </p>
          </div>
          <div className={`shrink-0 ${large ? 'h-24 w-32 lg:h-32 lg:w-44' : 'h-16 w-24 @sm:h-20 @sm:w-28'}`}>
            <CoverMotif motif={motif} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  language,
  t,
}: {
  project: Project;
  index: number;
  language: Language;
  t: PortfolioContent;
}) {
  const title = project.title[language];
  const featured = Boolean(project.featured);

  return (
    <article
      data-reveal
      style={revealDelay(featured ? 0 : index % 3)}
      className={`glow-card flex flex-col overflow-hidden rounded-[2rem] border bg-[var(--bg-panel-strong)] shadow-[var(--shadow-soft)] hover:-translate-y-1 ${
        featured
          ? 'border-[var(--accent-soft)] md:col-span-2 lg:col-span-3 lg:flex-row'
          : 'border-[var(--line-soft)] md:last:col-span-2 lg:last:col-span-1'
      }`}
    >
      <div
        className={`relative aspect-[16/9] shrink-0 overflow-hidden border-[var(--line-soft)] ${
          featured ? 'border-b lg:aspect-auto lg:w-[45%] lg:border-b-0 lg:border-r' : 'border-b'
        }`}
      >
        {project.image ? (
          // La destacada es una columna alta en escritorio: la captura va completa sobre el degradado, sin recortarla.
          <div
            data-tone={project.cover.tone}
            className={`absolute inset-0 ${featured ? 'project-cover flex items-center lg:p-7' : ''}`}
          >
            <div
              className={`relative h-full w-full ${
                featured ? 'lg:aspect-[15/8] lg:h-auto lg:overflow-hidden lg:rounded-xl lg:shadow-[0_20px_40px_rgba(0,0,0,0.35)]' : ''
              }`}
            >
              <Image
                src={project.image}
                alt={title}
                fill
                sizes={featured ? '(min-width: 1024px) 560px, 100vw' : '(min-width: 1024px) 400px, 100vw'}
                className="object-cover"
              />
            </div>
          </div>
        ) : (
          <ProjectCover project={project} language={language} large={featured} />
        )}
      </div>

      <div className={`flex flex-1 flex-col ${featured ? 'p-7 lg:p-10' : 'p-7'}`}>
        <div className="flex flex-wrap gap-2">
          {featured && (
            <span className="rounded-full bg-[var(--warm)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--warm-text)]">
              ★ {t.projects.featuredLabel}
            </span>
          )}
          <span className="rounded-full border border-[var(--accent-soft)] bg-[var(--chip-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--chip-text)]">
            {project.kind[language]} · {project.year}
          </span>
        </div>
        <p className="mt-4 text-sm uppercase tracking-[0.28em] text-[var(--secondary)]">
          {project.subtitle[language]}
        </p>
        <h3 className="mt-3 font-display text-3xl text-[var(--text-main)]">{title}</h3>

        <dl className="mt-5 space-y-4">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
              {t.projects.problemLabel}
            </dt>
            <dd className="mt-1 text-base leading-7 text-[var(--text-soft)]">
              {project.problem[language]}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
              {t.projects.roleLabel}
            </dt>
            <dd className="mt-1 text-base leading-7 text-[var(--text-soft)]">
              <PendingText text={project.role[language]} />
            </dd>
          </div>
          {project.highlights && project.highlights.length > 0 && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                {t.projects.highlightsLabel}
              </dt>
              <dd className="mt-2">
                <ul className={featured ? 'grid gap-x-8 gap-y-2 lg:grid-cols-2' : 'space-y-2'}>
                  {project.highlights.map((highlight) => (
                    <li key={highlight.es} className="flex gap-3 text-base leading-7 text-[var(--text-soft)]">
                      <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--warm)]" />
                      <span>{highlight[language]}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>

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

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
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
          {caseStudies[project.id] && (
            <Link
              href={`/proyectos/${project.id}`}
              className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--text-inverse)] transition hover:bg-[var(--accent-hover)]"
            >
              {t.projects.caseStudyCta} →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export function SkillsSection({
  language,
  t,
}: {
  language: Language;
  t: PortfolioContent;
}) {
  return (
    <section id="skills" className="section-band relative mt-6">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
      <div data-reveal className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--secondary)]">
          {t.kickers.skills}
        </p>
        <h2 className="mt-3 font-display text-4xl text-[var(--text-main)] md:text-5xl">{t.skills.title}</h2>
        <p className="mt-3 max-w-2xl text-[var(--text-soft)]">{t.skills.subtitle}</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {skillGroups.map((group, index) => (
          <article
            key={group.label.es}
            data-reveal
            style={revealDelay(index % 3)}
            className="glow-card rounded-[1.75rem] border border-[var(--line-soft)] bg-[var(--bg-panel-strong)] p-5 shadow-[var(--shadow-soft)]"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-semibold text-[var(--text-main)]">{group.label[language]}</h3>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--bg-soft-strong)] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[var(--text-soft)]">
                {group.items.length}{' '}
                {group.items.length === 1 ? t.skills.count.one : t.skills.count.other}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.1rem] border border-[var(--line-soft)] bg-[var(--bg-soft)] px-3 py-3 transition hover:-translate-y-0.5 hover:border-[var(--accent-soft)] hover:bg-[var(--bg-panel-strong)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 scale-[0.82]">
                      <SkillIcon label={item} />
                    </div>
                    <div>
                      <p className="text-[0.95rem] font-semibold leading-5 text-[var(--text-main)]">{item}</p>
                      <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-soft)]">
                        {group.label[language]}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}

export function ExperienceSection({ t }: { t: PortfolioContent }) {
  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-6 py-12 md:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
        <div data-reveal className="rounded-[2rem] border border-[var(--line-soft)] bg-[var(--bg-panel-strong)] p-7 shadow-[var(--shadow-soft)]">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
            {t.kickers.experience}
          </p>
          <h2 className="mt-3 font-display text-4xl text-[var(--text-main)]">{t.experience.title}</h2>
          {/* Línea de tiempo: una línea vertical en degradado con un punto por experiencia. */}
          <ol className="relative mt-8 space-y-6">
            <span
              aria-hidden
              className="absolute bottom-3 left-[7px] top-3 w-0.5 rounded-full bg-[linear-gradient(180deg,var(--warm),var(--accent)_45%,var(--line-strong))]"
            />
            {t.experience.items.map((item, index) => (
              <li key={item.title} className="relative pl-9">
                <span
                  aria-hidden
                  className={`absolute left-0 top-6 h-4 w-4 rounded-full border-[3px] border-[var(--bg-panel)] ${
                    index === 0
                      ? 'bg-[var(--warm)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--warm)_25%,transparent)]'
                      : 'bg-[var(--accent)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_20%,transparent)]'
                  }`}
                />
                <div className="glow-card rounded-[1.5rem] border border-[var(--line-soft)] bg-[var(--bg-soft)] p-5 md:p-6">
                  <span className="inline-block rounded-full border border-[var(--accent-soft)] bg-[var(--chip-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--chip-text)]">
                    {item.period}
                  </span>
                  <h3 className="mt-3 font-display text-xl text-[var(--text-main)]">{item.title}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[var(--secondary)]">{item.role}</p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-7 text-[var(--text-soft)]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div
          data-reveal
          style={revealDelay(1)}
          className="rounded-[2rem] border border-[var(--line-soft)] bg-[var(--bg-panel-strong)] p-7 shadow-[var(--shadow-soft)]"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--secondary)]">
            {t.kickers.education}
          </p>
          <h2 className="mt-3 font-display text-4xl text-[var(--text-main)]">{t.education.title}</h2>
          <div className="mt-6 space-y-4">
            {t.education.items.map((item, index) => (
              <div
                key={item}
                className="glow-card rounded-[1.4rem] border border-[var(--line-soft)] bg-[var(--bg-soft)] p-5 text-[var(--text-main)]"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--text-soft)]">0{index + 1}</p>
                <p className="mt-2 leading-7">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactFooter({ t }: { t: PortfolioContent }) {
  return (
    <section id="contact" className="relative mt-14 bg-[linear-gradient(135deg,var(--section-dark-start)_0%,var(--section-dark-mid)_55%,var(--section-dark-end)_100%)] text-[var(--text-inverse)]">
      <div className="absolute inset-0 opacity-100">
        <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-[var(--section-glow-primary)] blur-3xl max-md:hidden" />
        <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-[var(--section-glow-secondary)] blur-3xl max-md:hidden" />
        <div className="absolute inset-0 [background-image:var(--section-overlay)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-20">
        <div data-reveal className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--dark-kicker)]">
              {t.kickers.contact}
            </p>
            <h2 className="mt-3 font-display text-5xl text-[var(--dark-heading)] [text-shadow:0_10px_30px_rgba(0,0,0,0.24)] md:text-6xl">
              {t.contact.title}
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-9 text-[var(--dark-body)]">
              {t.contact.text}
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--dark-muted)]">
                {t.kickers.email}
              </p>
              <a
                href="mailto:johyant1238.7@gmail.com"
                className="mt-2 inline-block text-2xl font-semibold text-[var(--dark-heading)] transition hover:text-[var(--dark-kicker)]"
              >
                johyant1238.7@gmail.com
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--text-inverse)] transition hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
                href="mailto:johyant1238.7@gmail.com"
              >
                {t.contact.email}
              </a>
              <a
                className="rounded-full border border-[var(--footer-line)] px-5 py-3 text-sm font-semibold text-[var(--dark-heading)] transition hover:bg-[rgba(247,243,238,0.08)]"
                href="https://github.com/JohanTrianaBonilla"
                target="_blank"
                rel="noreferrer"
              >
                {t.contact.github}
              </a>
              <a
                className="rounded-full border border-[var(--footer-line)] px-5 py-3 text-sm font-semibold text-[var(--dark-heading)] transition hover:bg-[rgba(247,243,238,0.08)]"
                href="https://www.linkedin.com/in/johan-triana-bonilla"
                target="_blank"
                rel="noreferrer"
              >
                {t.contact.linkedin}
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-14 border-t border-[var(--footer-line)] pt-6 text-center text-sm text-[var(--footer-muted)]">
          {'\u00A9'} {new Date().getFullYear()} Johan Sebastian Triana Bonilla · {t.footer}
        </footer>
      </div>
    </section>
  );
}

export { content };

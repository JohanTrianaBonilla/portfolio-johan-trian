import { socialLinks } from '../_data/portfolio-content';

type SocialLinkId = (typeof socialLinks)[number]['id'];

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M5 7l7 6 7-6" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12 .7a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.3-3.2-.1-.3-.6-1.6.1-3.2 0 0 1.1-.4 3.4 1.2a11.7 11.7 0 016.2 0c2.4-1.6 3.4-1.2 3.4-1.2.7 1.6.3 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2.1v3.1c0 .3.2.7.8.6A12 12 0 0012 .7z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M5.5 8.3A1.9 1.9 0 105.5 4.5a1.9 1.9 0 000 3.8zM3.9 9.8h3.2V20H3.9zM9 9.8h3.1v1.4h.1c.4-.8 1.5-1.7 3.2-1.7 3.4 0 4 2.2 4 5.1V20h-3.2v-4.8c0-1.1 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5V20H9z" />
    </svg>
  );
}

export function SocialIcon({ id }: { id: SocialLinkId }) {
  if (id === 'email') {
    return <MailIcon />;
  }

  if (id === 'github') {
    return <GitHubIcon />;
  }

  return <LinkedInIcon />;
}

type IconTone = 'sage' | 'accent' | 'neutral';

const toneClass: Record<IconTone, string> = {
  sage: 'from-[var(--icon-200)] to-[var(--sage-soft)] text-[var(--sage)]',
  accent: 'from-[var(--accent-soft)] to-[var(--icon-100)] text-[var(--accent)]',
  neutral: 'from-[var(--icon-300)] to-[var(--icon-100)] text-[var(--text-main)]',
};

const svgProps = {
  viewBox: '0 0 48 48',
  className: 'h-9 w-9',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

/**
 * Íconos de las skills, por nombre exacto (el mismo de `skillGroups` en portfolio-content.ts).
 * Para una skill nueva, agrega aquí su entrada; si no tiene, se usa el hexágono genérico.
 * Son dibujos simples de línea (no logos oficiales) y usan variables CSS: funcionan en claro y oscuro.
 */
const skillIcons: Record<string, { tone: IconTone; icon: React.ReactNode }> = {
  Python: {
    tone: 'sage',
    icon: (
      <svg {...svgProps}>
        <path d="M16 12h10a5 5 0 015 5v4H17a5 5 0 01-5-5 4 4 0 014-4z" />
        <path d="M32 36H22a5 5 0 01-5-5v-4h14a5 5 0 015 5 4 4 0 01-4 4z" />
        <circle cx="20" cy="17" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="28" cy="31" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  TypeScript: {
    tone: 'accent',
    icon: (
      <svg {...svgProps}>
        <rect x="9" y="9" width="30" height="30" rx="6" />
        <path d="M15 22h10M20 22v11" />
        <path d="M34 23.5c-.8-1-2-1.5-3.3-1.5-1.8 0-3.2 1-3.2 2.6 0 3.6 6.8 2.2 6.8 5.9 0 1.6-1.5 2.8-3.5 2.8-1.4 0-2.7-.6-3.5-1.6" />
      </svg>
    ),
  },
  FastAPI: {
    tone: 'sage',
    icon: (
      <svg {...svgProps}>
        <circle cx="24" cy="24" r="15" />
        <path d="M26 12l-8 14h7l-3 10 9-15h-7l2-9z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  PostgreSQL: {
    tone: 'neutral',
    icon: (
      <svg {...svgProps}>
        <ellipse cx="24" cy="14" rx="11" ry="4.5" />
        <path d="M13 14v10c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V14" />
        <path d="M13 24v10c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V24" />
      </svg>
    ),
  },
  React: {
    tone: 'sage',
    icon: (
      <svg {...svgProps}>
        <circle cx="24" cy="24" r="3.2" fill="currentColor" stroke="none" />
        <ellipse cx="24" cy="24" rx="15" ry="6.5" />
        <ellipse cx="24" cy="24" rx="15" ry="6.5" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="15" ry="6.5" transform="rotate(-60 24 24)" />
      </svg>
    ),
  },
  'Tailwind CSS': {
    tone: 'accent',
    icon: (
      <svg {...svgProps}>
        <path d="M10 22c2.5-6 6-8.5 10.5-7.5 3 .7 4 3.2 6.5 4 3.2 1 6.5-.3 11-4.5-2.5 6-6 8.5-10.5 7.5-3-.7-4-3.2-6.5-4-3.2-1-6.5.3-11 4.5z" />
        <path d="M10 33c2.5-6 6-8.5 10.5-7.5 3 .7 4 3.2 6.5 4 3.2 1 6.5-.3 11-4.5-2.5 6-6 8.5-10.5 7.5-3-.7-4-3.2-6.5-4-3.2-1-6.5.3-11 4.5z" />
      </svg>
    ),
  },
  Docker: {
    tone: 'sage',
    icon: (
      <svg {...svgProps}>
        <path d="M14 18h5v5h-5zM20 18h5v5h-5zM26 18h5v5h-5zM20 12h5v5h-5z" strokeWidth={1.6} />
        <path d="M7 25h30c1.5 0 2.6-1.4 4-1.6-.2 1.5-1 2.6-2.3 3C36.5 33 31 37 22 37c-8 0-13-4.5-15-12z" />
      </svg>
    ),
  },
  'Git / GitHub': {
    tone: 'neutral',
    icon: (
      <span className="scale-125">
        <GitHubIcon />
      </span>
    ),
  },
  'Qdrant · RAG · LLMs': {
    tone: 'accent',
    icon: (
      <svg {...svgProps}>
        <path d="M22 8c1 7.5 3.5 10 11 11-7.5 1-10 3.5-11 11-1-7.5-3.5-10-11-11 7.5-1 10-3.5 11-11z" />
        <path d="M35 28c.5 3.2 1.8 4.5 5 5-3.2.5-4.5 1.8-5 5-.5-3.2-1.8-4.5-5-5 3.2-.5 4.5-1.8 5-5z" />
      </svg>
    ),
  },
};

const fallbackIcon = (
  <svg {...svgProps}>
    <path d="M24 9l12 7v16l-12 7-12-7V16l12-7z" />
    <path d="M24 16l5 3v6l-5 3-5-3v-6l5-3z" />
  </svg>
);

export function SkillIcon({ label }: { label: string }) {
  const entry = skillIcons[label];
  const tone = toneClass[entry?.tone ?? 'accent'];

  return (
    <div
      className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--line-soft)] bg-gradient-to-br shadow-inner ${tone}`}
    >
      {entry?.icon ?? fallbackIcon}
    </div>
  );
}

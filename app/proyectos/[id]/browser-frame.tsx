import type { ReactNode } from 'react';

/** Ventana de navegador sobre un degradado de la paleta. `aside` queda sobre el degradado (p. ej. las flechas). */
export function BrowserFrame({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <div
      className={`relative rounded-[1.5rem] p-3 sm:p-6 ${aside ? 'md:px-20 md:py-10' : 'md:p-10'}`}
      style={{
        background:
          // El tono claro del centro evita que turquesa y coral se mezclen en gris.
          'linear-gradient(135deg, color-mix(in srgb, var(--accent) 60%, var(--bg-panel)), var(--bg-panel) 50%, color-mix(in srgb, var(--warm) 60%, var(--bg-panel)))',
      }}
    >
      <div className="overflow-hidden rounded-xl border border-[var(--line-soft)] bg-[var(--bg-panel-strong)] shadow-[var(--shadow-soft)]">
        <div className="flex items-center gap-1.5 border-b border-[var(--line-soft)] px-4 py-2.5">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[var(--warm)]" />
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[var(--line-strong)]" />
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          <span className="ml-3 truncate text-xs font-medium text-[var(--text-soft)]">{title}</span>
        </div>
        {children}
      </div>
      {aside}
    </div>
  );
}

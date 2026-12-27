'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

import type { CaseStudy } from '../../_data/case-studies';
import type { Language } from '../../_data/portfolio-content';

/** Capturas en cuadrícula. Al hacer clic se amplían en un <dialog> (se cierra con Esc, el botón o el fondo). */
export function ScreenshotGallery({
  screenshots,
  language,
  labels,
}: {
  screenshots: NonNullable<CaseStudy['screenshots']>;
  language: Language;
  labels: { enlarge: string; close: string };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const current = screenshots[selected];

  return (
    <>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {screenshots.map((shot, index) => (
          <figure key={shot.src}>
            <button
              type="button"
              aria-label={`${labels.enlarge}: ${shot.caption[language]}`}
              onClick={() => {
                setSelected(index);
                dialogRef.current?.showModal();
              }}
              className="relative block aspect-[21/10] w-full cursor-zoom-in overflow-hidden rounded-[1.25rem] border border-[var(--line-soft)] transition hover:border-[var(--accent)]"
            >
              <Image
                src={shot.src}
                alt=""
                fill
                sizes="(min-width: 768px) 480px, 100vw"
                className="object-cover object-top"
              />
            </button>
            <figcaption className="mt-2 text-sm text-[var(--text-soft)]">{shot.caption[language]}</figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={current.caption[language]}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[min(1200px,94vw)] max-w-none rounded-[1.25rem] border border-[var(--line-soft)] bg-[var(--bg-panel-strong)] p-0 text-[var(--text-main)] backdrop:bg-black/70"
      >
        <div className="p-3 md:p-4">
          <Image
            src={current.src}
            alt={current.caption[language]}
            width={current.width}
            height={current.height}
            sizes="94vw"
            className="h-auto w-full rounded-xl"
          />
          <div className="mt-3 flex items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-soft)]">{current.caption[language]}</p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="shrink-0 rounded-full border border-[var(--line-strong)] px-4 py-2 text-sm font-medium transition hover:border-[var(--accent)]"
            >
              {labels.close}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

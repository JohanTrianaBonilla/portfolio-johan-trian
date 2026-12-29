'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

import type { CaseStudy } from '../../_data/case-studies';
import type { Language } from '../../_data/portfolio-content';
import { BrowserFrame } from './browser-frame';

const arrowClass =
  'flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--bg-panel-strong)] text-2xl leading-none text-[var(--text-main)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]';

/** Distancia mínima (px) para contar un gesto como deslizamiento. */
const swipeDistance = 40;

/**
 * Carrusel de capturas: flechas, miniaturas, teclado (← →) y deslizar en el celular.
 * Al hacer clic se amplía en un <dialog>, donde también se puede navegar.
 * Las pestañas solo aparecen si las capturas tienen más de un `group`; las flechas recorren todos los grupos.
 */
export function ScreenshotGallery({
  screenshots,
  title,
  language,
  labels,
}: {
  screenshots: NonNullable<CaseStudy['screenshots']>;
  title: string;
  language: Language;
  labels: { enlarge: string; close: string; previous: string; next: string };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const [selected, setSelected] = useState(0);

  const current = screenshots[selected];
  const caption = current.caption[language];
  const groups = screenshots.filter(
    (shot, index) => shot.group && screenshots.findIndex((other) => other.group?.es === shot.group?.es) === index,
  );
  const visible = screenshots.filter((shot) => shot.group?.es === current.group?.es);
  const move = (step: number) =>
    setSelected((index) => (index + step + screenshots.length) % screenshots.length);

  const arrow = (step: 1 | -1, className = '') => (
    <button
      type="button"
      aria-label={step === 1 ? labels.next : labels.previous}
      onClick={() => move(step)}
      className={`${arrowClass} ${className}`}
    >
      <span aria-hidden className="-mt-1">
        {step === 1 ? '›' : '‹'}
      </span>
    </button>
  );
  const hasMany = screenshots.length > 1;
  // Marco de 21:10, o más ancho si todas las capturas lo son: así no se recortan por los lados.
  const frame = { aspectRatio: Math.max(2.1, Math.min(...screenshots.map((shot) => shot.width / shot.height))) };

  return (
    <div
      className="mt-5"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') move(1);
        else if (event.key === 'ArrowLeft') move(-1);
        else return;
        event.preventDefault();
      }}
    >
      {groups.length > 1 && (
        <div className="mb-5 flex flex-wrap gap-2">
          {groups.map((shot) => {
            const active = shot.group!.es === current.group?.es;
            return (
              <button
                key={shot.group!.es}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(screenshots.indexOf(shot))}
                className={`cursor-pointer rounded-full border px-5 py-2 text-sm font-semibold transition ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--chip-bg)] text-[var(--chip-text)]'
                    : 'border-[var(--line-soft)] text-[var(--text-soft)] hover:border-[var(--accent)]'
                }`}
              >
                {shot.group![language]}
              </button>
            );
          })}
        </div>
      )}

      <BrowserFrame
        title={title}
        aside={
          hasMany && (
            <div className="hidden md:block">
              {arrow(-1, 'absolute left-[1.125rem] top-1/2 -translate-y-1/2')}
              {arrow(1, 'absolute right-[1.125rem] top-1/2 -translate-y-1/2')}
            </div>
          )
        }
      >
        <button
          type="button"
          aria-label={`${labels.enlarge}: ${caption}`}
          onTouchStart={(event) => {
            swiped.current = false;
            touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
          }}
          onTouchEnd={(event) => {
            if (!touchStart.current) return;
            const x = event.changedTouches[0].clientX - touchStart.current.x;
            const y = event.changedTouches[0].clientY - touchStart.current.y;
            touchStart.current = null;
            if (Math.abs(x) < swipeDistance || Math.abs(x) < Math.abs(y)) return;
            swiped.current = true;
            move(x < 0 ? 1 : -1);
          }}
          onClick={() => {
            // Deslizar no debe abrir la imagen ampliada.
            if (swiped.current) swiped.current = false;
            else dialogRef.current?.showModal();
          }}
          className="block w-full cursor-zoom-in touch-pan-y overflow-hidden"
        >
          <span
            className="flex motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out"
            style={{ transform: `translateX(-${selected * 100}%)` }}
          >
            {screenshots.map((shot, index) => (
              <span key={shot.src} style={frame} className="relative block w-full shrink-0">
                <Image
                  src={shot.src}
                  alt=""
                  fill
                  // Las vecinas se cargan antes para que no aparezcan en blanco al avanzar.
                  loading={Math.abs(index - selected) <= 1 ? 'eager' : 'lazy'}
                  sizes="(min-width: 1024px) 780px, 100vw"
                  className="object-cover object-top"
                />
              </span>
            ))}
          </span>
        </button>
      </BrowserFrame>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <p aria-live="polite" className="font-medium text-[var(--text-main)]">
          {caption}
        </p>
        {visible.length > 1 && (
          <span className="shrink-0 text-sm tabular-nums text-[var(--text-soft)]">
            {visible.indexOf(current) + 1} / {visible.length}
          </span>
        )}
      </div>

      {visible.length > 1 && (
        <div className="mt-4 grid grid-cols-3 gap-3 md:gap-4">
          {visible.map((shot) => (
            <button
              key={shot.src}
              type="button"
              aria-label={shot.caption[language]}
              aria-current={shot === current}
              onClick={() => setSelected(screenshots.indexOf(shot))}
              style={frame}
              className={`relative cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                shot === current
                  ? 'border-[var(--accent)]'
                  : 'border-[var(--line-soft)] opacity-60 hover:border-[var(--accent)] hover:opacity-100'
              }`}
            >
              <Image src={shot.src} alt="" fill sizes="(min-width: 768px) 290px, 33vw" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label={caption}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[min(1200px,94vw)] max-w-none rounded-[1.25rem] border border-[var(--line-soft)] bg-[var(--bg-panel-strong)] p-0 text-[var(--text-main)] backdrop:bg-black/70"
      >
        <div className="p-3 md:p-4">
          <Image
            key={current.src}
            src={current.src}
            alt={caption}
            width={current.width}
            height={current.height}
            sizes="94vw"
            className="h-auto max-h-[78vh] w-full rounded-xl object-contain"
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[var(--text-soft)]">{caption}</p>
            <div className="flex items-center gap-2">
              {hasMany && arrow(-1)}
              {hasMany && arrow(1)}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="shrink-0 cursor-pointer rounded-full border border-[var(--line-strong)] px-4 py-2 text-sm font-medium transition hover:border-[var(--accent)]"
              >
                {labels.close}
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}

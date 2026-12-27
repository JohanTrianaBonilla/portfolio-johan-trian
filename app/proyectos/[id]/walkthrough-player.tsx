'use client';

import { useState, useSyncExternalStore } from 'react';

import type { CaseStudy } from '../../_data/case-studies';
import type { Language } from '../../_data/portfolio-content';
import { buttonClass } from '../../_components/portfolio-sections';
import { BrowserFrame } from './browser-frame';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

/**
 * Demostración animada con botón. Arranca sola, salvo si el visitante pidió reducir movimiento:
 * en ese caso ve la imagen fija y decide si reproducirla.
 */
export function WalkthroughPlayer({
  walkthrough,
  title,
  language,
  labels,
}: {
  walkthrough: NonNullable<CaseStudy['walkthrough']>;
  title: string;
  language: Language;
  labels: { play: string; stop: string };
}) {
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  // null: el visitante aún no ha usado el botón y manda su preferencia del sistema.
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reducedMotion;

  return (
    <figure className="mt-5">
      <BrowserFrame title={title}>
        <picture>
          {choice === null && <source media={reducedMotionQuery} srcSet={walkthrough.still} />}
          {/* <img> normal: next/image no optimiza animaciones y aquí se necesita <picture>. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={choice === false ? walkthrough.still : walkthrough.src}
            alt={walkthrough.caption[language]}
            width={walkthrough.width}
            height={walkthrough.height}
            loading="lazy"
            className="h-auto w-full"
          />
        </picture>
      </BrowserFrame>
      <figcaption className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[var(--text-soft)]">
        <button type="button" onClick={() => setChoice(!playing)} className={`${buttonClass} cursor-pointer`}>
          <span aria-hidden>{playing ? '■' : '▶'}</span> {playing ? labels.stop : labels.play}
        </button>
        <span>{walkthrough.caption[language]}</span>
      </figcaption>
    </figure>
  );
}

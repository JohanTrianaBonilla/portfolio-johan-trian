'use client';

import { useEffect, type CSSProperties } from 'react';

/**
 * Anima con un fade-in los elementos marcados con `data-reveal` cuando entran en pantalla.
 * - Lo que ya está visible al cargar se muestra sin animación (evita parpadeos).
 * - Los estilos están en globals.css y solo se aplican si el usuario no pidió "reducir movimiento".
 * - Si JavaScript no carga, nunca se agrega `reveal-ready` y todo se ve normal.
 */
export function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    // Lo que ya está en pantalla se marca visible antes de activar las animaciones.
    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        element.classList.add('is-visible');
      }
    }
    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // solo se anima una vez
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    elements.filter((element) => !element.classList.contains('is-visible')).forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}

/** Retraso escalonado para elementos en grilla: el 1.º sin retraso, el 2.º 90 ms, etc. */
export function revealDelay(index: number): CSSProperties {
  return { '--reveal-delay': `${index * 90}ms` } as CSSProperties;
}

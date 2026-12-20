'use client';

import { useEffect } from 'react';

/**
 * Brillo que sigue al mouse en los elementos con la clase `glow-card`.
 * Un solo listener para toda la página: guarda la posición del puntero en --mx / --my
 * y el CSS pinta el brillo. Solo en dispositivos con mouse (en móvil no hace nada).
 */
export function GlowTracker() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>('.glow-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  return null;
}

import { ImageResponse } from 'next/og';

import { OgCard, ogSize, profilePhoto } from './_components/og-card';
import { site } from './_data/site';

// Imagen que aparece al compartir la página principal.
export const alt = `${site.name} · ${site.jobTitle.es}`;
export const size = ogSize;
export const contentType = 'image/png';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <OgCard
        photo={await profilePhoto()}
        kicker="Portafolio"
        title="Desarrollador Full Stack con IA aplicada"
        subtitle="Ingeniero de Sistemas · Pamplona, Colombia"
        chips={site.stack}
      />
    ),
    size,
  );
}

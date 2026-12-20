import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { site } from '../_data/site';

/** Tamaño estándar de las tarjetas al compartir (LinkedIn, WhatsApp, X…). */
export const ogSize = { width: 1200, height: 630 };

/** La foto de perfil como data URL, para incrustarla en la imagen generada. */
export async function profilePhoto() {
  const data = await readFile(join(process.cwd(), 'public', 'profile.jpg'));
  return `data:image/jpeg;base64,${data.toString('base64')}`;
}

/**
 * Diseño de la tarjeta. Se dibuja con next/og (Satori): solo admite estilos en línea
 * y cada <div> con más de un hijo necesita `display: 'flex'`.
 */
export function OgCard({
  photo,
  kicker,
  title,
  subtitle,
  chips,
}: {
  photo: string;
  kicker: string;
  title: string;
  subtitle: string;
  chips: readonly string[];
}) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        background: 'linear-gradient(135deg, #012b46 0%, #023459 55%, #002c2f 100%)',
        color: '#f3f7fa',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt=""
          width={120}
          height={120}
          style={{ borderRadius: 999, objectFit: 'cover', border: '4px solid #b2d0d5' }}
        />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 22, letterSpacing: 6, color: '#b2d0d5', textTransform: 'uppercase' }}>{kicker}</div>
          <div style={{ fontSize: 34, marginTop: 6, color: 'rgba(243,247,250,0.86)' }}>{site.name}</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
        <div style={{ fontSize: 30, marginTop: 18, color: 'rgba(243,247,250,0.8)' }}>{subtitle}</div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 12 }}>
          {chips.map((chip) => (
            <div
              key={chip}
              style={{
                display: 'flex',
                padding: '10px 20px',
                borderRadius: 999,
                fontSize: 22,
                background: 'rgba(178,208,213,0.14)',
                border: '1px solid rgba(178,208,213,0.35)',
                color: '#d6e9ec',
              }}
            >
              {chip}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 22, color: 'rgba(243,247,250,0.6)' }}>{site.url.replace('https://', '')}</div>
      </div>
    </div>
  );
}

import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Fija la raíz del proyecto: hay otro package-lock.json en la carpeta de usuario
  // y, sin esto, Turbopack resuelve dependencias (p. ej. tailwindcss) desde ahí.
  turbopack: {
    root: path.resolve(__dirname),
  },
  // El proyecto se llamaba "Frutas Rafael": los enlaces ya compartidos siguen funcionando.
  async redirects() {
    return [{ source: '/proyectos/frutas-rafael', destination: '/proyectos/fruitcommerce', permanent: true }];
  },
};

export default nextConfig;

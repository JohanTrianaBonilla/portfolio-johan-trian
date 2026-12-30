# Portafolio de Johan Triana

Portafolio personal bilingüe (ES/EN) hecho con Next.js (App Router), React, TypeScript y Tailwind CSS v4.
Desplegado en Vercel (https://portfolio-johan-trian.vercel.app) y conectado a GitHub: `main` es producción
y cada rama subida genera una URL de vista previa.

## Estructura

- `app/_data/portfolio-content.ts`: **todo el contenido**.
  - `projects`: lista de proyectos (textos en `{ es, en }`; stack, repos, `image`, `demo` y `privateCode` una sola vez).
  - `skillGroups`: skills agrupadas (los contadores se calculan solos).
  - `content.es` / `content.en`: el resto de los textos. Deben tener exactamente las mismas claves
    (hay una comprobación de TypeScript al final del archivo).
  - Un texto que empieza por `[` se muestra resaltado como pendiente de completar.
- `app/_data/case-studies.ts`: casos de estudio (contexto, diagrama de arquitectura, componentes, decisiones,
  aprendizajes, capturas), ligados al proyecto por su `id`. Se publican en `/proyectos/<id>` (`app/proyectos/[id]/`).
- `app/_components/language-context.tsx`: idioma compartido entre páginas y guardado en `localStorage`.
- `app/_components/portfolio-sections.tsx`: secciones y tarjetas (no escribir textos aquí, leerlos de `t`).
- `app/_components/portfolio-icons.tsx`: íconos de skills y redes.
- `app/page.tsx`: estado del idioma; `app/layout.tsx`: metadatos.
- `app/_data/site.ts`: URL de producción, nombre y descripción para SEO. Si cambia el dominio, cambiarlo solo ahí.
- `app/opengraph-image.tsx` y `app/proyectos/[id]/opengraph-image.tsx`: imágenes al compartir (diseño en `_components/og-card.tsx`).
- `public/`: CV (`Hoja_vida_johan_triana.pdf`), foto y capturas (`public/projects/`).

## Comandos

- `npm run dev`: sitio local en http://localhost:3000
- `npm run build`: comprobar antes de subir (es lo que ejecuta Vercel).
- `next.config.ts` fija `turbopack.root` porque hay otro `package-lock.json` en `C:\Users\ACER\`;
  sin eso, Tailwind no se resuelve. Si aparece `Can't resolve 'tailwindcss'`, borrar `.next/` y reiniciar.
- No correr `npm run build` con `npm run dev` abierto: ambos usan `.next/` y el dev queda sirviendo CSS viejo.
  Si pasa, detener dev, borrar `.next/` y volver a arrancar.
- En Windows, `next dev` (Turbopack) deja procesos `postcss.js` huérfanos al detenerse y pueden sumar GB de RAM.
  Revisar con PowerShell: procesos `node.exe` cuyo CommandLine contenga `johan-portfolio\.next\dev\build\postcss.js`,
  y cerrarlos solo si son de servidores que ya no se usan. No dejar el dev server corriendo innecesariamente.
- Modo oscuro: variables CSS en `app/globals.css` bajo `html[data-theme='dark']`; botón en `theme-toggle.tsx`.
  Usar siempre variables (`var(--...)`), nunca colores fijos, para que ambos temas funcionen.
- Animaciones: agregar `data-reveal` (y opcionalmente `style={revealDelay(i)}`) a un elemento para que aparezca
  al hacer scroll; la página debe incluir `<ScrollReveal />`. Respeta "reducir movimiento".

## Perfil

Ingeniero de Sistemas (Universidad de Pamplona): requisitos culminados, con certificados; **investidura en abril de 2027**.
Johan pidió presentarse como "Ingeniero de Sistemas". Tecnólogo del SENA (2021). **Busca trabajo, no prácticas**:
no volver a mencionar prácticas ni "estudiante".

## Preferencias de Johan

- Responder **en español**, de forma corta, explicando qué se hace y por qué, y mostrando los comandos de git.
  Johan está aprendiendo el flujo de trabajo.
- Trabajar **siempre en una rama**, nunca directamente en `main`.
- **Johan hace los commits y los push él mismo.** No ejecutar `git commit` ni `git push`;
  al terminar, darle el paso a paso con los comandos.
- Pedir confirmación antes de cualquier acción hacia fuera (push, merge, PR).
- No atribuirle trabajo que no hizo: en R-24 Repuestos hizo gran parte del desarrollo general (conexiones, arreglo de funciones rotas, mejoras y funciones nuevas), pero la integración del asistente de IA con Qdrant la hizo otro integrante;
  CUPIDO fue un proyecto universitario con muchos integrantes y él solo hizo las notificaciones (patrón Observer);
  FruitCommerce y la Plataforma de Perfiles (filtro ATS de hojas de vida) los hizo completos él solo;
  H&H (freelance, con otro desarrollador, sergio-isidro): Johan hizo el 79 % de los commits (notificaciones con WebSockets y Redis pub/sub,
  paquetería con varias paradas, panel de restaurantes, admin de usuarios); la base de auth, permisos multirrol, rate limiting y Supabase son del otro;
  Sistema de Gestión Nutricional (universitario, equipo de 3 sin roles fijos): Johan desarrolló, revisó/corrigió código y propuso mejoras (JWT, conexiones);
  la versión ampliada de diciembre de 2026 (interfaz, seguridad, agenda, alertas, seguimiento, historial) la continuó él en su propio repo.

## Plan de mejoras (ir una por una; capturas, GIFs y demos al final)

Hecho: 2 (logros con números), 4 (casos de estudio), 5 (diagramas), 8 (modo oscuro), 9 (animaciones al hacer scroll), 10 (menú con sección activa), 11 (recordar idioma), 12 (íconos de skills), 14 (SEO: metadatos, Open Graph, sitemap, robots, JSON-LD), 16 (Lighthouse), 15 (Vercel Analytics en el código; Johan debe activarlo en el panel de Vercel). Siguen:
6 trayectoria (hecho, H&H incluido), 7 CV (hecho: `public/Hoja_vida_johan_triana.pdf` y `public/CV_Johan_Triana_EN.pdf`; el botón abre el de su idioma vía `hero.resumeHref`), 13 formulario de contacto, y al final 1 y 3 (capturas, demos).

## Diseño visual (rediseño en curso)

- Paleta elegida por Johan: **turquesa + coral**. Variables en `globals.css`: `--accent` (turquesa, color principal),
  `--warm`/`--warm-2`/`--warm-text` (coral: botón principal, palabras clave, viñetas de logros), `--secondary` (coral oscuro para textos).
- Hero en 2 columnas: texto + foto con marco en degradado, etiqueta "Disponible" y tarjeta de código flotante (`hero.codeCard`).
  La palabra resaltada del título es `hero.titleHighlight` (clase `.text-gradient`).
- Banda de números bajo el hero (`stats` en el contenido, contador en `_components/count-up.tsx`): reemplazó al
  "Resumen profesional". Solo cifras propias y defendibles (75+ endpoints de Frutas, no los 90 de R-24 que es en equipo).
- Portadas generadas de proyectos (`cover` en cada proyecto: color, dibujo y dato clave; componente `ProjectCover`).
  `featured: true` pone el proyecto a todo el ancho (R-24). Si un proyecto tiene `image`, la captura reemplaza la portada.
- Fuentes con `next/font` en `app/layout.tsx`: **Space Grotesk** para títulos (clase `.font-display`) e **Inter** para el texto.
  Se descargan en el build y se sirven desde el propio sitio (antes eran Aptos/Cambria, que solo existen en Windows).
- Trayectoria como línea de tiempo (línea en degradado, punto coral en la más reciente).
- Brillo al pasar el mouse: agregar la clase `glow-card` a una tarjeta (`<GlowTracker />` en `page.tsx` mueve el halo; solo con mouse).
- Fondos alternados: `.section-band` (franja de color) en Stack, entre secciones claras y oscuras.

## Rendimiento (Lighthouse, 20/12/2026, build local)

Escritorio: 100 en todo. Móvil: accesibilidad, buenas prácticas y SEO 100; rendimiento 81–88 (variable por la RAM de la PC).
Lo que limita en móvil es el JS: `app/page.tsx` es `'use client'` y hidrata toda la página. Mejora posible a futuro
(no urgente): pasar secciones estáticas a componentes de servidor. Los desenfoques (`blur-3xl`, `backdrop-blur`)
están desactivados en móvil a propósito. Medir en producción con PageSpeed Insights, no en local.

## Datos de los proyectos

- Los números de logros salen de los repos locales (solo lectura): `Documents/respuestosRafael`, `Documents/FrutasProyecto`,
  `Documents/CUPIDO`; Perfiles es el repo público `omboarding`. No inventar cifras.
- H&H (`C:\Users\ACER\Documents\H&H`, repos `BackendH-H` y `FrontendH-H`): Johan confirmó la autorización el 24/12/2026. Código privado.
- Sistema nutricional: `C:\Users\ACER\Documents\nutrisistema\proyecto_nutricional` (repo privado de Johan; el original era de un compañero).
  Cifras contadas en el código el 29/12/2026: 142 endpoints, 28 tablas, 15 migraciones, 31 páginas.

## Tarea en curso: entrar con Google en FruitCommerce (planeado el 24/12/2026)

**Estado (25/12/2026):** pasos 3, 4 y 5 hechos en código (migración `c3d4e5f6a7b8` aplicada en la base local, `tests/test_login_google.py`
con 14 pruebas, botón en `components/tienda/EntrarConGoogle.tsx`). Si el correo ya tenía contraseña, se pide una vez para enlazar.
Las cookies ya dependen de `ENVIRONMENT`. **Falta:** paso 1 (Johan crea el Client ID), ponerlo en los dos `.env` y probar en el navegador
con Google real, incluido un pedido completo. El checkout pide dirección, pero no teléfono.

**Orden acordado con Johan:** 1) login con Google, 2) después, capturas y GIFs de los proyectos.
Johan no ha usado OAuth: guiarlo punto por punto, como se hizo con Supabase.
Código en `Documents/FrutasProyecto/` (`frutas-rafael-backend-final` en FastAPI y `frutas-rafael-frontend-final` en React + Vite).
Esa carpeta no es un repo de git: tener cuidado al editar, no hay historial para deshacer.

**Ya hecho en Frutas:** fotos de productos en Supabase Storage (bucket `fruitcommerce`), validadas por contenido, convertidas a WebP
y con limpieza de huérfanas. Johan lo probó y funciona.

**Alcance (confirmado por Johan el 24/12/2026):** solo los **clientes de la tienda** (`/tienda/login` y `/tienda/registro`), con dos opciones:
crear la cuenta normal con el formulario (se mantiene como está) o entrar con Google.
Los **empleados no**: el panel (`/login`, tabla `usuarios` con roles) sigue solo con correo y contraseña, sin botón de Google.

**Cómo funcionará** (OAuth 2.0 + OpenID Connect, con Google Identity Services):
botón de Google → Google entrega un *ID token* → el frontend lo envía al backend → el backend lo verifica →
busca o crea el cliente → pone la misma cookie JWT que usa hoy el login. No se usa Supabase Auth, para no tener dos sistemas de sesión.

1. **Google Cloud Console (Johan, con guía):** crear proyecto, pantalla de consentimiento (externa, solo `openid`, `email`, `profile`),
   agregar su correo como usuario de prueba y crear un ID de cliente OAuth tipo "Aplicación web". Orígenes autorizados: `http://localhost`
   y `http://localhost:<puerto>` del frontend (ver `PORT` en su `.env`). El Client ID es público; este flujo no necesita el *client secret*.
2. **Variables:** `GOOGLE_CLIENT_ID` en el backend y `VITE_GOOGLE_CLIENT_ID` en el frontend (también en los `.env.example`).
3. **Base de datos:** migración de Alembic (la última es `b0c2bd209674`; confirmar con `alembic heads`) que agregue `google_sub`
   a `clientes`, único y opcional. Es el identificador fijo de Google; el correo puede cambiar. `hashed_password` ya permite nulos.
4. **Backend:** `POST /tienda/clientes/google` en `app/modules/tienda/`. Verificar con la librería `google-auth` la firma, `aud`, `iss`,
   `exp` y `email_verified`. Buscar primero por `google_sub`, luego por correo; si no existe, crear con `origen=online`. Rechazar si `activo` es falso.
   Reutilizar la lógica de cookie del login actual.
5. **Frontend:** botón en `ClienteLogin.tsx` y `ClienteRegistro.tsx`, función en `tienda.api.ts` y `loginConGoogle` en `ClienteAuthContext.tsx`.
   Conservar la redirección actual después de entrar (por ejemplo, volver al checkout).
6. **Pruebas:** cliente nuevo, cliente que ya existía con contraseña, cliente inactivo, token falso, vencido o de otra app, cerrar sesión, y pedido completo.

**Cuidados:**
- `clientes.email` **no es único** y puede ser nulo: puede haber correos repetidos (clientes creados desde el panel). Revisar duplicados antes
  y decidir qué hacer si hay más de uno; no enlazar a uno al azar.
- El registro actual no verifica el correo. Al enlazar Google a una cuenta que ya tenía contraseña, no hacerlo en silencio: alguien pudo
  registrarse antes con un correo ajeno. Opciones: pedir la contraseña una vez para enlazar, o anular la contraseña vieja.
- Google no entrega teléfono ni dirección: revisar que el checkout los pida si faltan.
- Las cookies tienen `secure=False` fijo: hacerlo depender de `ENVIRONMENT` antes de publicar la demo con HTTPS.

## Pendientes conocidos

**Para cerrar el proyecto (Johan los dejó en pausa a propósito):**
- 13 Formulario de contacto con **Resend** (ya lo conoce y le gusta): ruta de API en Next.js + API key en Vercel.
- 1 Capturas/GIFs de cada proyecto y 3 demos (requiere correr sus proyectos). H&H no se modifica: solo correrlo y tomar capturas.
- Sistema nutricional: mejorado y con los textos, las cifras y las capturas del portafolio al día (29/12/2026).

- Trayectoria y proyectos muestran solo años: Sácama 2021; SIIES (Gobernación) 2026; freelance R-24 2025–2026; Sistema nutricional 2025–2026; resto 2025.
- R-24 Repuestos y H&H fueron freelance sin contrato; FruitCommerce y Perfiles son personales; CUPIDO universitario.
- Gobernación de Casanare, SIIES (Sistema Integrado Inteligente de Emergencias y Seguridad): práctica profesional en seguridad de la información (ISO/IEC 27001:2022, niveles de acceso).
- Capturas de los proyectos en `public/projects/<id del proyecto>/` (una carpeta por proyecto) y URLs de demo si existen.
  FruitCommerce (26/12/2026), R-24 Repuestos (27/12/2026, con datos ficticios) Sistema nutricional (29/12/2026, con datos ficticios) y Perfiles (29/12/2026, con datos ficticios; sin animación, por decisión de Johan) ya las tienen; se registran en `screenshots` y `walkthrough` de `case-studies.ts`.
- Los repos de R-24 Repuestos y FruitCommerce son privados (se muestra "Código privado").

export type Language = 'es' | 'en';

type Localized = Record<Language, string>;

/**
 * Un proyecto del portafolio. Los textos van en { es, en }; el resto se escribe una sola vez.
 * - kind: origen del proyecto (freelance, personal, universitario). year: año o rango.
 * - image: ruta dentro de /public (p. ej. '/projects/r-24-repuestos.png'). Si falta, se muestra un espacio reservado.
 * - repos: botones "Código". Si privateCode es true, se muestra "Código privado" sin enlace.
 * - demo: URL pública. Si falta, el botón "Demo" no aparece.
 * - highlights: logros concretos, idealmente con números reales. Si está vacío, no se muestra.
 * - Un texto que empieza por '[' se muestra resaltado como pendiente de completar.
 */
export type Project = {
  id: string;
  title: Localized;
  kind: Localized;
  year: string;
  subtitle: Localized;
  problem: Localized;
  role: Localized;
  stack: string[];
  highlights?: Localized[];
  /** Portada generada (se usa mientras no haya `image`). Solo cifras que ya estén en los logros. */
  cover: {
    tone: 'teal' | 'coral' | 'amber' | 'violet';
    motif: 'shop' | 'realtime' | 'dashboard' | 'ai';
    metric: { value: string; label: Localized };
  };
  /** Proyecto destacado: ocupa todo el ancho en la sección de proyectos. */
  featured?: boolean;
  /** Captura real: si existe, reemplaza la portada generada. */
  image?: string;
  repos?: { label: Localized; href: string }[];
  privateCode?: boolean;
  demo?: string;
};

export const projects: Project[] = [
  {
    id: 'r-24-repuestos',
    title: { es: 'R-24 Repuestos', en: 'R-24 Repuestos' },
    kind: { es: 'Freelance', en: 'Freelance' },
    year: '2025 – 2026',
    subtitle: {
      es: 'E-commerce de repuestos con asistente de IA',
      en: 'Auto parts e-commerce with an AI assistant',
    },
    problem: {
      es: 'Tienda en línea de repuestos con catálogo y stock por almacén, pagos con Nequi y gestión por roles de administrador y asesor. Incluye un asistente de IA para consultas, basado en un Corrective RAG de solo lectura sobre Qdrant.',
      en: 'Online auto parts store with a catalog and per-warehouse stock, Nequi payments, and admin/advisor role management. It includes an AI assistant for customer queries, built as a read-only Corrective RAG over Qdrant.',
    },
    role: {
      es: 'Proyecto en equipo en el que asumí gran parte del desarrollo general: conecté módulos y servicios, corregí funcionalidades que estaban rotas e implementé mejoras y funciones nuevas. La integración del asistente de IA con Qdrant la desarrolló otro integrante.',
      en: 'Team project where I took on much of the overall development: I connected modules and services, fixed broken features, and shipped improvements and new functionality. The AI assistant’s Qdrant integration was built by another team member.',
    },
    stack: ['FastAPI', 'PostgreSQL', 'React 19', 'Qdrant', 'Docker'],
    featured: true,
    cover: {
      tone: 'teal',
      motif: 'shop',
      metric: { value: '103', label: { es: 'commits míos · 66 % del total', en: 'commits of mine · 66% of total' } },
    },
    highlights: [
      {
        es: 'Autor de 103 de los 156 commits del frontend y el backend (66 %).',
        en: 'Authored 103 of the 156 frontend and backend commits (66%).',
      },
      {
        es: 'Implementé idempotencia en la facturación para evitar facturas duplicadas en los pagos.',
        en: 'Implemented idempotent invoicing to prevent duplicate invoices on payments.',
      },
      {
        es: 'API de 90 endpoints con FastAPI, protegida con JWT y rate limiting, y 26 tablas en PostgreSQL con 11 migraciones de Alembic.',
        en: '90-endpoint FastAPI API secured with JWT and rate limiting, plus 26 PostgreSQL tables with 11 Alembic migrations.',
      },
      {
        es: '29 páginas en React con acceso según el rol (administrador y asesor).',
        en: '29 React pages with role-based access (admin and advisor).',
      },
    ],
    image: '/projects/r-24-repuestos/inicio.webp',
    privateCode: true,
  },
  {
    id: 'hh-platform',
    title: { es: 'H&H Platform', en: 'H&H Platform' },
    kind: { es: 'Freelance', en: 'Freelance' },
    year: '2025 – 2026',
    subtitle: {
      es: 'Plataforma de domicilios: restaurantes, paquetería y conductores',
      en: 'Delivery platform: restaurants, parcels, and drivers',
    },
    problem: {
      es: 'Plataforma de domicilios (GuaraGO) que conecta clientes, restaurantes y conductores: pedidos de comida, envío de paquetes con varios puntos de entrega, seguimiento del pedido en tiempo real y paneles de administración por área. Se instala como app (PWA) en escritorio y móvil.',
      en: 'Delivery platform (GuaraGO) that connects customers, restaurants, and drivers: food orders, parcel delivery with multiple drop-off points, real-time order tracking, and admin dashboards for each area. It installs as an app (PWA) on desktop and mobile.',
    },
    role: {
      es: 'Proyecto freelance con otro desarrollador. Hice la mayor parte del desarrollo de frontend y backend: notificaciones en tiempo real, el flujo de paquetería con varias paradas, el panel de restaurantes y la gestión de usuarios del administrador. La base de autenticación, los permisos multirrol y la integración con Supabase los desarrolló el otro integrante.',
      en: 'Freelance project with another developer. I did most of the frontend and backend work: real-time notifications, the multi-stop parcel flow, the restaurant dashboard, and admin user management. The authentication base, multi-role permissions, and Supabase integration were built by the other developer.',
    },
    stack: ['FastAPI', 'PostgreSQL', 'React + TypeScript', 'Redis', 'WebSockets', 'Docker'],
    featured: true,
    cover: {
      tone: 'coral',
      motif: 'realtime',
      metric: { value: '313', label: { es: 'commits míos · 79 % del total', en: 'commits of mine · 79% of total' } },
    },
    highlights: [
      {
        es: 'Autor de 313 de los 397 commits del frontend y el backend (79 %).',
        en: 'Authored 313 of the 397 frontend and backend commits (79%).',
      },
      {
        es: 'Notificaciones en tiempo real por WebSocket, con Redis pub/sub para entregarlas sin importar qué worker atiende al usuario.',
        en: 'Real-time WebSocket notifications, using Redis pub/sub to deliver them no matter which worker serves the user.',
      },
      {
        es: 'Envío de paquetes con varios puntos de entrega, estado por parada y cálculo del precio del domicilio.',
        en: 'Parcel delivery with multiple drop-off points, per-stop status, and delivery fee calculation.',
      },
      {
        es: 'API de 210 endpoints en 29 módulos y 44 tablas en PostgreSQL, con JWT, rate limiting y permisos por rol.',
        en: '210-endpoint API across 29 modules and 44 PostgreSQL tables, with JWT, rate limiting, and role-based permissions.',
      },
    ],
    privateCode: true,
  },
  {
    id: 'cupido',
    title: { es: 'CUPIDO', en: 'CUPIDO' },
    kind: { es: 'Proyecto universitario', en: 'University project' },
    year: '2025',
    subtitle: {
      es: 'Plataforma web de citas universitarias',
      en: 'University dating web platform',
    },
    problem: {
      es: 'Facilita la interacción entre estudiantes mediante un sistema de coincidencias dentro del entorno universitario.',
      en: 'Helps students connect through a matching system inside the university environment.',
    },
    role: {
      es: 'Proyecto universitario en equipo. Me encargué del módulo de notificaciones, diseñado con el patrón Observer.',
      en: 'University team project. I owned the notifications module, designed around the Observer pattern.',
    },
    stack: ['React', 'TypeScript', 'Django REST Framework', 'Django Channels', 'Redis'],
    cover: {
      tone: 'coral',
      motif: 'realtime',
      metric: {
        value: 'Observer',
        label: { es: 'notificaciones en tiempo real', en: 'real-time notifications' },
      },
    },
    highlights: [
      {
        es: 'Notificaciones en tiempo real por WebSockets con Django Channels y Redis.',
        en: 'Real-time notifications over WebSockets with Django Channels and Redis.',
      },
      {
        es: 'Patrón Observer con señales de Django: avisos automáticos de likes, chats nuevos y mensajes.',
        en: 'Observer pattern with Django signals: automatic alerts for likes, new chats, and messages.',
      },
    ],
    repos: [
      { label: { es: 'Frontend', en: 'Frontend' }, href: 'https://github.com/JohanTrianaBonilla/cupido-frontend' },
      { label: { es: 'Backend', en: 'Backend' }, href: 'https://github.com/JohanTrianaBonilla/cupido-backend' },
    ],
  },
  {
    id: 'fruitcommerce',
    title: { es: 'FruitCommerce', en: 'FruitCommerce' },
    kind: { es: 'Proyecto personal', en: 'Personal project' },
    year: '2025',
    subtitle: {
      es: 'Sistema de gestión para un negocio',
      en: 'Business management system',
    },
    problem: {
      es: 'Centraliza la operación de un negocio en un solo sistema: inventario, ventas, contabilidad, estadísticas, clientes, roles de usuario, notificaciones y tienda en línea.',
      en: 'Brings a business’s operations into one system: inventory, sales, accounting, statistics, customers, user roles, notifications, and an online store.',
    },
    role: {
      es: 'Desarrollo completo e individual: backend, frontend, base de datos y contenedores.',
      en: 'Built entirely on my own: backend, frontend, database, and containers.',
    },
    stack: ['FastAPI', 'PostgreSQL', 'React + TypeScript', 'Tailwind CSS', 'Docker'],
    cover: {
      tone: 'amber',
      motif: 'dashboard',
      metric: { value: '78', label: { es: 'endpoints · hecho 100 % por mí', en: 'endpoints · built 100% by me' } },
    },
    highlights: [
      {
        es: 'API de 78 endpoints con FastAPI y 17 tablas en PostgreSQL con 12 migraciones de Alembic.',
        en: '78-endpoint FastAPI API and 17 PostgreSQL tables with 12 Alembic migrations.',
      },
      {
        es: '37 páginas en React + TypeScript que cubren 8 módulos del negocio.',
        en: '37 React + TypeScript pages covering 8 business modules.',
      },
      {
        es: 'Inicio de sesión con Google para los clientes y 38 pruebas automáticas del backend.',
        en: 'Google sign-in for customers and 38 automated backend tests.',
      },
    ],
    image: '/projects/fruitcommerce/tienda.webp',
    privateCode: true,
  },
  {
    id: 'perfiles',
    title: {
      es: 'Plataforma de Inteligencia de Perfiles',
      en: 'Profile Intelligence Platform',
    },
    kind: { es: 'Proyecto personal', en: 'Personal project' },
    year: '2025 – 2026',
    subtitle: {
      es: 'Selección de personal con ranking y evaluación por IA',
      en: 'Hiring platform with AI ranking and evaluation',
    },
    problem: {
      es: 'Ayuda a un equipo de selección a encontrar a la persona indicada entre muchas hojas de vida. Lee los PDFs, ordena a los candidatos según lo que pide cada vacante, los evalúa con IA y acompaña el proceso desde el primer contacto hasta la contratación.',
      en: 'Helps a hiring team find the right person among many résumés. It reads the PDFs, ranks candidates against each job opening, evaluates them with AI, and supports the process from first contact to hiring.',
    },
    role: {
      es: 'Desarrollo completo e individual: extracción de datos, API, integración con IA y frontend.',
      en: 'Built entirely on my own: data extraction, API, AI integration, and frontend.',
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Qdrant', 'Gemini', 'React'],
    cover: {
      tone: 'violet',
      motif: 'ai',
      metric: { value: '320', label: { es: 'habilidades que reconoce', en: 'skills it recognizes' } },
    },
    highlights: [
      {
        es: 'Ranking automático: ordena a todos los candidatos según las habilidades que cumplen y la similitud de su perfil con la vacante, sin gastar cupo de IA.',
        en: 'Automatic ranking: sorts every candidate by the skills they meet and how similar their profile is to the opening, without spending AI quota.',
      },
      {
        es: 'Evaluación con Gemini, individual o por lotes, que explica fortalezas y brechas y separa la experiencia laboral de los proyectos propios.',
        en: 'Gemini evaluations, one by one or in batches, that explain strengths and gaps and separate work experience from personal projects.',
      },
      {
        es: 'Lectura de PDFs que extrae contacto, enlaces, proyectos y más de 300 habilidades, con carga masiva y sin duplicados.',
        en: 'PDF parsing that extracts contact details, links, projects, and more than 300 skills, with bulk upload and no duplicates.',
      },
      {
        es: 'Tablero del proceso, evaluación a ciegas para reducir sesgos, mensajes redactados con IA e informes en Excel y PDF.',
        en: 'Hiring board, blind evaluation to reduce bias, AI-drafted messages, and Excel and PDF reports.',
      },
    ],
    image: '/projects/perfiles/portada.webp',
    repos: [
      { label: { es: 'Repositorio', en: 'Repository' }, href: 'https://github.com/JohanTrianaBonilla/omboarding' },
    ],
  },
  {
    id: 'sistema-nutricional',
    title: { es: 'Sistema de Gestión Nutricional', en: 'Nutrition Management System' },
    kind: { es: 'Proyecto universitario', en: 'University project' },
    year: '2025 – 2026',
    subtitle: {
      es: 'Historia clínica, agenda y planes de alimentación con IA',
      en: 'Medical records, scheduling, and AI-generated meal plans',
    },
    problem: {
      es: 'Reúne en un solo lugar la historia clínica, la agenda y el seguimiento de los pacientes de un nutricionista. Calcula el IMC y los riesgos, avisa de lo que falta por atender y prepara con IA un plan de 7 días que el profesional revisa y ajusta antes de entregarlo.',
      en: 'Brings a nutritionist’s patient records, schedule, and follow-up together in one place. It calculates BMI and risks, flags what needs attention, and uses AI to draft a 7-day plan that the professional reviews and adjusts before delivering it.',
    },
    role: {
      es: 'Empezó como proyecto universitario en un equipo de 3 personas sin roles fijos, donde desarrollé, revisé y corregí código. Después lo continué por mi cuenta: renové la interfaz, reforcé la seguridad y agregué la agenda, las alertas, el seguimiento y el historial de planes.',
      en: 'It started as a university project in a 3-person team with no fixed roles, where I built features and reviewed and fixed code. I then continued it on my own: I redesigned the interface, strengthened security, and added scheduling, alerts, progress tracking, and plan history.',
    },
    stack: ['FastAPI', 'PostgreSQL', 'React + TypeScript', 'Bootstrap', 'LangChain', 'Gemini'],
    cover: {
      tone: 'amber',
      motif: 'ai',
      metric: { value: '142', label: { es: 'endpoints en la API', en: 'API endpoints' } },
    },
    highlights: [
      {
        es: 'API de 142 endpoints con FastAPI y 28 tablas en PostgreSQL con 15 migraciones de Alembic.',
        en: '142-endpoint FastAPI API and 28 PostgreSQL tables with 15 Alembic migrations.',
      },
      {
        es: 'Flujo multiagente con LangChain y Gemini que analiza la historia clínica, crea el plan, lo evalúa y lo corrige, con el avance visible en pantalla.',
        en: 'Multi-agent flow with LangChain and Gemini that analyzes the medical record, then creates, evaluates, and corrects the plan, with on-screen progress.',
      },
      {
        es: 'Inicio de sesión con Google, verificación en dos pasos, límite de intentos y registro de actividad para el administrador.',
        en: 'Google sign-in, two-step verification, attempt limits, and an activity log for the administrator.',
      },
      {
        es: '31 páginas en React + TypeScript, con modo oscuro, planes en PDF y envío por correo al paciente.',
        en: '31 React + TypeScript pages, with dark mode, PDF plans, and email delivery to the patient.',
      },
    ],
    image: '/projects/sistema-nutricional/portada.webp',
    privateCode: true,
  },
];

export const skillGroups = [
  {
    label: { es: 'Lenguajes', en: 'Languages' },
    items: ['Python', 'TypeScript'],
  },
  {
    label: { es: 'Backend y datos', en: 'Backend & data' },
    items: ['FastAPI', 'PostgreSQL'],
  },
  {
    label: { es: 'Frontend', en: 'Frontend' },
    items: ['React', 'Tailwind CSS'],
  },
  {
    label: { es: 'Herramientas', en: 'Tooling' },
    items: ['Docker', 'Git / GitHub'],
  },
  {
    label: { es: 'IA aplicada', en: 'Applied AI' },
    items: ['Qdrant · RAG · LLMs'],
  },
] as const;

export const socialLinks = [
  {
    id: 'email',
    href: 'mailto:johyant1238.7@gmail.com',
    label: {
      es: 'Correo',
      en: 'Email',
    },
  },
  {
    id: 'github',
    href: 'https://github.com/JohanTrianaBonilla',
    label: {
      es: 'GitHub',
      en: 'GitHub',
    },
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/johan-triana-bonilla',
    label: {
      es: 'LinkedIn',
      en: 'LinkedIn',
    },
  },
] as const;

export const content = {
  es: {
    nav: {
      about: 'Sobre mí',
      projects: 'Proyectos',
      skills: 'Stack',
      experience: 'Trayectoria',
      contact: 'Contacto',
    },
    kickers: {
      portfolio: 'Portafolio',
      projects: 'Trabajo seleccionado',
      skills: 'Herramientas',
      experience: 'Experiencia',
      education: 'Estudios',
      contact: 'Contacto',
      email: 'Correo',
    },
    photoAlt: 'Foto de Johan Sebastian Triana Bonilla',
    hero: {
      eyebrow: 'JOHAN TRIANA',
      kicker: 'Ingeniería de Sistemas · Universidad de Pamplona',
      title: 'Desarrollador Full Stack con IA aplicada',
      // Parte del título que se pinta con degradado (debe aparecer tal cual dentro de `title`).
      titleHighlight: 'IA aplicada',
      codeCard: {
        file: 'johan.ts',
        variable: 'johan',
        fields: [
          ['rol', '"Full Stack + IA"'],
          ['stack', '["FastAPI", "React", "Postgres"]'],
          ['ubicacion', '"Pamplona, CO"'],
          ['disponible', 'true'],
        ],
      },
      lead:
        'Construyo aplicaciones web completas: APIs con FastAPI, bases de datos PostgreSQL e interfaces en React, e integro modelos de lenguaje cuando aportan valor.',
      description: 'Ingeniero de Sistemas en busca de mi próximo reto profesional en un equipo que construya productos reales.',
      resumeCta: 'Ver hoja de vida',
      // PDF en public/: cada idioma abre su versión.
      resumeHref: '/Hoja_vida_johan_triana.pdf',
      projectsCta: 'Explorar proyectos',
    },
    profile: {
      availability: 'Disponible para trabajar',
    },
    // Banda de números bajo el hero. Solo cifras verificables y propias (ver CLAUDE.md).
    stats: [
      { value: 6, suffix: '', label: 'Proyectos destacados' },
      { value: 75, suffix: '+', label: 'Endpoints construidos en solitario' },
      { value: 66, suffix: ' %', label: 'De los commits de R-24 son míos' },
      { value: 7, suffix: '', label: 'Servicios orquestados con Docker' },
    ],
    about: {
      title: 'Sobre mí',
      headline: 'Del modelo de datos a la interfaz.',
      text:
        'Soy Ingeniero de Sistemas de la Universidad de Pamplona y tecnólogo en Análisis y Desarrollo de Sistemas de Información del SENA. Me gusta encargarme de un producto de principio a fin: diseñar la base de datos, exponer la lógica de negocio en una API y construir la interfaz. Hoy me interesa especialmente llevar la IA, como la búsqueda semántica y el RAG, a aplicaciones útiles.',
    },
    projects: {
      title: 'Proyectos destacados',
      subtitle: 'Aplicaciones web completas, construidas en equipo y de forma individual.',
      problemLabel: 'Problema que resuelve',
      roleLabel: 'Mi rol',
      highlightsLabel: 'Logros',
      codeLabel: 'Código',
      privateCode: 'Código privado · disponible bajo solicitud',
      demoLabel: 'Demo',
      imagePlaceholder: 'Captura próximamente',
      featuredLabel: 'Proyecto destacado',
      caseStudyCta: 'Ver caso de estudio',
    },
    caseStudy: {
      back: 'Volver a proyectos',
      context: 'Contexto',
      architecture: 'Arquitectura',
      components: 'Componentes principales',
      decisions: 'Decisiones técnicas',
      learnings: 'Lo que aprendí',
      screenshots: 'Capturas',
      demo: 'Demostración',
      play: 'Reproducir',
      stop: 'Detener',
      enlarge: 'Ampliar',
      close: 'Cerrar',
      previous: 'Anterior',
      next: 'Siguiente',
    },
    skills: {
      title: 'Stack técnico',
      subtitle: 'Las tecnologías con las que trabajo, agrupadas por área.',
      count: { one: 'herramienta', other: 'herramientas' },
    },
    experience: {
      title: 'Trayectoria',
      items: [
        {
          title: 'Desarrollador Full Stack freelance',
          role: 'Proyectos para clientes',
          period: '2025 – 2026',
          bullets: [
            'Desarrollo de R-24 Repuestos, un e-commerce de repuestos con pagos por Nequi y asistente de IA.',
            'Desarrollo de H&H, una plataforma de domicilios con restaurantes, paquetería y conductores, con notificaciones en tiempo real (WebSockets y Redis).',
            'Conexión de módulos y servicios, corrección de funcionalidades rotas e implementación de funciones nuevas.',
            'Idempotencia en la facturación para evitar facturas duplicadas.',
          ],
        },
        {
          title: 'Gobernación de Casanare - SIIES',
          role: 'Seguridad de la información · práctica profesional',
          period: '2026',
          bullets: [
            'Práctica en el SIIES (Sistema Integrado Inteligente de Emergencias y Seguridad).',
            'Creación de procedimientos de seguridad de la información según la norma ISO/IEC 27001:2022, junto al equipo de trabajo.',
            'Gestión de los niveles de acceso a los aplicativos de la entidad.',
          ],
        },
        {
          title: 'Alcaldía Municipal de Sácama - Casanare',
          role: 'Desarrollo de sistema de información',
          period: '2021',
          bullets: [
            'Desarrollo de un sistema de información para gestión documental.',
            'Apoyo en la implementación del modelo MIPG.',
            'Desarrollo de funcionalidades para optimizar procesos administrativos.',
          ],
        },
      ],
    },
    education: {
      title: 'Formación',
      items: [
        'Ingeniería de Sistemas - Universidad de Pamplona (requisitos de grado culminados · investidura en abril de 2027)',
        'Tecnólogo en Análisis y Desarrollo de Sistemas de Información - SENA Regional Boyacá (graduado, 2021)',
        'Certificación en Ciberseguridad - Google',
      ],
    },
    contact: {
      title: 'Construyamos algo con impacto',
      text: 'Si tienes una oferta de trabajo, un proyecto o una colaboración en mente, escríbeme.',
      email: 'Enviar correo',
      github: 'Ver GitHub',
      linkedin: 'Ver LinkedIn',
    },
    footer: 'Hecho con Next.js y Tailwind CSS.',
    languageSwitch: {
      label: 'Idioma',
    },
    theme: {
      toDark: 'Activar modo oscuro',
      toLight: 'Activar modo claro',
    },
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      skills: 'Stack',
      experience: 'Experience',
      contact: 'Contact',
    },
    kickers: {
      portfolio: 'Portfolio',
      projects: 'Selected work',
      skills: 'Toolkit',
      experience: 'Career path',
      education: 'Learning',
      contact: 'Contact',
      email: 'Email',
    },
    photoAlt: 'Photo of Johan Sebastian Triana Bonilla',
    hero: {
      eyebrow: 'JOHAN TRIANA',
      kicker: 'Systems Engineering · Universidad de Pamplona',
      title: 'Full Stack Developer · Applied AI',
      titleHighlight: 'Applied AI',
      codeCard: {
        file: 'johan.ts',
        variable: 'johan',
        fields: [
          ['role', '"Full Stack + AI"'],
          ['stack', '["FastAPI", "React", "Postgres"]'],
          ['location', '"Pamplona, CO"'],
          ['available', 'true'],
        ],
      },
      lead:
        'I build complete web applications: FastAPI services, PostgreSQL databases, and React interfaces, and I integrate language models where they add real value.',
      description: 'Systems Engineer looking for my next professional challenge on a team that builds real products.',
      resumeCta: 'View resume',
      resumeHref: '/CV_Johan_Triana_EN.pdf',
      projectsCta: 'Explore projects',
    },
    profile: {
      availability: 'Open to work',
    },
    stats: [
      { value: 6, suffix: '', label: 'Featured projects' },
      { value: 75, suffix: '+', label: 'Endpoints built on my own' },
      { value: 66, suffix: '%', label: 'Of R-24 commits are mine' },
      { value: 7, suffix: '', label: 'Services orchestrated with Docker' },
    ],
    about: {
      title: 'About me',
      headline: 'From the data model to the interface.',
      text:
        'I am a Systems Engineer from Universidad de Pamplona and a technologist in Analysis and Development of Information Systems from SENA. I enjoy owning a product end to end: designing the database, exposing the business logic through an API, and building the interface. Right now I am especially interested in bringing AI, such as semantic search and RAG, into useful applications.',
    },
    projects: {
      title: 'Featured projects',
      subtitle: 'Complete web applications, built in teams and on my own.',
      problemLabel: 'What it solves',
      roleLabel: 'My role',
      highlightsLabel: 'Highlights',
      codeLabel: 'Code',
      privateCode: 'Private code · available on request',
      demoLabel: 'Demo',
      imagePlaceholder: 'Screenshot coming soon',
      featuredLabel: 'Featured project',
      caseStudyCta: 'View case study',
    },
    caseStudy: {
      back: 'Back to projects',
      context: 'Context',
      architecture: 'Architecture',
      components: 'Main components',
      decisions: 'Technical decisions',
      learnings: 'What I learned',
      screenshots: 'Screenshots',
      demo: 'Demo',
      play: 'Play',
      stop: 'Stop',
      enlarge: 'Enlarge',
      close: 'Close',
      previous: 'Previous',
      next: 'Next',
    },
    skills: {
      title: 'Technical stack',
      subtitle: 'The technologies I work with, grouped by area.',
      count: { one: 'tool', other: 'tools' },
    },
    experience: {
      title: 'Experience',
      items: [
        {
          title: 'Freelance Full Stack Developer',
          role: 'Client projects',
          period: '2025 – 2026',
          bullets: [
            'Built R-24 Repuestos, an auto parts e-commerce with Nequi payments and an AI assistant.',
            'Built H&H, a delivery platform for restaurants, parcels, and drivers, with real-time notifications (WebSockets and Redis).',
            'Connected modules and services, fixed broken features, and shipped new functionality.',
            'Implemented idempotent invoicing to prevent duplicate invoices.',
          ],
        },
        {
          title: 'Casanare Departmental Government - SIIES',
          role: 'Information security · internship',
          period: '2026',
          bullets: [
            'Internship at SIIES (Integrated Intelligent Emergency and Security System).',
            'Created information security procedures based on ISO/IEC 27001:2022, together with the team.',
            'Managed access levels for the organization’s applications.',
          ],
        },
        {
          title: 'Municipality of Sácama - Casanare',
          role: 'Information system development',
          period: '2021',
          bullets: [
            'Built an information system for document management.',
            'Supported the implementation of the MIPG model.',
            'Developed features to streamline administrative processes.',
          ],
        },
      ],
    },
    education: {
      title: 'Education',
      items: [
        'Systems Engineering - Universidad de Pamplona (all degree requirements completed · commencement in April 2027)',
        'Technologist in Analysis and Development of Information Systems - SENA Regional Boyacá (graduated, 2021)',
        'Cybersecurity Certificate - Google',
      ],
    },
    contact: {
      title: 'Let’s build something with impact',
      text: 'If you have a job opportunity, a project, or a collaboration in mind, get in touch.',
      email: 'Send email',
      github: 'View GitHub',
      linkedin: 'View LinkedIn',
    },
    footer: 'Built with Next.js and Tailwind CSS.',
    languageSwitch: {
      label: 'Language',
    },
    theme: {
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
    },
  },
} as const;

// Si a 'es' o 'en' le falta una clave que el otro sí tiene, TypeScript da error.
type DeepKeys<T> = T extends string ? string : { [K in keyof T]: DeepKeys<T[K]> };
const _sameShape: DeepKeys<(typeof content)['es']> extends DeepKeys<(typeof content)['en']>
  ? DeepKeys<(typeof content)['en']> extends DeepKeys<(typeof content)['es']>
    ? true
    : false
  : false = true;
void _sameShape;

export type PortfolioContent = (typeof content)[Language];

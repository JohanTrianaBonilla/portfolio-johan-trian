import type { Language } from './portfolio-content';

type Localized = Record<Language, string>;

/**
 * Caso de estudio de un proyecto. La clave del objeto `caseStudies` es el `id` del proyecto
 * en `portfolio-content.ts`. Si un proyecto no tiene caso de estudio, su tarjeta no muestra el botón.
 *
 * - architecture: pasos del diagrama, en orden (se dibujan como cajas unidas por flechas).
 *   `note` es opcional (p. ej. para aclarar que una parte la hizo otra persona).
 * - screenshots: rutas en /public. Si está vacío, se muestra un espacio reservado.
 */
export type CaseStudy = {
  context: Localized;
  architecture: { name: string; detail: Localized; note?: Localized }[];
  components: Localized[];
  decisions: { title: Localized; text: Localized }[];
  learnings: Localized[];
  screenshots?: string[];
};

export const caseStudies: Record<string, CaseStudy> = {
  'r-24-repuestos': {
    context: {
      es: 'R-24 Repuestos es una tienda en línea de repuestos. Los clientes consultan el catálogo con el stock disponible en cada almacén, hacen pedidos y pagan con Nequi; el equipo interno gestiona la tienda con roles de administrador y asesor. El proyecto incluye además un asistente de IA que responde consultas sobre el catálogo.',
      en: 'R-24 Repuestos is an online auto parts store. Customers browse the catalog with stock per warehouse, place orders, and pay with Nequi; the internal team manages the store through admin and advisor roles. The project also includes an AI assistant that answers catalog questions.',
    },
    architecture: [
      {
        name: 'React 19 · Tailwind',
        detail: { es: '29 páginas, acceso por rol', en: '29 pages, role-based access' },
      },
      {
        name: 'FastAPI',
        detail: { es: '90 endpoints · JWT · rate limiting', en: '90 endpoints · JWT · rate limiting' },
      },
      {
        name: 'PostgreSQL',
        detail: { es: '26 tablas · 11 migraciones Alembic', en: '26 tables · 11 Alembic migrations' },
      },
      {
        name: 'Qdrant · RAG',
        detail: { es: 'Asistente de IA de solo lectura', en: 'Read-only AI assistant' },
        note: { es: 'Desarrollado por otro integrante', en: 'Built by another team member' },
      },
    ],
    components: [
      { es: 'Autenticación y cuentas de usuario', en: 'Authentication and user accounts' },
      { es: 'Catálogo con stock por almacén', en: 'Catalog with per-warehouse stock' },
      { es: 'Pedidos', en: 'Orders' },
      { es: 'Pagos con Nequi y facturación', en: 'Nequi payments and invoicing' },
      { es: 'Panel del asesor', en: 'Advisor dashboard' },
      { es: 'Campos dinámicos configurables', en: 'Configurable dynamic fields' },
      { es: 'Formulario de contacto', en: 'Contact form' },
      { es: 'Chat con el asistente de IA', en: 'AI assistant chat' },
    ],
    decisions: [
      {
        title: { es: 'Idempotencia en la facturación', en: 'Idempotent invoicing' },
        text: {
          es: 'Un pago puede llegar más de una vez (reintentos, doble clic, respuestas repetidas). Hice la facturación idempotente para que la misma operación genere siempre una sola factura.',
          en: 'A payment can arrive more than once (retries, double clicks, repeated responses). I made invoicing idempotent so the same operation always produces a single invoice.',
        },
      },
      {
        title: { es: 'JWT y rate limiting', en: 'JWT and rate limiting' },
        text: {
          es: 'La API usa JWT para autenticar y limita la frecuencia de peticiones en los endpoints sensibles: autenticación, catálogo, contacto y pagos.',
          en: 'The API uses JWT for authentication and rate-limits sensitive endpoints: authentication, catalog, contact, and payments.',
        },
      },
      {
        title: { es: 'Migraciones con Alembic', en: 'Alembic migrations' },
        text: {
          es: 'Cada cambio del esquema queda versionado en una migración, así cualquier entorno se puede reconstruir igual.',
          en: 'Every schema change is versioned as a migration, so any environment can be rebuilt the same way.',
        },
      },
    ],
    learnings: [
      {
        es: 'Diseñar operaciones idempotentes en flujos de pago.',
        en: 'Designing idempotent operations in payment flows.',
      },
      {
        es: 'Trabajar sobre código compartido: integrar, depurar y corregir funcionalidades hechas por otras personas.',
        en: 'Working on a shared codebase: integrating, debugging, and fixing features built by others.',
      },
    ],
  },

  cupido: {
    context: {
      es: 'CUPIDO es una plataforma web de citas para estudiantes, desarrollada como proyecto universitario con muchos integrantes. Las notificaciones avisan al instante cuando alguien recibe un like, se abre un chat nuevo o llega un mensaje.',
      en: 'CUPIDO is a dating web platform for students, built as a university project with a large team. Notifications instantly alert users when they receive a like, a new chat opens, or a message arrives.',
    },
    architecture: [
      {
        name: 'Evento',
        detail: { es: 'Like, chat nuevo o mensaje', en: 'Like, new chat, or message' },
      },
      {
        name: 'Señal post_save',
        detail: { es: 'Observer: detecta el evento', en: 'Observer: detects the event' },
      },
      {
        name: 'Redis',
        detail: { es: 'Channel layer de Django Channels', en: 'Django Channels layer' },
      },
      {
        name: 'WebSocket',
        detail: { es: 'Consumer asíncrono', en: 'Async consumer' },
      },
      {
        name: 'React',
        detail: { es: 'El usuario ve la notificación', en: 'The user sees the notification' },
      },
    ],
    components: [
      { es: 'Modelo y API REST de notificaciones', en: 'Notification model and REST API' },
      { es: 'Señales para likes, chats y mensajes', en: 'Signals for likes, chats, and messages' },
      { es: 'Consumer WebSocket asíncrono', en: 'Async WebSocket consumer' },
      { es: 'Rutas WebSocket y configuración ASGI', en: 'WebSocket routing and ASGI setup' },
    ],
    decisions: [
      {
        title: { es: 'Patrón Observer con señales', en: 'Observer pattern with signals' },
        text: {
          es: 'Los módulos de likes, chats y mensajes no saben que existen las notificaciones: solo guardan sus datos. Las señales de Django observan esos cambios y disparan el aviso, así el código queda desacoplado.',
          en: 'The likes, chats, and messages modules don’t know notifications exist: they just save their data. Django signals observe those changes and fire the alert, keeping the code decoupled.',
        },
      },
      {
        title: { es: 'WebSockets en lugar de consultas periódicas', en: 'WebSockets instead of polling' },
        text: {
          es: 'En vez de que el navegador pregunte cada pocos segundos si hay novedades, el servidor envía la notificación en el momento por una conexión abierta.',
          en: 'Instead of the browser asking for updates every few seconds, the server pushes the notification instantly over an open connection.',
        },
      },
      {
        title: { es: 'Redis como channel layer', en: 'Redis as the channel layer' },
        text: {
          es: 'Redis reparte los mensajes entre los procesos del servidor, para que la notificación llegue aunque el usuario esté conectado a otro proceso.',
          en: 'Redis distributes messages across server processes, so a notification arrives even if the user is connected to a different process.',
        },
      },
    ],
    learnings: [
      { es: 'Aplicar un patrón de diseño en un sistema real.', en: 'Applying a design pattern in a real system.' },
      { es: 'Comunicación en tiempo real con WebSockets.', en: 'Real-time communication with WebSockets.' },
      {
        es: 'Integrarme en un equipo grande trabajando con ramas y pull requests.',
        en: 'Joining a large team and working with branches and pull requests.',
      },
    ],
  },

  'frutas-rafael': {
    context: {
      es: 'Frutas Rafael es un sistema de gestión para un negocio que reúne toda la operación en un solo lugar: inventario, ventas, contabilidad, estadísticas, clientes, usuarios y roles, notificaciones y una tienda en línea.',
      en: 'Frutas Rafael is a management system that brings a business’s entire operation into one place: inventory, sales, accounting, statistics, customers, users and roles, notifications, and an online store.',
    },
    architecture: [
      {
        name: 'React + TypeScript',
        detail: { es: '37 páginas · Tailwind CSS', en: '37 pages · Tailwind CSS' },
      },
      {
        name: 'FastAPI',
        detail: { es: '75 endpoints · JWT', en: '75 endpoints · JWT' },
      },
      {
        name: 'PostgreSQL',
        detail: { es: '17 tablas · 9 migraciones Alembic', en: '17 tables · 9 Alembic migrations' },
      },
    ],
    components: [
      { es: 'Inventario', en: 'Inventory' },
      { es: 'Ventas', en: 'Sales' },
      { es: 'Contabilidad', en: 'Accounting' },
      { es: 'Estadísticas', en: 'Statistics' },
      { es: 'Clientes', en: 'Customers' },
      { es: 'Usuarios y roles', en: 'Users and roles' },
      { es: 'Notificaciones y eventos', en: 'Notifications and events' },
      { es: 'Tienda en línea', en: 'Online store' },
    ],
    decisions: [
      {
        title: { es: 'Backend organizado por módulos de negocio', en: 'Backend organized by business module' },
        text: {
          es: 'Cada área (inventario, ventas, contabilidad…) vive en su propio módulo, así se puede cambiar una sin romper las demás.',
          en: 'Each area (inventory, sales, accounting…) lives in its own module, so one can change without breaking the others.',
        },
      },
      {
        title: { es: 'Roles y permisos con JWT', en: 'Roles and permissions with JWT' },
        text: {
          es: 'Cada usuario se autentica con JWT y solo ve y usa las funciones que su rol permite.',
          en: 'Each user authenticates with JWT and only sees and uses the features their role allows.',
        },
      },
      {
        title: { es: 'Migraciones con Alembic', en: 'Alembic migrations' },
        text: {
          es: 'El esquema de la base de datos evoluciona con migraciones versionadas en lugar de cambios a mano.',
          en: 'The database schema evolves through versioned migrations instead of manual changes.',
        },
      },
    ],
    learnings: [
      {
        es: 'Diseñar un sistema completo yo solo, desde el modelo de datos hasta la interfaz.',
        en: 'Designing a complete system on my own, from the data model to the interface.',
      },
      {
        es: 'Organizar un backend grande por módulos para que siga siendo mantenible.',
        en: 'Organizing a large backend into modules so it stays maintainable.',
      },
    ],
  },

  perfiles: {
    context: {
      es: 'La Plataforma de Inteligencia de Perfiles ayuda a una empresa a clasificar las hojas de vida de sus aspirantes. Funciona como un filtro tipo ATS: el equipo de selección escribe o elige las palabras clave y skills que busca, y el sistema encuentra y resume los perfiles que mejor encajan.',
      en: 'The Profile Intelligence Platform helps a company screen applicants’ résumés. It works as an ATS-style filter: the hiring team types or picks the keywords and skills they need, and the system finds and summarizes the best-matching profiles.',
    },
    architecture: [
      {
        name: 'PDF',
        detail: { es: 'Hojas de vida de aspirantes', en: 'Applicant résumés' },
      },
      {
        name: 'Pipeline ETL',
        detail: { es: 'Extrae, transforma y carga', en: 'Extract, transform, load' },
      },
      {
        name: 'FastAPI',
        detail: { es: 'Carga, búsqueda e insights', en: 'Upload, search, and insights' },
      },
      {
        name: 'PostgreSQL · Qdrant',
        detail: { es: 'Datos y búsqueda semántica', en: 'Data and semantic search' },
      },
      {
        name: 'LLM',
        detail: { es: 'Resumen de cada candidato', en: 'Summary of each candidate' },
      },
      {
        name: 'React',
        detail: { es: 'Interfaz del equipo de selección', en: 'Hiring team interface' },
      },
    ],
    components: [
      { es: 'Carga individual y masiva de hojas de vida', en: 'Single and bulk résumé upload' },
      { es: 'Gestión de candidatos', en: 'Candidate management' },
      { es: 'Búsqueda por skills y palabras clave', en: 'Search by skills and keywords' },
      { es: 'Insights y resúmenes generados con IA', en: 'AI-generated insights and summaries' },
      {
        es: '7 servicios en Docker Compose: PostgreSQL, Qdrant, FastAPI, Flask, React, Svelte y un worker en Rust',
        en: '7 Docker Compose services: PostgreSQL, Qdrant, FastAPI, Flask, React, Svelte, and a Rust worker',
      },
    ],
    decisions: [
      {
        title: { es: 'Búsqueda semántica', en: 'Semantic search' },
        text: {
          es: 'En lugar de buscar solo coincidencias exactas, Qdrant compara el significado: encuentra perfiles relevantes aunque usen otras palabras para describir la misma skill.',
          en: 'Instead of only matching exact words, Qdrant compares meaning: it finds relevant profiles even when they describe the same skill in different words.',
        },
      },
      {
        title: { es: 'Prompts versionados', en: 'Versioned prompts' },
        text: {
          es: 'Las instrucciones para el LLM viven en archivos con versión, así se pueden mejorar sin tocar el código de la API.',
          en: 'The LLM instructions live in versioned files, so they can be improved without touching the API code.',
        },
      },
      {
        title: { es: 'ETL separado de la API', en: 'ETL separate from the API' },
        text: {
          es: 'El procesamiento de PDFs corre aparte, lo que permite cargar muchas hojas de vida a la vez sin bloquear la API.',
          en: 'PDF processing runs separately, so many résumés can be loaded at once without blocking the API.',
        },
      },
    ],
    learnings: [
      {
        es: 'Integrar modelos de lenguaje en un flujo real con prompts versionados.',
        en: 'Integrating language models into a real workflow with versioned prompts.',
      },
      {
        es: 'Búsqueda semántica con bases de datos vectoriales.',
        en: 'Semantic search with vector databases.',
      },
    ],
  },
};

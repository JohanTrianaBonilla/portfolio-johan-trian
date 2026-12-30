import type { Language } from './portfolio-content';

type Localized = Record<Language, string>;

/**
 * Caso de estudio de un proyecto. La clave del objeto `caseStudies` es el `id` del proyecto
 * en `portfolio-content.ts`. Si un proyecto no tiene caso de estudio, su tarjeta no muestra el botón.
 *
 * - architecture: pasos del diagrama, en orden (se dibujan como cajas unidas por flechas).
 *   `note` es opcional (p. ej. para aclarar que una parte la hizo otra persona).
 * - walkthrough: animación del proyecto en uso (`src`) y su imagen fija (`still`) para quien pidió reducir movimiento.
 * - screenshots: imágenes en /public/projects/<id>/, con su descripción. Si está vacío, se muestra un espacio reservado.
 *   Con `group` se separan en pestañas (las del mismo grupo van seguidas; la primera es la portada del carrusel).
 */
export type CaseStudy = {
  context: Localized;
  architecture: { name: string; detail: Localized; note?: Localized }[];
  components: Localized[];
  decisions: { title: Localized; text: Localized }[];
  learnings: Localized[];
  walkthrough?: { src: string; still: string; width: number; height: number; caption: Localized };
  screenshots?: { src: string; width: number; height: number; caption: Localized; group?: Localized }[];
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
    walkthrough: {
      src: '/projects/r-24-repuestos/compra.webp',
      still: '/projects/r-24-repuestos/compra-fija.webp',
      width: 900,
      height: 480,
      caption: {
        es: 'Compra completa en la tienda: elegir el repuesto, agregarlo al carrito y crear el pedido para pagar por Nequi.',
        en: 'A full purchase in the store: choosing a part, adding it to the cart, and placing the order to pay with Nequi.',
      },
    },
    screenshots: [
      {
        src: '/projects/r-24-repuestos/inicio.webp',
        width: 1968,
        height: 1050,
        caption: { es: 'Inicio de la tienda', en: 'Store home page' },
        group: { es: 'Tienda', en: 'Store' },
      },
      {
        src: '/projects/r-24-repuestos/vehiculos.webp',
        width: 1968,
        height: 1050,
        caption: { es: 'Búsqueda de repuestos por vehículo', en: 'Finding parts by vehicle' },
        group: { es: 'Tienda', en: 'Store' },
      },
      {
        src: '/projects/r-24-repuestos/catalogo.webp',
        width: 1968,
        height: 1050,
        caption: { es: 'Catálogo con filtros y ofertas', en: 'Catalog with filters and offers' },
        group: { es: 'Tienda', en: 'Store' },
      },
      {
        src: '/projects/r-24-repuestos/producto.webp',
        width: 1968,
        height: 1050,
        caption: { es: 'Detalle del producto con su stock disponible', en: 'Product page with available stock' },
        group: { es: 'Tienda', en: 'Store' },
      },
      {
        src: '/projects/r-24-repuestos/pago-nequi.webp',
        width: 1312,
        height: 700,
        caption: { es: 'Pedido creado con los datos para pagar por Nequi', en: 'Order created with the Nequi payment details' },
        group: { es: 'Tienda', en: 'Store' },
      },
      {
        src: '/projects/r-24-repuestos/admin-pedidos.webp',
        width: 1968,
        height: 1050,
        caption: { es: 'Pedidos con su estado', en: 'Orders with their status' },
        group: { es: 'Administrador', en: 'Admin' },
      },
      {
        src: '/projects/r-24-repuestos/admin-pedido.webp',
        width: 1968,
        height: 1050,
        caption: { es: 'Revisión de un pago por Nequi', en: 'Reviewing a Nequi payment' },
        group: { es: 'Administrador', en: 'Admin' },
      },
      {
        src: '/projects/r-24-repuestos/admin-catalogo.webp',
        width: 1968,
        height: 1050,
        caption: { es: 'Productos con precio, descuento y stock', en: 'Products with price, discount, and stock' },
        group: { es: 'Administrador', en: 'Admin' },
      },
      {
        src: '/projects/r-24-repuestos/asesor-pedidos.webp',
        width: 1968,
        height: 1050,
        caption: { es: 'El asesor revisa los pagos de sus pedidos', en: 'The advisor reviews payments for their orders' },
        group: { es: 'Asesor', en: 'Advisor' },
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

  fruitcommerce: {
    context: {
      es: 'FruitCommerce es un sistema de gestión para un negocio que reúne toda la operación en un solo lugar: inventario, ventas, contabilidad, estadísticas, clientes, usuarios y roles, notificaciones y una tienda en línea.',
      en: 'FruitCommerce is a management system that brings a business’s entire operation into one place: inventory, sales, accounting, statistics, customers, users and roles, notifications, and an online store.',
    },
    architecture: [
      {
        name: 'React + TypeScript',
        detail: { es: '37 páginas · Tailwind CSS', en: '37 pages · Tailwind CSS' },
      },
      {
        name: 'FastAPI',
        detail: { es: '78 endpoints · JWT · Google', en: '78 endpoints · JWT · Google' },
      },
      {
        name: 'PostgreSQL',
        detail: { es: '17 tablas · 12 migraciones Alembic', en: '17 tables · 12 Alembic migrations' },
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
      {
        title: { es: 'Stock en una sola unidad', en: 'Stock kept in a single unit' },
        text: {
          es: 'Cada producto define a cuánto equivale una libra, una caja o un bulto, y todo se descuenta en su unidad principal.',
          en: 'Each product defines what a pound, box, or sack is worth, and everything is deducted in its main unit.',
        },
      },
      {
        title: { es: 'La venta cuenta cuando se paga', en: 'A sale counts once it is paid' },
        text: {
          es: 'Las estadísticas suman el dinero recibido y muestran aparte lo que está por cobrar.',
          en: 'Statistics add up the money received and show what is still owed separately.',
        },
      },
      {
        title: { es: 'Cambios de estado sin cruces', en: 'Conflict-free status changes' },
        text: {
          es: 'El pedido se bloquea al cambiar de estado, para que el cliente no lo cancele justo cuando la tienda lo acepta.',
          en: 'The order row is locked on every status change, so a customer cannot cancel it just as the store accepts it.',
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
    walkthrough: {
      src: '/projects/fruitcommerce/compra.webp',
      still: '/projects/fruitcommerce/compra-fija.webp',
      width: 900,
      height: 426,
      caption: {
        es: 'Compra completa en la tienda: elegir el producto, agregarlo al carrito y confirmar el pedido.',
        en: 'A full purchase in the store: choosing a product, adding it to the cart, and confirming the order.',
      },
    },
    screenshots: [
      {
        src: '/projects/fruitcommerce/tienda.webp',
        width: 1295,
        height: 697,
        caption: { es: 'Inicio de la tienda con las ofertas', en: 'Store home page with current offers' },
        group: { es: 'Tienda', en: 'Store' },
      },
      {
        src: '/projects/fruitcommerce/producto.webp',
        width: 1269,
        height: 595,
        caption: { es: 'Detalle del producto con precio por unidad', en: 'Product page with price per unit' },
        group: { es: 'Tienda', en: 'Store' },
      },
      {
        src: '/projects/fruitcommerce/login.webp',
        width: 1269,
        height: 596,
        caption: { es: 'Inicio de sesión con Google o con correo', en: 'Sign-in with Google or email' },
        group: { es: 'Tienda', en: 'Store' },
      },
      {
        src: '/projects/fruitcommerce/dashboard.webp',
        width: 1312,
        height: 630,
        caption: { es: 'Panel con ventas, pedidos y lo que falta por cobrar', en: 'Dashboard with sales, orders, and outstanding payments' },
        group: { es: 'Panel', en: 'Admin panel' },
      },
      {
        src: '/projects/fruitcommerce/pedidos.webp',
        width: 1310,
        height: 634,
        caption: { es: 'Pedidos en línea con su estado y su pago', en: 'Online orders with their status and payment' },
        group: { es: 'Panel', en: 'Admin panel' },
      },
      {
        src: '/projects/fruitcommerce/producto-nuevo.webp',
        width: 1310,
        height: 634,
        caption: { es: 'Un producto con varias formas de venta', en: 'A product sold in several units' },
        group: { es: 'Panel', en: 'Admin panel' },
      },
    ],
  },

  perfiles: {
    context: {
      es: 'La Plataforma de Inteligencia de Perfiles acompaña a un equipo de selección de principio a fin. El equipo carga las hojas de vida en PDF y guarda la vacante una sola vez; el sistema ordena a los candidatos, explica con IA qué tan bien encaja cada uno y organiza el proceso en un tablero hasta la contratación. Las personas de las capturas son ficticias.',
      en: 'The Profile Intelligence Platform supports a hiring team from start to finish. The team uploads PDF résumés and saves each job opening once; the system ranks the candidates, uses AI to explain how well each one fits, and organizes the process on a board through to hiring. The people in the screenshots are fictional.',
    },
    architecture: [
      {
        name: 'PDF',
        detail: { es: 'Hojas de vida, una o muchas', en: 'Résumés, one or many' },
      },
      {
        name: 'FastAPI',
        detail: { es: 'Extrae los datos y expone la API', en: 'Extracts the data and serves the API' },
      },
      {
        name: 'PostgreSQL',
        detail: { es: 'Candidatos, vacantes y proceso', en: 'Candidates, openings, and process' },
      },
      {
        name: 'Flask · Qdrant',
        detail: { es: 'Embeddings y búsqueda semántica', en: 'Embeddings and semantic search' },
      },
      {
        name: 'Gemini',
        detail: { es: 'Evaluaciones y mensajes', en: 'Evaluations and messages' },
      },
      {
        name: 'React',
        detail: { es: 'Interfaz del equipo de selección', en: 'Hiring team interface' },
      },
    ],
    components: [
      {
        es: 'Carga masiva de PDFs con avance y detección de repetidos',
        en: 'Bulk PDF upload with progress and duplicate detection',
      },
      {
        es: 'Ficha con contacto, enlaces, habilidades y proyectos',
        en: 'Candidate record with contact details, links, skills, and projects',
      },
      {
        es: 'Vacantes reutilizables: escritas, desde una plantilla o cargadas desde Word o PDF',
        en: 'Reusable job openings: written, from a template, or loaded from Word or PDF',
      },
      {
        es: 'Ranking por vacante y evaluación con IA, individual o por lotes',
        en: 'Ranking per opening and AI evaluation, one by one or in batches',
      },
      {
        es: 'Tablero del proceso con seis etapas y tarjetas que se arrastran',
        en: 'Hiring board with six stages and draggable cards',
      },
      {
        es: 'Mensajes de WhatsApp y correo redactados con IA, que se revisan antes de enviar',
        en: 'AI-drafted WhatsApp and email messages, reviewed before sending',
      },
      {
        es: 'Informes de finalistas en Excel y PDF',
        en: 'Finalist reports in Excel and PDF',
      },
      {
        es: 'Panel de resumen en Svelte y worker en Rust para cargas en paralelo',
        en: 'Svelte summary panel and a Rust worker for parallel loads',
      },
    ],
    decisions: [
      {
        title: { es: 'Primero ordenar, después evaluar', en: 'Rank first, then evaluate' },
        text: {
          es: 'El ranking compara habilidades y similitud semántica sin llamar a la IA. Así, el modelo de lenguaje solo revisa a fondo a quienes mejor encajan y el cupo rinde más.',
          en: 'The ranking compares skills and semantic similarity without calling the AI. The language model then reviews only the best matches in depth, so the quota goes further.',
        },
      },
      {
        title: { es: 'Empleo y proyectos, por separado', en: 'Jobs and projects, kept apart' },
        text: {
          es: 'Un proyecto propio demuestra que alguien sabe usar una tecnología, pero no son años de empleo. La evaluación los presenta aparte para no descartar a quien está empezando.',
          en: 'A personal project shows someone can use a technology, but it is not years of employment. The evaluation presents them separately so people starting out are not ruled out.',
        },
      },
      {
        title: { es: 'Privacidad y menos sesgo', en: 'Privacy and less bias' },
        text: {
          es: 'El teléfono, el correo y los enlaces no se envían a la IA. En el modo a ciegas tampoco va el nombre, y se oculta en la vacante y en los informes.',
          en: 'Phone numbers, emails, and links are not sent to the AI. In blind mode the name is left out too, and it is hidden in the opening and the reports.',
        },
      },
      {
        title: { es: 'Un modelo de respaldo', en: 'A fallback model' },
        text: {
          es: 'Si el modelo principal está saturado, sin cupo o tarda demasiado, responde otro más ligero. Las evaluaciones por lotes se guardan una a una y se pueden retomar.',
          en: 'If the main model is overloaded, out of quota, or too slow, a lighter one answers. Batch evaluations are saved one by one and can be resumed.',
        },
      },
    ],
    learnings: [
      {
        es: 'Combinar una base relacional con una vectorial: una guarda los datos y la otra encuentra lo parecido.',
        en: 'Combining a relational and a vector database: one stores the data, the other finds what is similar.',
      },
      {
        es: 'Probar con el modelo real y no solo con respuestas simuladas: aparecieron demoras y formatos que no esperaba.',
        en: 'Testing with the real model, not just simulated responses: it revealed delays and formats I did not expect.',
      },
      {
        es: 'Diseñar la IA como apoyo: explica sus razones y la decisión queda en manos de la persona.',
        en: 'Designing AI as support: it explains its reasoning and leaves the decision to a person.',
      },
    ],
    screenshots: [
      {
        src: '/projects/perfiles/ranking.webp',
        width: 1700,
        height: 755,
        caption: { es: 'Candidatos ordenados según lo que pide la vacante', en: 'Candidates ranked against the job opening' },
        group: { es: 'Vacantes y proceso', en: 'Openings & process' },
      },
      {
        src: '/projects/perfiles/vacante.webp',
        width: 1700,
        height: 755,
        caption: { es: 'Vacante creada desde una plantilla', en: 'Job opening created from a template' },
        group: { es: 'Vacantes y proceso', en: 'Openings & process' },
      },
      {
        src: '/projects/perfiles/tablero.webp',
        width: 1700,
        height: 755,
        caption: { es: 'Tablero con las etapas del proceso', en: 'Board with the hiring stages' },
        group: { es: 'Vacantes y proceso', en: 'Openings & process' },
      },
      {
        src: '/projects/perfiles/a-ciegas.webp',
        width: 1700,
        height: 755,
        caption: { es: 'Ranking a ciegas, sin nombres ni contacto', en: 'Blind ranking, without names or contact details' },
        group: { es: 'Vacantes y proceso', en: 'Openings & process' },
      },
      {
        src: '/projects/perfiles/evaluacion.webp',
        width: 1700,
        height: 755,
        caption: { es: 'Evaluación con IA: puntaje, experiencia y proyectos', en: 'AI evaluation: score, experience, and projects' },
        group: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
      },
      {
        src: '/projects/perfiles/mensaje.webp',
        width: 1700,
        height: 755,
        caption: { es: 'Mensaje de WhatsApp redactado con IA', en: 'AI-drafted WhatsApp message' },
        group: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
      },
      {
        src: '/projects/perfiles/carga-masiva.webp',
        width: 1700,
        height: 755,
        caption: { es: 'Carga de 24 hojas de vida a la vez', en: 'Uploading 24 résumés at once' },
        group: { es: 'Candidatos', en: 'Candidates' },
      },
      {
        src: '/projects/perfiles/ficha.webp',
        width: 1700,
        height: 755,
        caption: { es: 'Ficha con contacto, enlaces y proyectos', en: 'Candidate record with contact details, links, and projects' },
        group: { es: 'Candidatos', en: 'Candidates' },
      },
      {
        src: '/projects/perfiles/busqueda.webp',
        width: 1700,
        height: 755,
        caption: { es: 'Búsqueda por significado, sin palabras exactas', en: 'Search by meaning, no exact words needed' },
        group: { es: 'Candidatos', en: 'Candidates' },
      },
    ],
  },

  'hh-platform': {
    context: {
      es: 'H&H Platform (GuaraGO) es una plataforma de domicilios con cuatro tipos de usuario: clientes que piden comida o envían paquetes, restaurantes que gestionan su menú, horarios y pedidos, conductores que toman y entregan órdenes, y administradores por área (logística, contabilidad, marketing y soporte). La desarrollé como freelance junto a otro desarrollador.',
      en: 'H&H Platform (GuaraGO) is a delivery platform with four kinds of users: customers who order food or send parcels, restaurants that manage their menu, hours, and orders, drivers who pick up and deliver orders, and admins for each area (logistics, accounting, marketing, and support). I built it as a freelancer together with another developer.',
    },
    architecture: [
      {
        name: 'React · PWA',
        detail: { es: 'TypeScript, Zustand, carga diferida', en: 'TypeScript, Zustand, lazy loading' },
      },
      {
        name: 'FastAPI',
        detail: { es: '210 endpoints · 29 módulos', en: '210 endpoints · 29 modules' },
      },
      {
        name: 'PostgreSQL',
        detail: { es: '44 tablas', en: '44 tables' },
      },
      {
        name: 'Redis pub/sub',
        detail: { es: 'Reparte avisos entre workers', en: 'Fans out alerts across workers' },
      },
      {
        name: 'WebSocket',
        detail: { es: 'Notificaciones en tiempo real', en: 'Real-time notifications' },
      },
    ],
    components: [
      { es: 'Pedidos de restaurantes con estado en tiempo real', en: 'Restaurant orders with real-time status' },
      { es: 'Envío de paquetes con varias paradas', en: 'Multi-stop parcel delivery' },
      { es: 'Panel del conductor: tomar órdenes y cambiar estados', en: 'Driver dashboard: take orders and update status' },
      { es: 'Panel del restaurante: horarios, precios y calificaciones', en: 'Restaurant dashboard: hours, prices, and ratings' },
      { es: 'Administración de usuarios (bloqueo y activación)', en: 'User administration (block and activate)' },
      { es: 'Notificaciones para clientes, restaurantes y conductores', en: 'Notifications for customers, restaurants, and drivers' },
    ],
    decisions: [
      {
        title: { es: 'Redis pub/sub para los WebSockets', en: 'Redis pub/sub for WebSockets' },
        text: {
          es: 'Con varios workers, el usuario puede estar conectado a un proceso distinto del que genera el aviso. Cada notificación se publica en un canal de Redis por usuario y cada worker la entrega a sus conexiones locales.',
          en: 'With several workers, a user may be connected to a different process than the one that creates the alert. Each notification is published to a per-user Redis channel, and every worker delivers it to its local connections.',
        },
      },
      {
        title: { es: 'Estado por parada en los paquetes', en: 'Per-stop status for parcels' },
        text: {
          es: 'Un envío puede tener varios puntos de entrega, así que cada parada guarda su propio estado y quién recibe, y el cliente recibe un aviso en cada cambio.',
          en: 'A shipment can have several drop-off points, so each stop keeps its own status and recipient, and the customer is notified on every change.',
        },
      },
      {
        title: { es: 'Módulos por dominio', en: 'Domain modules' },
        text: {
          es: 'El backend se divide en módulos de negocio (órdenes, paquetes, pagos, conductores…) con sus propios modelos, CRUD y endpoints, lo que permite trabajar en paralelo sin pisarse.',
          en: 'The backend is split into business modules (orders, parcels, payments, drivers…) with their own models, CRUD, and endpoints, so two people can work in parallel without stepping on each other.',
        },
      },
    ],
    learnings: [
      {
        es: 'Escalar notificaciones en tiempo real con Redis pub/sub.',
        en: 'Scaling real-time notifications with Redis pub/sub.',
      },
      {
        es: 'Seguridad de una API: JWT, rate limiting y permisos por rol.',
        en: 'Securing an API: JWT, rate limiting, and role-based permissions.',
      },
    ],
  },

  'sistema-nutricional': {
    context: {
      es: 'Nutrisistema es una plataforma para nutricionistas. Nació como proyecto universitario de un equipo de 3 personas, centrado en la historia clínica y en los planes con IA, y creció hasta cubrir toda la consulta: agenda, alertas, seguimiento, planes y cuentas. Cada nutricionista ve solo a sus pacientes, y el administrador gestiona las cuentas sin acceder a los datos clínicos.',
      en: 'Nutrisistema is a platform for nutritionists. It began as a 3-person university project focused on medical records and AI plans, and grew to cover the whole practice: scheduling, alerts, progress tracking, plans, and accounts. Each nutritionist sees only their own patients, and the administrator manages accounts without access to clinical data.',
    },
    architecture: [
      {
        name: 'React · Bootstrap',
        detail: { es: '31 páginas · modo oscuro', en: '31 pages · dark mode' },
      },
      {
        name: 'FastAPI',
        detail: { es: '142 endpoints · JWT · Google', en: '142 endpoints · JWT · Google' },
      },
      {
        name: 'PostgreSQL',
        detail: { es: '28 tablas · 15 migraciones', en: '28 tables · 15 migrations' },
      },
      {
        name: 'LangChain · Gemini',
        detail: { es: 'Crear → evaluar → corregir', en: 'Create → evaluate → correct' },
      },
    ],
    components: [
      { es: 'Pacientes e historia clínica por secciones', en: 'Patients and sectioned medical records' },
      { es: 'Seguimiento de peso, cintura e IMC con gráficas', en: 'Weight, waist, and BMI tracking with charts' },
      { es: 'Notas de consulta con acuerdos y metas', en: 'Consultation notes with agreements and goals' },
      { es: 'Planes con IA, editor, PDF e historial', en: 'AI plans, editor, PDF, and history' },
      { es: 'Lista de mercado a partir del plan', en: 'Shopping list built from the plan' },
      { es: 'Agenda con aviso de cruces y recordatorios por correo', en: 'Calendar with clash warnings and email reminders' },
      { es: 'Alertas de exámenes, controles e historias', en: 'Alerts for lab tests, checkups, and records' },
      { es: 'Cuentas, aprobación y registro de actividad', en: 'Accounts, approval, and activity log' },
    ],
    decisions: [
      {
        title: { es: 'Varios agentes en lugar de un solo prompt', en: 'Several agents instead of one prompt' },
        text: {
          es: 'Cada agente tiene una tarea: analizar la historia clínica, crear el plan de 7 días, evaluarlo y corregirlo. Se corrige dos veces como máximo, para no alargar la espera.',
          en: 'Each agent has one task: analyze the medical record, create the 7-day plan, evaluate it, and correct it. It is corrected at most twice, to keep the wait short.',
        },
      },
      {
        title: { es: 'La IA propone y el nutricionista decide', en: 'AI proposes, the nutritionist decides' },
        text: {
          es: 'El plan se guarda como borrador y el profesional lo edita antes de entregarlo. El texto original de la IA se conserva junto a la versión editada.',
          en: 'The plan is saved as a draft and the professional edits it before delivering it. The original AI text is kept alongside the edited version.',
        },
      },
      {
        title: { es: 'Sin datos de identidad para la IA', en: 'No identity data sent to the AI' },
        text: {
          es: 'A Gemini no se le envían el nombre, la cédula, la fecha de nacimiento ni el contacto de la ficha: solo la edad, el sexo y la historia clínica.',
          en: 'The name, ID number, date of birth, and contact details in the patient record are not sent to Gemini: only age, sex, and the medical record.',
        },
      },
      {
        title: { es: 'Acceso protegido por capas', en: 'Layered access protection' },
        text: {
          es: 'La sesión va en una cookie HttpOnly y se puede anular en el servidor. La verificación en dos pasos es obligatoria para el administrador, y los permisos se consultan en cada petición.',
          en: 'The session lives in an HttpOnly cookie and can be revoked on the server. Two-step verification is mandatory for the administrator, and permissions are checked on every request.',
        },
      },
    ],
    learnings: [
      {
        es: 'Orquestar varios agentes de LLM con LangChain y mostrar su avance al usuario.',
        en: 'Orchestrating several LLM agents with LangChain and showing their progress to the user.',
      },
      {
        es: 'Proteger datos de salud: sesiones, verificación en dos pasos y permisos por rol.',
        en: 'Protecting health data: sessions, two-step verification, and role-based permissions.',
      },
      {
        es: 'Retomar un proyecto hecho en equipo y mejorarlo sin rehacerlo desde cero.',
        en: 'Picking up a team project and improving it without starting over.',
      },
    ],
    walkthrough: {
      src: '/projects/sistema-nutricional/plan.webp',
      still: '/projects/sistema-nutricional/plan-fija.webp',
      width: 900,
      height: 398,
      caption: {
        es: 'Del paciente al plan: elegir el objetivo, ver el avance de los agentes de IA, revisar el plan y guardar la lista de mercado.',
        en: 'From patient to plan: choosing a goal, following the AI agents’ progress, reviewing the plan, and saving the shopping list.',
      },
    },
    screenshots: [
      {
        src: '/projects/sistema-nutricional/inicio.webp',
        width: 1350,
        height: 590,
        caption: { es: 'Inicio con lo que hay por atender y los pacientes por IMC', en: 'Home page with pending items and patients by BMI' },
        group: { es: 'Consulta', en: 'Consultation' },
      },
      {
        src: '/projects/sistema-nutricional/pacientes.webp',
        width: 1350,
        height: 598,
        caption: { es: 'Pacientes con su IMC y su riesgo por cintura', en: 'Patients with their BMI and waist risk' },
        group: { es: 'Consulta', en: 'Consultation' },
      },
      {
        src: '/projects/sistema-nutricional/ficha.webp',
        width: 1350,
        height: 598,
        caption: { es: 'Ficha del paciente con sus medidas y su historia clínica', en: 'Patient record with measurements and medical history' },
        group: { es: 'Consulta', en: 'Consultation' },
      },
      {
        src: '/projects/sistema-nutricional/plan-semanal.webp',
        width: 1350,
        height: 597,
        caption: { es: 'Plan de alimentación generado con IA', en: 'AI-generated meal plan' },
        group: { es: 'Consulta', en: 'Consultation' },
      },
      {
        src: '/projects/sistema-nutricional/seguimiento.webp',
        width: 1350,
        height: 597,
        caption: { es: 'Evolución del peso, la cintura y el IMC', en: 'Weight, waist, and BMI over time' },
        group: { es: 'Consulta', en: 'Consultation' },
      },
      {
        src: '/projects/sistema-nutricional/agenda.webp',
        width: 1350,
        height: 599,
        caption: { es: 'Agenda del mes con las citas del día', en: 'Monthly calendar with the day’s appointments' },
        group: { es: 'Consulta', en: 'Consultation' },
      },
      {
        src: '/projects/sistema-nutricional/alertas.webp',
        width: 1350,
        height: 599,
        caption: { es: 'Alertas ordenadas por urgencia', en: 'Alerts sorted by urgency' },
        group: { es: 'Consulta', en: 'Consultation' },
      },
      {
        src: '/projects/sistema-nutricional/login.webp',
        width: 1364,
        height: 594,
        caption: { es: 'Inicio de sesión con Google o con correo', en: 'Sign-in with Google or email' },
        group: { es: 'Cuentas y seguridad', en: 'Accounts & security' },
      },
      {
        src: '/projects/sistema-nutricional/dos-pasos.webp',
        width: 1296,
        height: 574,
        caption: { es: 'Verificación en dos pasos', en: 'Two-step verification' },
        group: { es: 'Cuentas y seguridad', en: 'Accounts & security' },
      },
      {
        src: '/projects/sistema-nutricional/actividad.webp',
        width: 1296,
        height: 574,
        caption: { es: 'Registro de actividad para el administrador', en: 'Activity log for the administrator' },
        group: { es: 'Cuentas y seguridad', en: 'Accounts & security' },
      },
    ],
  },
};

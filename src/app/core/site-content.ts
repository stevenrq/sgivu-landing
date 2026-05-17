/**
 * Contenido único y tipado de la landing. Todo el copy en español (es-CO).
 * Las afirmaciones provienen de la documentación real de SGIVU; no incluir
 * testimonios, clientes ni precios inventados.
 */

export interface NavLink {
  readonly label: string;
  readonly fragment: string;
}

export interface IconText {
  readonly icon: string;
  readonly text: string;
}

export interface Feature {
  readonly icon: string;
  readonly title: string;
  readonly description: string;
}

export interface Audience {
  readonly icon: string;
  readonly title: string;
  readonly description: string;
}

export interface Step {
  readonly number: number;
  readonly title: string;
  readonly description: string;
}

export interface TechItem {
  readonly icon: string;
  readonly name: string;
  readonly detail: string;
}

export interface ExternalLink {
  readonly label: string;
  readonly href: string;
}

export interface CtaTarget {
  readonly href: string;
  readonly label: string;
  readonly external: boolean;
}

export const BRAND = {
  name: 'SGIVU',
  fullName: 'Sistema de Gestión Inteligente de Vehículos Usados',
  tagline: 'Software para compraventa de vehículos usados',
} as const;

/**
 * Único punto a editar para apuntar el CTA principal a un demo real:
 * asigna la URL del demo a DEMO_URL. Mientras esté vacío, el CTA cae a la
 * documentación pública.
 */
export const LINKS = {
  DEMO_URL: '',
  DOCS_URL: 'https://sgivu.mintlify.app',
  GITHUB_URL: 'https://github.com/stevenrq/sgivu',
  CONFIG_REPO_URL: 'https://github.com/stevenrq/sgivu-config-repo',
} as const;

/**
 * CTA de conversión (navbar fijo y cierre de página). Con demo apunta al demo;
 * sin demo, a la documentación. Es el ÚNICO lugar donde aparece "Ver la
 * documentación", para no repetirlo en cada sección.
 */
export function getPrimaryCta(): CtaTarget {
  if (LINKS.DEMO_URL.length > 0) {
    return { href: LINKS.DEMO_URL, label: 'Probar el demo', external: true };
  }
  return { href: LINKS.DOCS_URL, label: 'Ver la documentación', external: true };
}

/**
 * CTA del hero. Con demo apunta al demo; sin demo invita a recorrer la propia
 * página (acción interna, sin backend) en vez de duplicar el enlace a docs.
 */
export function getHeroCta(): CtaTarget {
  if (LINKS.DEMO_URL.length > 0) {
    return { href: LINKS.DEMO_URL, label: 'Probar el demo', external: true };
  }
  return { href: '#funcionalidades', label: 'Ver funcionalidades', external: false };
}

export const NAV: readonly NavLink[] = [
  { label: 'Funcionalidades', fragment: 'funcionalidades' },
  { label: 'Para quién', fragment: 'para-quien' },
  { label: 'Cómo funciona', fragment: 'como-funciona' },
  { label: 'Tecnología', fragment: 'tecnologia' },
];

export const HERO = {
  eyebrow: 'Plataforma para compraventa de vehículos usados',
  title: 'Ordena tu compraventa de vehículos usados',
  subtitle:
    'SGIVU centraliza tu inventario, tus clientes y los contratos de compraventa, y predice la demanda con algoritmos de aprendizaje automático para que siempre sepas qué vehículos comprar.',
  secondaryCtaLabel: '¿Es para tu negocio?',
  secondaryCtaFragment: 'para-quien',
} as const;

export const PAIN_TITLE = '¿Esto te suena?';
export const PAIN_POINTS: readonly IconText[] = [
  {
    icon: 'bi-file-earmark-spreadsheet',
    text: 'Tu inventario vive en hojas de cálculo y nadie sabe cuál es la versión real.',
  },
  {
    icon: 'bi-pencil-square',
    text: 'Los contratos de compra y venta se hacen a mano y terminan perdiéndose.',
  },
  {
    icon: 'bi-question-circle',
    text: 'No sabes qué vehículos comprar ni cuáles realmente se van a vender.',
  },
  {
    icon: 'bi-unlock',
    text: 'Todos acceden a todo: sin roles ni control sobre quién hace qué.',
  },
];

export const FEATURES_TITLE = 'Todo lo que tu negocio necesita, en un solo lugar';
export const FEATURES: readonly Feature[] = [
  {
    icon: 'bi-car-front',
    title: 'Gestión de vehículos',
    description:
      'Cataloga autos y motocicletas con fotos, estados de disponibilidad y búsqueda por VIN, marca, modelo o filtros avanzados.',
  },
  {
    icon: 'bi-people',
    title: 'Gestión de clientes',
    description:
      'Administra personas y empresas con su perfil e historial completo de transacciones.',
  },
  {
    icon: 'bi-file-earmark-text',
    title: 'Contratos de compraventa',
    description:
      'Registra compras y ventas con 9 métodos de pago y seguimiento del estado del contrato de principio a fin.',
  },
  {
    icon: 'bi-shield-lock',
    title: 'Usuarios y roles',
    description:
      'Control de acceso por roles (Admin, Manager, Sales, Viewer) con permisos granulares por cada acción.',
  },
  {
    icon: 'bi-graph-up-arrow',
    title: 'Predicción de demanda con IA',
    description:
      'Pronóstico mensual de demanda por segmento de vehículo para decidir qué comprar y qué tendrá salida.',
  },
  {
    icon: 'bi-speedometer2',
    title: 'Dashboard en tiempo real',
    description:
      'Indicadores clave, analítica de inventario y ventas, y la predicción integrada en un mismo panel.',
  },
  {
    icon: 'bi-filetype-pdf',
    title: 'Reportes exportables',
    description:
      'Genera reportes de ventas, compras y desempeño y expórtalos a PDF, Excel (XLSX) o CSV.',
  },
  {
    icon: 'bi-shield-check',
    title: 'Seguridad empresarial',
    description:
      'Autenticación OAuth 2.1/OIDC con control de acceso por permisos en cada operación.',
  },
];

export const DEMAND = {
  eyebrow: 'Predicción de demanda con IA',
  title: 'Deja de adivinar qué vehículos comprar',
  body: 'SGIVU analiza tu historial real de compras y ventas y pronostica la demanda mensual por segmento (tipo, marca, modelo y línea). Sabrás qué vehículos tendrán salida, cuáles evitar y cómo asignar tu presupuesto de compra.',
  bullets: [
    'Planifica el stock con datos, no con corazonadas.',
    'Evita capital inmovilizado en vehículos de baja rotación.',
    'Anticipa la estacionalidad y ajusta tus precios.',
  ],
} as const;

export const AUDIENCE_TITLE = '¿Es para tu negocio?';
export const AUDIENCE: readonly Audience[] = [
  {
    icon: 'bi-shop',
    title: 'Concesionarios de autos',
    description:
      'Gestiona el inventario en múltiples ubicaciones con seguimiento en tiempo real y pronóstico inteligente de demanda.',
  },
  {
    icon: 'bi-arrow-left-right',
    title: 'Negocios de compraventa de vehículos',
    description:
      'Optimiza las operaciones de compra y venta con generación de contratos e informes.',
  },
  {
    icon: 'bi-truck',
    title: 'Gestores de flotas',
    description:
      'Realiza seguimiento del estado de los vehículos y optimiza la utilización de la flota.',
  },
  {
    icon: 'bi-building',
    title: 'Organizaciones empresariales',
    description:
      'Escala las operaciones con arquitectura de microservicios y autenticación centralizada.',
  },
];

export const AUDIENCE_CHECKLIST: readonly string[] = [
  'Compras y vendes vehículos usados (autos o motos) de forma recurrente.',
  'Llevas el inventario y los contratos en papel o en hojas de cálculo.',
  'Necesitas que varias personas trabajen con permisos distintos.',
  'Quieres decidir qué comprar con base en datos, no en intuición.',
];

export const STEPS_TITLE = 'Cómo funciona';
export const STEPS: readonly Step[] = [
  {
    number: 1,
    title: 'Registra tu inventario y tus clientes',
    description: 'Carga vehículos con fotos y clientes (personas o empresas) en minutos.',
  },
  {
    number: 2,
    title: 'Gestiona compras y ventas con contratos',
    description: 'Crea contratos de compraventa, controla su estado y genera reportes.',
  },
  {
    number: 3,
    title: 'Decide con datos y predicción de IA',
    description: 'Consulta el dashboard y el pronóstico de demanda para planear tu próxima compra.',
  },
];

export const TECH_TITLE = 'Tecnología en la que puedes confiar';
export const TECH_INTRO =
  'SGIVU está construido como una plataforma de microservicios lista para producción.';
export const TECH: readonly TechItem[] = [
  {
    icon: 'bi-diagram-3',
    name: 'Arquitectura de microservicios',
    detail: 'Spring Cloud con descubrimiento Eureka y configuración centralizada.',
  },
  {
    icon: 'bi-server',
    name: 'Backend robusto',
    detail: 'Java 25 y Spring Boot 4 para los servicios de negocio.',
  },
  {
    icon: 'bi-window',
    name: 'Frontend moderno',
    detail: 'Aplicación web Angular 21 (SPA) rápida y responsiva.',
  },
  {
    icon: 'bi-cpu',
    name: 'Inteligencia artificial',
    detail: 'Servicio de ML en FastAPI/Python con Random Forest y XGBoost.',
  },
  {
    icon: 'bi-database',
    name: 'Datos y rendimiento',
    detail: 'PostgreSQL 16 y Redis 7 para persistencia y caché.',
  },
  {
    icon: 'bi-cloud-check',
    name: 'Listo para la nube',
    detail: 'Docker, Nginx y despliegue en AWS (EC2 y S3).',
  },
];

export const FINAL_CTA = {
  title: '¿Listo para ordenar tu compraventa?',
  subtitle: 'Explora la documentación completa de SGIVU y descubre cómo se adapta a tu negocio.',
} as const;

export const FOOTER_LINKS: readonly ExternalLink[] = [
  { label: 'Documentación', href: LINKS.DOCS_URL },
  { label: 'GitHub', href: LINKS.GITHUB_URL },
  { label: 'Repositorio de configuración', href: LINKS.CONFIG_REPO_URL },
];

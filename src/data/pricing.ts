export interface PricingTier {
  id: string;
  category: 'web' | 'whatsapp' | 'marketing' | 'software' | 'care';
  name: string;
  eyebrow: string;
  price: string;
  priceNote: string;
  summary: string;
  deliveryTime: string;
  includes: string[];
  excludes: string[];
  ctaLabel: string;
  ctaContext: string;
  featured?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'whatsapp-vende',
    category: 'whatsapp',
    name: 'WhatsApp Vende',
    eyebrow: 'Puerta de entrada',
    price: 'Desde $149.900 COP',
    priceNote: 'Pago único · Alcance cerrado en 48 h hábiles',
    summary: 'Ordena tu atención por WhatsApp Business para dejar de perder consultas y pedidos.',
    deliveryTime: '48 horas hábiles',
    includes: [
      'Configuración profesional de WhatsApp Business',
      'Catálogo inicial estructurado de productos/servicios',
      'Mensajes automáticos de bienvenida y ausencia',
      'Respuestas rápidas y etiquetas de seguimiento',
      'Enlace directo con mensaje prellenado + código QR',
    ],
    excludes: [
      'Bots con IA externa o integraciones API avanzadas',
      'Pauta publicitaria o manejo diario de chats',
    ],
    ctaLabel: 'Solicitar WhatsApp Vende',
    ctaContext: 'Plan WhatsApp Vende ($149.900)',
  },
  {
    id: 'diagnostico-digital',
    category: 'software',
    name: 'Diagnóstico Digital',
    eyebrow: 'Asesoría pagada',
    price: '$290.000 COP',
    priceNote: '100% abonable a un proyecto ≥ $1.500.000 contratado en 15 días',
    summary: 'Auditoría profunda de tu negocio digital con hoja de ruta a 90 días y prioridades claras.',
    deliveryTime: 'Sesión 90 min + PDF en 72 h',
    includes: [
      'Cuestionario previo de operación y ventas',
      'Sesión de 90 min por videollamada con el equipo técnico',
      'Auditoría de web, Google Business Profile, WhatsApp y procesos',
      'Informe PDF con 3 prioridades de mayor impacto',
      'Hoja de ruta a 90 días con presupuesto orientativo',
    ],
    excludes: [
      'Desarrollo o implementación técnica durante el diagnóstico',
    ],
    ctaLabel: 'Agendar Diagnóstico',
    ctaContext: 'Diagnóstico Digital ($290.000)',
  },
  {
    id: 'web-esencial',
    category: 'web',
    name: 'Web Esencial',
    eyebrow: 'Presencia rápida',
    price: '$690.000 – $890.000 COP',
    priceNote: 'Pago 50% inicio / 50% entrega',
    summary: 'Landing page veloz, minimalista y optimizada para convertir visitas en mensajes por WhatsApp.',
    deliveryTime: '1 a 2 semanas',
    includes: [
      '1 página estratégica con copy enfocado en conversión',
      'Diseño responsive mobile-first ultra rápido',
      'SEO técnico base (metadatos, sitemap, datos estructurados)',
      'Botón y enlaces a WhatsApp con mensaje prellenado',
      'Analítica de visitas y clics configurada',
    ],
    excludes: [
      'Dominio y hosting anual (te guiamos a comprarlos a tu nombre)',
      'Sesión fotográfica o redacción extensa de blog',
    ],
    ctaLabel: 'Cotizar Web Esencial',
    ctaContext: 'Plan Web Esencial',
  },
  {
    id: 'web-profesional',
    category: 'web',
    name: 'Web Profesional',
    eyebrow: 'Más recomendado',
    price: '$1.500.000 – $2.500.000 COP',
    priceNote: 'Pago 50% inicio / 50% entrega · Máx. 3 rondas de revisión',
    summary: 'Sitio multipágina completo para posicionarte en Google, mostrar casos y captar clientes.',
    deliveryTime: '3 a 5 semanas',
    includes: [
      '5 a 7 páginas estructuradas (Inicio, Servicios, Portafolio, Contacto, Legales)',
      'Arquitectura SEO local + Google Business Profile optimizado',
      'Base lista para blog y captación de leads',
      'Eventos de conversión medidos en analítica',
      'Velocidad optimizada (presupuesto Lighthouse ≥ 95)',
    ],
    excludes: [
      'Dominio y hosting (se gestionan a nombre del cliente)',
      'Pauta en Google/Meta Ads',
    ],
    ctaLabel: 'Cotizar Web Profesional',
    ctaContext: 'Plan Web Profesional',
    featured: true,
  },
  {
    id: 'tienda-catalogo',
    category: 'web',
    name: 'Tienda / Catálogo',
    eyebrow: 'Comercio electrónico',
    price: '$2.800.000 – $4.500.000 COP',
    priceNote: 'Pago por hitos definidos',
    summary: 'Catálogo administrable o tienda online conectada a pasarelas colombianas y pedidos por WhatsApp.',
    deliveryTime: '4 a 6 semanas',
    includes: [
      'Catálogo organizado por categorías y búsqueda rápida',
      'Integración con Wompi, ePayco o Mercado Pago (según caso)',
      'Flujo de pedido directo a WhatsApp o checkout online',
      'Panel de administración de productos y pedidos',
      'Capacitación de uso para tu equipo',
    ],
    excludes: [
      'Comisiones propias de la pasarela de pagos',
      'Carga masiva de más de 50 productos sin archivo estructurado',
    ],
    ctaLabel: 'Cotizar Tienda / Catálogo',
    ctaContext: 'Plan Tienda / Catálogo',
  },
  {
    id: 'cuidado-web',
    category: 'care',
    name: 'Cuidado Web',
    eyebrow: 'Mensual',
    price: '$79.900 – $149.900 /mes',
    priceNote: 'Sin permanencia obligatoria',
    summary: 'Mantén tu sitio seguro, actualizado y con respaldo continuo sin preocuparte por lo técnico.',
    deliveryTime: 'Activación inmediata',
    includes: [
      'Monitoreo de disponibilidad y certificados SSL',
      'Respaldos periódicos y actualizaciones de seguridad',
      '1 hora mensual de ajustes de texto o imágenes',
      'Reporte mensual de rendimiento y visitas',
    ],
    excludes: [
      'Rediseños completos o nuevas funcionalidades mayores',
    ],
    ctaLabel: 'Activar Cuidado Web',
    ctaContext: 'Plan Cuidado Web mensual',
  },
  {
    id: 'marketing-local',
    category: 'marketing',
    name: 'Visibilidad Local',
    eyebrow: 'Marketing técnico · Mín. 3 meses',
    price: 'Desde $490.000 /mes',
    priceNote: 'Inversión publicitaria aparte (cuando aplique)',
    summary: 'SEO local, Google Business Profile y contenido técnico para que te encuentren en tu ciudad.',
    deliveryTime: 'Ciclos mensuales',
    includes: [
      'Optimización continua de Google Business Profile',
      'SEO local on-page y seguimiento en Search Console',
      '2 artículos estratégicos optimizados al mes',
      'Proceso guiado para conseguir reseñas reales',
      'Informe mensual claro de clics, consultas y posiciones',
    ],
    excludes: [
      'Gestión diaria de redes sociales o producción de video',
      'Presupuesto pagado directo a Google o Meta Ads',
    ],
    ctaLabel: 'Consultar Visibilidad Local',
    ctaContext: 'Marketing Técnico — Visibilidad Local',
  },
  {
    id: 'software-ecosistema',
    category: 'software',
    name: 'Software a Medida / Ecosistema',
    eyebrow: 'Ticket alto · Por hitos',
    price: 'Desde $4.500.000 COP',
    priceNote: 'Software desde $4.5M · Ecosistema integral desde $6.0M · Precedido por Diagnóstico',
    summary: 'Sistemas de inventario, ventas, plataformas educativas o integración completa web + CRM + automatización.',
    deliveryTime: 'Desde 4 semanas según alcance',
    includes: [
      'Levantamiento técnico y alcance cerrado por hitos',
      'Entregas semanales verificables',
      'Propiedad y documentación clara del entregable',
      'Capacitación al equipo y acompañamiento post-lanzamiento',
    ],
    excludes: [
      'Licencias o infraestructura cloud de alto volumen (AWS/GCP a nombre del cliente)',
    ],
    ctaLabel: 'Agendar Diagnóstico previo',
    ctaContext: 'Software a Medida / Ecosistema Integral',
  },
];

export const MARKETING_PLANS = [
  {
    name: 'Visibilidad Local',
    price: 'Desde $490.000 /mes',
    desc: 'Google Business Profile optimizado, SEO local, 2 artículos al mes, proceso de reseñas e informe mensual.',
  },
  {
    name: 'Crecimiento',
    price: 'Desde $1.190.000 /mes',
    desc: 'Todo lo anterior más estrategia de contenidos, páginas de aterrizaje, campañas Google/Meta y tracking de conversiones.',
  },
  {
    name: 'Escala',
    price: 'Desde $2.490.000 /mes',
    desc: 'Todo lo anterior más CRM, automatizaciones conectadas, pruebas A/B y reportes semanales.',
  },
] as const;

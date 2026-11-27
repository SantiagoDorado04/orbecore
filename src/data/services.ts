export interface ServiceDetail {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  shortDesc: string;
  priceFrom: string;
  targetAudience: string;
  problem: string;
  quickAnswer: string;
  includes: string[];
  process: { step: string; desc: string }[];
  relatedCaseSlug: string;
  relatedCaseLabel: string;
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: 'paginas-web',
    name: 'Páginas Web que Venden',
    eyebrow: 'Presencia digital',
    headline: 'Sitios web rápidos que convierten visitas en clientes',
    shortDesc: 'Diseño minimalista, SEO local desde el día uno y conexión directa a WhatsApp.',
    priceFrom: 'Desde $690.000 COP',
    targetAudience: 'Pymes, comercios y profesionales que necesitan aparecer en Google y generar consultas reales, no un folleto lento.',
    problem: 'Muchos negocios dependen solo de redes sociales o tienen páginas lentas hechas con plantillas pesadas que nadie encuentra en Google ni entiende en 10 segundos.',
    quickAnswer: 'Diseñamos y programamos sitios web en arquitectura moderna (como Astro) para cargar en menos de 2 segundos, posicionar en búsquedas locales de Colombia y llevar al visitante directo a WhatsApp o agenda.',
    includes: [
      'Arquitectura de información enfocada en conversión (1 CTA claro por pantalla)',
      'SEO técnico completo: metadatos, canonical, sitemap y datos estructurados JSON-LD',
      'Optimización móvil primero (360 px en adelante) y accesibilidad AA',
      'Integración de WhatsApp con mensaje prellenado y medición de eventos',
    ],
    process: [
      { step: '1. Estructura y copy', desc: 'Definimos qué vendes, a quién y qué objeciones debemos responder en la página.' },
      { step: '2. Diseño minimalista', desc: 'Maquetamos sin distracciones: tipografía clara, contraste alto y velocidad.' },
      { step: '3. Desarrollo y SEO', desc: 'Compilamos estático limpio con imágenes optimizadas (AVIF/WebP) y schema.' },
      { step: '4. Lanzamiento medible', desc: 'Publicamos en tu dominio con Search Console y analítica conectados.' },
    ],
    relatedCaseSlug: 'el-doradal',
    relatedCaseLabel: 'El Doradal Snacks — Sitio web con catálogo y enfoque en conversión',
    faqs: [
      { q: '¿En cuánto tiempo queda lista mi página?', a: 'Una Web Esencial toma de 1 a 2 semanas; una Web Profesional multipágina de 3 a 5 semanas.' },
      { q: '¿Necesito entregar textos y fotos?', a: 'Te guiamos con una pauta corta para recopilar tu información real y optimizamos el copy comercial.' },
      { q: '¿Puedo administrar cambios luego?', a: 'Sí, dejamos documentación básica o puedes usar nuestro plan mensual Cuidado Web.' },
      { q: '¿Apareceré en Google de inmediato?', a: 'Dejamos toda la base técnica indexable desde el día 1; el posicionamiento orgánico madura de forma acumulativa en 3 a 6 meses.' },
    ],
  },
  {
    slug: 'software-a-medida',
    name: 'Software a Medida',
    eyebrow: 'Operación ordenada',
    headline: 'Sistemas que reemplazan el Excel y ordenan tu operación',
    shortDesc: 'Inventarios, ventas, plataformas educativas y apps conectadas a la medida de tu flujo.',
    priceFrom: 'Desde $4.500.000 COP',
    targetAudience: 'Empresas en crecimiento que ya manejan inventario, pedidos, estudiantes o procesos internos en hojas de cálculo o sistemas obsoletos.',
    problem: 'Las hojas de Excel se rompen, duplican datos y hacen perder horas buscando información. Los software genéricos cobran mensualidades por funciones que no usas.',
    quickAnswer: 'Construimos aplicaciones web y móviles a la medida de tu operación real usando stacks probados (Laravel, Angular, NestJS, Capacitor JS), con entregas semanales y trazabilidad.',
    includes: [
      'Levantamiento de procesos y alcance cerrado por hitos antes de programar',
      'Control de roles y perfiles por empleado con trazabilidad de cambios',
      'Integración con APIs, almacenamiento en la nube y reportes exportables',
      'Pruebas automatizadas y capacitación para tu equipo',
    ],
    process: [
      { step: '1. Diagnóstico técnico', desc: 'Mapeamos tus flujos actuales para eliminar pasos manuales innecesarios.' },
      { step: '2. Arquitectura y hitos', desc: 'Acordamos módulos, cronograma y presupuesto por etapas claras.' },
      { step: '3. Entregas semanales', desc: 'Pruebas avances reales cada semana en un entorno de revisión.' },
      { step: '4. Despliegue y soporte', desc: 'Migración de datos base, puesta en marcha y acompañamiento.' },
    ],
    relatedCaseSlug: 'invensoft',
    relatedCaseLabel: 'SENA Regional Nariño — INVENSOFT (reemplazó sistema de más de 12 años)',
    faqs: [
      { q: '¿Siempre se requiere Diagnóstico previo?', a: 'Sí, para software a medida un diagnóstico previo evita malentendidos y fija el alcance real por hitos.' },
      { q: '¿Pueden conectarlo a nuestro sistema o facturación actual?', a: 'Sí, integramos APIs REST, bases de datos SQL/NoSQL y servicios en la nube.' },
      { q: '¿Funciona en celular además de computador?', a: 'Desarrollamos web responsive y aplicaciones multiplataforma con Capacitor JS cuando el caso lo requiere.' },
      { q: '¿Cómo se controla la calidad?', a: 'Usamos control de versiones, pruebas y revisiones semanales antes de pasar a producción.' },
    ],
  },
  {
    slug: 'automatizacion-whatsapp',
    name: 'Automatización y Ventas por WhatsApp',
    eyebrow: 'Respuesta inmediata',
    headline: 'Deja de perder pedidos en chats desordenados',
    shortDesc: 'Catálogo WhatsApp Business, respuestas rápidas, etiquetas y flujos conectados.',
    priceFrom: 'Desde $149.900 COP',
    targetAudience: 'Negocios que ya reciben consultas diarias por WhatsApp o Instagram pero responden tarde o pierden el seguimiento.',
    problem: 'Responder manualmente lo mismo 40 veces al día consume tiempo y hace que clientes listos para comprar se enfríen.',
    quickAnswer: 'Organizamos tu WhatsApp Business con catálogo estructurado, respuestas rápidas, mensajes de bienvenida/ausencia y enlaces desde tu web en 48 horas hábiles.',
    includes: [
      'Perfil de empresa completo y catálogo de productos/servicios',
      'Mensajes de bienvenida, ausencia y banco de respuestas rápidas',
      'Sistema de etiquetas para seguimiento de ventas (nuevo, cotizado, pagado)',
      'Enlace directo con texto prellenado por servicio y código QR',
    ],
    process: [
      { step: '1. Revisión del catálogo', desc: 'Recibimos tu lista de productos/servicios y preguntas frecuentes.' },
      { step: '2. Configuración en 48 h', desc: 'Estructuramos mensajes, etiquetas y catálogo sin interrumpir tu línea.' },
      { step: '3. Entrega y guía', desc: 'Recibes tu guía de uso diario y enlaces listos para compartir.' },
    ],
    relatedCaseSlug: 'el-doradal',
    relatedCaseLabel: 'El Doradal Snacks — Flujo comercial directo para incrementar pedidos',
    faqs: [
      { q: '¿Pierdo mis chats actuales al configurar WhatsApp Business?', a: 'No, si realizas el respaldo previo siguiendo nuestra guía antes de migrar.' },
      { q: '¿Incluye bots con inteligencia artificial?', a: 'El plan base WhatsApp Vende ($149.900) cubre automatización nativa de WhatsApp Business; flujos API avanzados se cotizan aparte.' },
      { q: '¿Puedo combinarlo luego con una página web?', a: 'Sí, es el primer paso ideal antes de lanzar tu Web Esencial o Profesional.' },
    ],
  },
  {
    slug: 'marketing-digital',
    name: 'Marketing Técnico y SEO Local',
    eyebrow: 'Tráfico con intención',
    headline: 'Que te encuentren en Google quienes ya buscan lo que vendes',
    shortDesc: 'Google Business Profile, SEO local, analítica de conversiones y campañas medibles.',
    priceFrom: 'Desde $490.000 /mes',
    targetAudience: 'Negocios con sitio web o punto de atención que quieren captar clientes orgánicos y medir exactamente de dónde llegan las ventas.',
    problem: 'Publicar en redes sin estrategia ni medición cuesta tiempo y dinero sin saber qué canal realmente genera clientes.',
    quickAnswer: 'Como estudio de desarrollo, nuestro marketing es técnico: posicionamiento local en Google y buscadores con IA, medición de eventos reales y páginas de aterrizaje rápidas.',
    includes: [
      'Optimización de Google Business Profile y consistencia NAP',
      'SEO local on-page, enlazado interno y datos estructurados',
      '2 artículos mensuales enfocados en intención de compra en Colombia',
      'Configuración de analítica y seguimiento de conversiones (WhatsApp y formularios)',
    ],
    process: [
      { step: '1. Auditoría de visibilidad', desc: 'Revisamos cómo apareces hoy en Google, Maps y Search Console.' },
      { step: '2. Base técnica y perfil', desc: 'Corregimos estructura web y optimizamos tu perfil de negocio.' },
      { step: '3. Contenido y reseñas', desc: 'Publicamos guías útiles y activamos sistema para reseñas verificables.' },
      { step: '4. Medición mensual', desc: 'Entregamos reporte claro de impresiones, clics y conversiones.' },
    ],
    relatedCaseSlug: 'clean-usa',
    relatedCaseLabel: 'CLEAN USA — Posicionamiento local y cotizador online en Buffalo, NY',
    faqs: [
      { q: '¿Incluye manejo diario de Instagram o TikTok?', a: 'No; nos enfocamos en marketing técnico (SEO local, analítica, páginas de aterrizaje y campañas medibles).' },
      { q: '¿La pauta publicitaria está incluida en el valor mensual?', a: 'No, la inversión en pauta se paga directamente a Google o Meta desde la cuenta del cliente.' },
      { q: '¿Cuál es el tiempo mínimo recomendado?', a: 'Mínimo 3 meses para consolidar métricas de búsqueda local y optimización.' },
    ],
  },
  {
    slug: 'ecosistema-digital',
    name: 'Ecosistema Digital Integral',
    eyebrow: 'Diferenciador Orbecore',
    headline: 'Web, software, WhatsApp y analítica funcionando como una sola pieza',
    shortDesc: 'La solución completa para empresas que quieren escalar sin piezas sueltas.',
    priceFrom: 'Desde $6.000.000 COP',
    targetAudience: 'Empresas consolidadas que necesitan unificar captación de clientes, operación interna y automatización bajo un mismo equipo técnico.',
    problem: 'Contratar a una persona para la web, otra para el software y otra para campañas genera sistemas desconectados donde nadie responde por el resultado final.',
    quickAnswer: 'Diseñamos e implementamos tu ecosistema completo: sitio web que capta, WhatsApp/CRM que atiende y software interno que registra ventas e inventario en un solo flujo.',
    includes: [
      'Diagnóstico Digital profundo y arquitectura completa del ecosistema',
      'Sitio web rápido + SEO técnico conectado a tus canales de venta',
      'Software a medida o módulos de operación conectados por API',
      'Tablero de métricas e historial de conversiones centralizado',
    ],
    process: [
      { step: '1. Diagnóstico integral', desc: 'Mapeamos cada punto de contacto desde que el cliente te busca hasta que compra.' },
      { step: '2. Diseño del ecosistema', desc: 'Definimos qué va en web, qué en WhatsApp y qué en software interno.' },
      { step: '3. Implementación por fases', desc: 'Lanzamos primero lo que genera ingresos rápidos y conectamos la operación.' },
      { step: '4. Evolución continua', desc: 'Medimos cuellos de botella reales y optimizamos con datos.' },
    ],
    relatedCaseSlug: 'mybeeweb',
    relatedCaseLabel: 'Bee Languages Academy — MyBeeWeb (plataforma de gestión y aprendizaje para +500 estudiantes)',
    faqs: [
      { q: '¿Es obligatorio construir todo al mismo tiempo?', a: 'No, diseñamos el mapa completo y ejecutamos por fases priorizando retorno rápido.' },
      { q: '¿Cómo iniciamos un ecosistema integral?', a: 'Siempre con el Diagnóstico Digital ($290.000, abonable al proyecto) para levantar procesos con precisión.' },
    ],
  },
];

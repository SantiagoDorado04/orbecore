# ORBECORE — Guía maestra de refactorización a Astro + Cloudflare

> **Propósito:** este documento es la fuente única de verdad para que una IA (Claude Code, Cursor, etc.) migre `orbecore` de un `index.html` estático a un sitio multipágina en **Astro**, con diseño minimalista de alto impacto, SEO/GEO de primer nivel y despliegue en **Cloudflare**. También define la estrategia comercial (ofertas, precios, asesoría pagada) que el sitio debe comunicar.
>
> **Fecha de redacción:** 26-nov-2026 · **Mercado:** Colombia (con clientes en USA) · **Idioma del sitio:** español (`es-CO`)

---

## Índice

0. [Prompt maestro para la IA](#0-prompt-maestro-para-la-ia)
1. [Diagnóstico del sitio actual](#1-diagnóstico-del-sitio-actual)
2. [Estrategia de negocio: posicionamiento, ofertas y precios](#2-estrategia-de-negocio)
3. [Arquitectura del sitio (URLs)](#3-arquitectura-del-sitio)
4. [Contenido y wireframes por página](#4-contenido-y-wireframes-por-página)
5. [Dirección visual y motion](#5-dirección-visual-y-motion)
6. [Stack técnico Astro](#6-stack-técnico-astro)
7. [SEO, SEO local y GEO (buscadores con IA)](#7-seo-seo-local-y-geo)
8. [Rendimiento y accesibilidad](#8-rendimiento-y-accesibilidad)
9. [Conversión y analítica](#9-conversión-y-analítica)
10. [Despliegue en Cloudflare y migración](#10-despliegue-en-cloudflare-y-migración)
11. [Legal y cumplimiento en Colombia](#11-legal-y-cumplimiento-en-colombia)
12. [Imágenes y materiales que debes conseguir](#12-imágenes-y-materiales-que-debes-conseguir)
13. [Plan de ejecución por fases y Definition of Done](#13-plan-de-ejecución-y-definition-of-done)
14. [Supuestos y preguntas abiertas](#14-supuestos-y-preguntas-abiertas)
- [Anexo A — Datos reales del negocio a preservar](#anexo-a--datos-reales-del-negocio-a-preservar)

---

## 0. Prompt maestro para la IA

Pega esto al iniciar la sesión junto con este archivo, el `index.html` actual y la carpeta de imágenes:

```text
Eres un ingeniero frontend senior (Astro, Tailwind, SEO técnico) y un estratega de
conversión. Lee COMPLETO ORBECORE_GUIA_ASTRO.md antes de escribir código.

Objetivo: migrar el sitio estático actual (index.html) a un proyecto Astro multipágina,
minimalista, ultra rápido, con SEO/GEO excelente, listo para desplegar en Cloudflare.

Reglas innegociables:
1. NO inventes datos: ni clientes, ni métricas, ni testimonios, ni precios, ni direcciones.
   Si falta un dato usa el marcador [[POR CONFIRMAR: ...]] y lístalo al final en TODO.md.
2. Preserva los datos reales del Anexo A (contacto, equipo, casos). Reescribe el copy
   para vender mejor, pero sin cambiar hechos.
3. Usa SIEMPRE las versiones estables más recientes de Astro, Tailwind y dependencias.
   Antes de instalar, consulta la documentación oficial vigente (la sintaxis cambia entre
   versiones mayores). No fijes versiones de memoria.
4. Cero dependencias pesadas en cliente: sin Three.js, sin Tailwind por CDN, sin Lucide por
   unpkg@latest, sin frameworks de UI salvo que una isla lo justifique. JS inicial < 50 KB.
5. Respeta presupuestos de rendimiento (sección 8) y accesibilidad WCAG 2.2 AA.
6. Respeta prefers-reduced-motion y ahorro de datos en todas las animaciones.
7. Trabaja por fases (sección 13). Al terminar cada fase: build limpio, Lighthouse móvil,
   y un resumen de lo hecho + lo pendiente. No avances si el build falla.
8. Mobile-first. Prueba en 360, 390, 768, 1280 y 1536 px.

Entrega: repositorio Astro funcional, README con instrucciones, TODO.md con pendientes
y un reporte de Lighthouse por página principal.
```

---

## 1. Diagnóstico del sitio actual

Revisé el `index.html` (≈124 KB, una sola página). Lo bueno y lo que hay que corregir:

### Lo que funciona (conservar)
- Propuesta clara de "ecosistema digital" y un diferenciador real (software + web + marketing + automatización).
- Casos reales con contexto (SENA Nariño / INVENSOFT, Bee Languages / MyBeeWeb, Universidad Mariana, El Doradal, CLEAN USA).
- CTA de WhatsApp siempre visible, equipo con perfiles técnicos concretos, paleta azul/oscura coherente con el logo.

### Problemas técnicos (afectan SEO y velocidad)
| # | Problema | Impacto | Solución en Astro |
|---|----------|---------|-------------------|
| 1 | Tailwind por **CDN** (`cdn.tailwindcss.com`) en producción | Bloquea render, no recomendado para producción | Tailwind compilado en build |
| 2 | **Three.js r128** completo (~600 KB) solo para un fondo | LCP/INP malos, batería en móvil | Orbe en SVG/CSS o canvas 2D < 15 KB |
| 3 | `lucide@latest` desde unpkg (sin versión fija) | Frágil: puede romperse sin aviso | Iconos SVG inline en build |
| 4 | **Splash screen** que tapa el contenido al cargar | Retrasa LCP, sube rebote | Eliminar; hero visible de inmediato |
| 5 | Una sola URL | Solo puede posicionar un conjunto de palabras clave | Sitio multipágina (sección 3) |
| 6 | Sin `canonical`, sin `og:image`, sin JSON-LD, sin sitemap/robots | Previews pobres, sin datos estructurados | Componente SEO + schema (sección 7) |
| 7 | `<title>` de ~76 caracteres; `meta keywords` | Título truncado en Google; keywords ya no se usan | Títulos ≤ 60 car.; quitar keywords |
| 8 | Logo de Bee Languages cargado por **hotlink** (`mybeeweb.com/assets/...`) | Se rompe si ellos cambian algo | Descargar (con permiso) y servir local |
| 9 | Dominio `orbecore.netlify.app` (y `orbecore.github.io`) | Sin autoridad de marca, poco profesional | Dominio propio (sección 10) |
| 10 | Imágenes sin optimizar, nombres genéricos (`image.png`, `image copy.png`) | Peso alto, SEO de imágenes nulo | `astro:assets` → AVIF/WebP + nombres descriptivos |

### Problemas de **credibilidad y conversión** (corregir antes de lanzar)
1. **El testimonio de CLEAN USA ("Absolutely thrilled with CLEAN…") elogia el servicio de limpieza, no tu trabajo web.** Presentarlo como testimonio de Orbecore puede resultar engañoso. Reemplázalo por una frase del dueño sobre el sitio/cotizador (o quítalo).
2. **"100% clientes satisfechos" y "3 países alcanzados"**: solo conserva afirmaciones que puedas demostrar. Preferible: métricas concretas por caso ("de 12 años de sistema antiguo a…", "+500 estudiantes usando la plataforma").
3. **Logos de clientes** (SENA, Universidad Mariana, etc.): confirma por escrito que puedes mostrarlos. Con entidades públicas/universidades suele haber lineamientos de uso de marca; si no hay permiso, usa texto ("Proyecto para SENA Regional Nariño") sin logo.
4. **Experiencia inconsistente**: el sitio dice "+2 años" (Santiago) y "+4 años" (Daniel); tú mencionas 3. Unifica el mensaje ("equipo con +X años combinados") y úsalo igual en todo el sitio.
5. **Todo dice "gratis"** (cotización, asesoría, diagnóstico): esto atrae curiosos y devalúa tu criterio. Ver sección 2.3.
6. **Copy genérico**: "software a medida, sitios web, ecosistemas…" no le dice al comerciante qué obtiene en 30 segundos.

---

## 2. Estrategia de negocio

### 2.1 Posicionamiento

**Principio:** no vendes horas de programación ni "tecnología"; vendes **resultados que un comerciante entiende en 30 segundos**: *más clientes que te encuentran, ventas ordenadas por WhatsApp, control de tu negocio sin Excel*.

- **Cliente ideal (ICP) inicial:** pymes y negocios locales colombianos que ya venden por WhatsApp/redes y manejan inventario o ventas en Excel o cuaderno (comercio, veterinarias/agro, educación, alimentos, servicios). Sector donde ya tienes casos: agro, educación, alimentos.
- **Promesa central (3 opciones para A/B test):**
  - A. *"Tu negocio, ordenado y vendiendo en digital."*
  - B. *"Sitios web, WhatsApp y sistemas que hacen que tu negocio venda más y trabaje menos."*
  - C. *"Digitalizamos tu negocio. Tú te enfocas en vender."*
- **Subtítulo:** "Estudio de desarrollo en Colombia. Creamos tu presencia digital, automatizamos tu operación y medimos el resultado."
- **Diferenciador:** el "ecosistema" (todo conectado), pero **se explica después** del problema/solución, no como lo primero. Lo primero es el dolor y el resultado.
- **Marketing "técnico" como nicho:** como equipo de desarrollo, tu ventaja en marketing no es hacer posts; es **SEO, analítica, tracking, automatización y CRM**. Evita competir en commodity de "manejo de redes".

### 2.2 Escalera de ofertas (de menor a mayor compromiso)

> ⚠️ **Los precios son propuestas de partida, no datos de mercado verificados.** Valídalos con 3–5 conversaciones reales con clientes y ajusta. Todos en COP. Define si incluyen IVA (consulta con tu contador) y escríbelo en la página de planes.

| Nivel | Oferta | Qué incluye (resumen) | Precio propuesto | Rol estratégico |
|------|--------|----------------------|------------------|-----------------|
| 0 | **Test de madurez digital** (autoservicio, 2 min) | Cuestionario web → resultado + recomendación | Gratis | Captura leads calificados sin consumir tu tiempo |
| 1 | **WhatsApp Vende** *(tu Oferta 2)* | Perfil Business, catálogo, respuestas rápidas, bienvenida/ausencia, etiquetas, enlace y QR | **$149.900** | Puerta de entrada de bajo riesgo → luego vende web |
| 2 | **Diagnóstico Digital** (asesoría **pagada**) | Cuestionario previo + sesión de 90 min + informe PDF + hoja de ruta a 90 días | **$290.000** *(100% abonable a un proyecto ≥ $1.5M si lo contratan en 15 días)* | Filtra, cobra tu criterio y precalifica |
| 3a | **Web Esencial** *(tu Oferta 1 mejorada)* | 1 página profesional, SEO base, WhatsApp, responsive, analítica | **$690.000 – $890.000** | Entrada web |
| 3b | **Web Profesional** | 5–7 páginas, SEO local, blog base, Google Business Profile, analítica y eventos | **$1.500.000 – $2.500.000** | Producto principal |
| 3c | **Tienda / Catálogo** | Catálogo o tienda con pagos (Wompi/ePayco/Mercado Pago), pedidos por WhatsApp | **$2.800.000 – $4.500.000** | Ticket alto web |
| 4 | **Cuidado Web** (mensual) | Hosting, actualizaciones, respaldos, 1 h de cambios/mes, informe mensual | **$79.900 – $149.900 /mes** | Ingreso recurrente |
| 5 | **Marketing técnico** (mensual, mín. 3 meses) | Ver 2.4 | **Desde $490.000 /mes** | Recurrente de mayor valor |
| 6 | **Software a medida / Ecosistema integral** | Siempre precedido por Diagnóstico pagado; alcance cerrado por hitos | **Desde $4.500.000** (software) / **desde $6.000.000** (ecosistema) | Ticket alto |
| 7 | **Orbecore Control** (producto SaaS) | Ver 2.5 | Suscripción (ver 2.5) | Escalable — **aún no vender como disponible** |

**Opinión directa sobre tus precios actuales:**
- **$500.000 por una web** es defendible *solo* como precio de lanzamiento **con tope** (ej. "primeros 5 cupos" o "hasta 31-ene") y a cambio de **testimonio + permiso de portafolio**. Sin tope, se convierte en tu precio real y es difícil subirlo después. Cuando lo cierres, sube a la tabla de arriba.
- **$149.900 (WhatsApp)** tiene margen estrecho. Hazlo viable con un **alcance cerrado** (checklist fijo, máximo 2 rondas de ajustes, entrega en 48 h). Es un excelente *gancho*, no tu negocio principal.
- **$449.900 (Control de mi Negocio):** un pago único por software con inventario + ventas + reportes + panel es difícil de sostener (hosting, soporte, bugs). Mejor **suscripción** (ver 2.5).

### 2.3 Asesoría pagada (reemplaza "gratis")

El diagnóstico gratuito atrae a quien quiere ideas gratis. Estructura recomendada:

1. **Llamada de 15 min (gratis, solo calificación):** ¿qué vendes?, ¿cuánto factura aprox.?, ¿qué te duele? Si no hay encaje, lo dices con respeto.
2. **Diagnóstico Digital — $290.000:**
   - Cuestionario previo (15 preguntas) · sesión de 90 min por videollamada.
   - **Entregable:** informe PDF de 8–12 páginas: auditoría de web, Google Business Profile, WhatsApp, redes y procesos; 3 prioridades con impacto estimado; hoja de ruta a 90 días con presupuesto orientativo.
   - **Garantía de valor:** el pago se abona 100% a un proyecto ≥ $1.5M contratado en 15 días.
3. **Hoja de Ruta de Automatización — $890.000 a $1.500.000** (empresas con 5+ empleados): taller de procesos, diagramas, estimación de ahorro/ROI y cotización de implementación.
4. **Publica un informe de ejemplo** (PDF con datos ficticios) en `/asesoria/`: es el mejor argumento de venta para justificar el precio.

**Flujo de pago (sin depender de Stripe):** reservar horario (Cal.com/Calendly) → enlace de pago (Wompi, Mercado Pago, ePayco o Bold; verifica comisiones vigentes) → cuestionario previo. Fase 1 puede ser manual (WhatsApp + enlace de pago); automatizar en Fase 2.

### 2.4 Planes de marketing técnico (mensuales)

| Plan | Precio propuesto | Incluye |
|------|------------------|---------|
| **Visibilidad Local** | desde $490.000/mes | Google Business Profile optimizado, SEO local, 2 artículos/mes, reseñas (proceso), informe mensual |
| **Crecimiento** | desde $1.190.000/mes | Lo anterior + estrategia de contenidos, gestión de campañas (Google/Meta), páginas de aterrizaje, tracking de conversiones |
| **Escala** | desde $2.490.000/mes | Lo anterior + CRM/automatizaciones, pruebas A/B, reportes semanales |

Reglas: inversión publicitaria **aparte** (paga el cliente directo a Google/Meta); contrato mínimo 3 meses; el contenido de redes requiere capacidad (diseño/video): subcontrata o no lo ofrezcas aún. **No lances los 3 planes a la vez** si no tienes capacidad: empieza con *Visibilidad Local* y *Cuidado Web*.

### 2.5 ¿Desarrollar un producto? — recomendación

Mencionas que no tienes productos propios aún y que "Control de mi Negocio" es una idea. Además, en tu carpeta hay un `orboxy.html` que no revisé: **¿es parte de esta idea?** (ver sección 14).

**Recomendación: sí, pero validando antes de construir.**
- Un producto recurrente complementa los proyectos por encargo y te da ingresos estables.
- **No lo publiques como "disponible".** Publícalo como **"Piloto fundador — cupos limitados"** con lista de espera.
- **Prueba de validación (30 días):** 10 conversaciones con comerciantes + **3 preventas** (aunque sea con depósito simbólico). Si hay 0 preventas, no construyas todavía.
- **MVP sugerido:** registro de ventas, inventario básico, reporte diario/semanal, panel admin; multi-negocio (multi-tenant). Dado tu stack (Laravel + Livewire / Angular + NestJS) es construible en ~4–6 semanas.
- **Modelo:** setup $199.900–$449.900 + **suscripción $59.900–$99.900/mes**. Piloto fundador: setup reducido y precio congelado a cambio de feedback y testimonio.
- **Cuidado con la propiedad intelectual:** si piensas reutilizar ideas/código de INVENSOFT o MyBeeWeb, confirma contractualmente de quién es el código antes.
- En el sitio: página `/productos/orbecore-control/` con la promesa, capturas/maquetas y formulario de lista de espera. Nada de precios finales hasta validar.

### 2.6 Reglas de precio y venta
- **Muestra precios "desde"** en `/planes/`: transparencia filtra curiosos y es lo que los asistentes de IA citan.
- **Nunca descuentes cobrando lo mismo por menos alcance sin decirlo:** si piden rebaja, **quita alcance**, no valor.
- **50% anticipo** / 50% contra entrega (proyectos grandes por hitos). Contrato corto + documento de alcance + máximo 2–3 rondas de revisiones; cambios fuera de alcance = cotización aparte.
- **Ancla alta primero:** en la tabla de planes el plan medio debe verse como la opción lógica.
- **Pide testimonio y enlace de crédito** ("Desarrollado por Orbecore", con enlace) en cada sitio entregado: es tu mejor backlink (sección 7).
- Facturación: consulta con tu contador sobre RUT/IVA/factura electrónica según tu situación.

---

## 3. Arquitectura del sitio

URLs en español, minúsculas, sin tildes, con guiones y **barra final consistente** (`trailingSlash: 'always'`).

```text
/                                   Inicio
/servicios/                         Hub de servicios
  /servicios/paginas-web/           Sitios web que venden
  /servicios/software-a-medida/     Software a medida
  /servicios/automatizacion-whatsapp/  Ventas por WhatsApp y automatización
  /servicios/marketing-digital/     SEO local, campañas, analítica
  /servicios/ecosistema-digital/    Ecosistema integral
/planes/                            Planes y precios (todas las ofertas)
/asesoria/                          Diagnóstico Digital (pagado) + muestra de informe
/portafolio/                        Casos de éxito
  /portafolio/[slug]/               Un caso por proyecto (invensoft, mybeeweb, universidad-mariana, el-doradal, clean-usa)
/productos/orbecore-control/        Producto en validación + lista de espera
/nosotros/                          Equipo, historia, valores
/blog/                              Artículos (SEO de contenido)
  /blog/[slug]/
/recursos/                          Plantillas/checklists descargables (captura de leads) — Fase 3
/contacto/                          Formulario + WhatsApp + correo
/gracias/                           Confirmación (noindex)
/politica-de-privacidad/
/terminos-y-condiciones/
/404
```

### Mapa de palabras clave (hipótesis — validar en Search Console / Planificador de Google Ads)
| Página | Keyword principal | Secundarias | Intención |
|--------|------------------|-------------|-----------|
| `/` | desarrollo de software y páginas web en Colombia | transformación digital pymes, ecosistema digital | Comercial |
| `/servicios/paginas-web/` | diseño de páginas web para empresas Colombia | página web para negocio, sitio web que vende | Comercial |
| `/servicios/software-a-medida/` | desarrollo de software a medida Colombia | sistema de inventario y ventas, software para pymes | Comercial |
| `/servicios/automatizacion-whatsapp/` | catálogo WhatsApp Business / automatizar ventas por WhatsApp | respuestas rápidas, mensaje de bienvenida | Comercial/Informativa |
| `/servicios/marketing-digital/` | SEO local Colombia / marketing digital para pymes | Google Business Profile, campañas Google Ads | Comercial |
| `/planes/` | precio página web Colombia | cuánto cuesta una página web | Transaccional |
| `/asesoria/` | asesoría transformación digital empresas | diagnóstico digital pymes | Transaccional |
| Blog | long-tail informativo (ver 7.6) | — | Informativa |

**Landings locales** (`/desarrollo-web-pasto/`, `/software-a-medida-pasto/`): créalas **solo si** operas realmente desde esa ciudad (tu portafolio sugiere Pasto/Nariño: confírmalo) y **cada una con contenido único y sustancial** (casos locales, mapa, testimonios). Páginas calcadas cambiando solo el nombre de la ciudad son "doorway pages" y penalizan.

---

## 4. Contenido y wireframes por página

> Tono: profesional, cercano, tuteo, frases cortas, sin jerga. Cada sección responde: *¿qué gano yo?* Un solo CTA primario por pantalla.

### 4.1 Inicio (`/`)
1. **Header** sticky transparente→sólido al hacer scroll. Logo · Servicios · Planes · Portafolio · Nosotros · Blog · **[Agendar diagnóstico]** (primario). Menú móvil a pantalla completa.
2. **Hero:** H1 (opción A/B/C de 2.1) · subtítulo · CTAs: **[Agendar diagnóstico]** + **[Ver planes y precios]** · línea de confianza (*Clientes en Colombia y USA · Respuesta en 24 h hábiles · Alcance y precio claros*). Fondo: **orbe animado** (sección 5.4). Sin splash.
3. **Prueba social:** franja de logos/nombres de clientes (solo con permiso) + 1 cifra real.
4. **Problema → solución:** "3 señales de que tu negocio necesita digitalizarse" (ventas en cuaderno/Excel, clientes que no te encuentran en Google, pierdes pedidos en WhatsApp) con la solución de cada una.
5. **Servicios (bento grid, 4–5 tarjetas):** Web · Software · WhatsApp · Marketing técnico · Ecosistema (tarjeta grande).
6. **Elige tu punto de partida:** 3 tarjetas de la escalera (WhatsApp Vende · Web Esencial/Profesional · Diagnóstico) con precio "desde".
7. **Cómo trabajamos (4 pasos):** Diagnóstico → Propuesta → Desarrollo con entregas semanales → Lanzamiento y soporte.
8. **Casos (3 destacados):** problema → solución → resultado, con capturas.
9. **Ecosistema:** visual de órbita simplificado + 3 beneficios (todo conectado, crecimiento sostenible, resultados medibles). Breve.
10. **Equipo (compacto):** 3 fotos, rol, 1 línea, enlace a `/nosotros/`.
11. **FAQ (8 preguntas):** ¿Cuánto cuesta una página web? ¿Cuánto tarda? ¿Qué necesito para empezar? ¿Incluye dominio y hosting? ¿Qué pasa después de entregar? ¿Trabajan con empresas fuera de Colombia? ¿Por qué cobran el diagnóstico? ¿Cómo se paga?
12. **CTA final:** "Cada semana sin presencia digital es una semana de ventas que se van con tu competencia." → [Agendar diagnóstico] · [WhatsApp].
13. **Footer:** navegación, servicios, contacto, legal, redes, crédito.
14. **Botón flotante de WhatsApp** (con evento de analítica) + **barra CTA inferior en móvil**.

### 4.2 `/servicios/` y subpáginas
Plantilla común: H1 con resultado · para quién es · problema · qué incluye · proceso · precios "desde" con enlace a `/planes/` · 1 caso relacionado · FAQ propia (4–6) · CTA. Cada una 600–1.000 palabras de contenido útil, no relleno.

### 4.3 `/planes/`
Tabs o secciones: **Presencia web** · **WhatsApp** · **Marketing mensual** · **Software y ecosistema** (cotización tras diagnóstico). Tarjetas con "desde $X", qué incluye, qué **no** incluye, tiempo de entrega, botón de reserva. Tabla comparativa. Nota IVA/forma de pago. FAQ de precios. Aquí viven las ofertas de la sección 2.2.

### 4.4 `/asesoria/`
Qué es, a quién le sirve, qué recibes (entregables), cómo funciona (3 pasos), **informe de ejemplo descargable**, precio ($290.000, abonable), garantía de valor, botón de reserva y pago, FAQ.

### 4.5 `/portafolio/` y `/portafolio/[slug]/`
Estructura de caso: **Cliente y contexto → Reto → Solución → Resultado (cifras reales) → Tecnologías → Capturas (desktop + móvil) → Testimonio (con permiso) → CTA** "¿Quieres algo así?". Datos de partida en el Anexo A.

### 4.6 `/productos/orbecore-control/`
Promesa en una línea · 4 funciones (ventas, inventario, reportes, panel) · maqueta/capturas · "Piloto fundador: cupos limitados" · formulario de lista de espera (nombre, negocio, WhatsApp, tipo de negocio) · FAQ. **Sin afirmar disponibilidad.**

### 4.7 `/nosotros/`
Historia breve y honesta · misión/visión/propósito/valores (resumir; hoy son muy largos) · equipo con bio orientada a resultados (la parte personal en 1 línea) · credenciales (Tecnólogo en Análisis y Desarrollo de Software; años de experiencia unificados) · cómo trabajamos.

### 4.8 `/contacto/`
Formulario corto (nombre, WhatsApp, tipo de negocio, ¿qué necesitas?, presupuesto aproximado en rangos) · botón WhatsApp con mensaje prellenado · correo · ciudad/zona de servicio · horario de atención.

### 4.9 Microcopy base
- CTA primario: **"Agendar diagnóstico"** · secundario: **"Ver planes y precios"** · WhatsApp: **"Escríbenos por WhatsApp"**.
- Mensaje prellenado de WhatsApp: `Hola Orbecore, vengo del sitio web y quiero información sobre [servicio].` (parametrizar por página con `?text=`).

---

## 5. Dirección visual y motion

### 5.1 Concepto
**"Minimalismo con un solo momento wow."** Mucho espacio en blanco (oscuro), tipografía grande y segura, una sola luz de acento (el azul de marca) y **un orbe vivo** como firma visual. El lujo se comunica con **restricción**, no con efectos.

Qué se elimina del diseño actual: splash screen, glassmorphism en todas las tarjetas, sombras MD3 pesadas, texto con gradiente animado en cada título, partículas, brillos giratorios en botones, `Three.js`.

### 5.2 Tokens de diseño (punto de partida; la IA puede afinar manteniendo la coherencia)
```css
/* src/styles/global.css — Tailwind v4 usa @theme */
@theme {
  --color-bg:        #05070D;   /* fondo principal */
  --color-surface:   #0B1020;   /* tarjetas */
  --color-surface-2: #111830;
  --color-line:      rgb(255 255 255 / 0.08);   /* bordes hairline */
  --color-text:      #EEF2FF;
  --color-muted:     #8B95AD;
  --color-brand:     #2E78FF;   /* azul actual del logo (orv-500) */
  --color-brand-soft:#8CC0FF;
  --font-sans:    "Inter Variable", system-ui, sans-serif;
  --font-display: "Space Grotesk Variable", "Inter Variable", system-ui, sans-serif;
  --radius-card: 16px;
}
```
- **Tema:** *dark-first* (el logo tiene "ORBE" en blanco, pensado para fondo oscuro). Opcional: tema claro con `prefers-color-scheme` solo si hay logo para fondo claro (ver sección 12).
- **Tipografía:** H1 `clamp(2.5rem, 6vw, 5rem)`, interlineado 1.05, tracking −0.02em; cuerpo 17–18 px, 1.6. Autohospedada (`@fontsource-variable/*`), máximo 2 familias, precargar solo la principal.
- **Espaciado:** cuadrícula de 8 px; secciones con `padding-block: clamp(80px, 12vw, 160px)`; ancho máx. 1200 px.
- **Componentes:** bordes de 1 px (`--color-line`), radio 12–16 px, **sin sombras fuertes**, hover = cambio sutil de borde/fondo (150–200 ms).
- **Color:** un solo acento. El brillo del hero es el único degradado permitido. Contraste de texto ≥ 4.5:1.

### 5.3 Layout "bento" y jerarquía
- Servicios y beneficios en **bento grid** (tarjetas de tamaños distintos, 12 columnas en desktop, 1 columna en móvil).
- Números/cifras grandes en tipografía display; etiquetas (eyebrow) en mayúscula pequeña con acento.
- Capturas de proyectos dentro de marcos de dispositivo hechos en CSS (no imágenes de marco).

### 5.4 Los 3 momentos "wow" (máximo)
1. **Orbe del hero** — esfera/anillos orbitales que responden suavemente al cursor (en móvil, giro lento automático).
   - Implementación: **SVG + CSS** (cero JS) como base; mejora progresiva con **canvas 2D** (≤ 200 partículas sobre una esfera, rotación + parallax con el mouse), inicializado con `requestIdleCallback`, pausado fuera de pantalla (`IntersectionObserver`), **desactivado** con `prefers-reduced-motion` o `navigator.connection.saveData`.
   - Si se quiere WebGL: shader propio o librería ligera (p. ej. OGL), importada dinámicamente solo en escritorio. **Prohibido** cargar Three.js completo.
2. **Revelado al hacer scroll** — elementos suben 16 px y aparecen (500–700 ms, una sola vez). Usar CSS `animation-timeline: view()` como mejora progresiva con *fallback* de `IntersectionObserver` (~1 KB).
3. **Test de madurez digital interactivo** (en `/` o `/recursos/`) — 5 preguntas con barra de progreso que termina recomendando un plan y pidiendo el WhatsApp. Es "wow" **y** captura leads (sección 9). Isla Astro ligera (vanilla JS o Preact).

Extras permitidos si no comprometen rendimiento: transiciones de página con **View Transitions** de Astro (solo `opacity`/`transform`), contadores animados (una vez), marquee suave de logos, botón magnético sutil en CTA principal (solo desktop).

### 5.5 Reglas de motion
- Solo animar `transform` y `opacity`. Duraciones: micro 150–200 ms · entrada 500–700 ms · nada > 1 s salvo el orbe.
- Easing único en todo el sitio: `cubic-bezier(0.2, 0, 0, 1)`.
- `@media (prefers-reduced-motion: reduce)` → sin movimiento, orbe estático.
- Ninguna animación bloquea la interacción ni retrasa el LCP.

### 5.6 Móvil
- Áreas táctiles ≥ 44×44 px · tipografía legible sin zoom · **barra inferior fija** con [WhatsApp] + [Agendar] (se oculta al enfocar formularios).
- Menú a pantalla completa, cierre con tecla Esc y atrapa el foco.
- Probar en 360×800, 390×844, 768×1024, 1280×800, 1536×864.

---

## 6. Stack técnico Astro

### 6.1 Decisiones
| Tema | Decisión |
|------|----------|
| Framework | **Astro** (última versión estable; verificar docs vigentes) — salida **estática** (`output: 'static'`). No se necesita adaptador de Cloudflare para sitio 100% estático |
| Estilos | **Tailwind CSS** vía plugin de Vite (`@tailwindcss/vite`) — sin CDN |
| Interactividad | Islas mínimas (vanilla TS o Preact). Sin React/Vue salvo justificación |
| Contenido | **Content Collections** (blog, portafolio, servicios) con Zod |
| Imágenes | `astro:assets` (`<Image />`/`<Picture />`) → AVIF/WebP, `width/height` siempre |
| Iconos | SVG inline (p. ej. paquete Lucide en build, no por CDN) |
| Fuentes | Autohospedadas (Fontsource variable) |
| SEO | `@astrojs/sitemap` + componente `SEO.astro` propio + JSON-LD |
| Transiciones | Enrutador de View Transitions de Astro (consultar nombre actual del componente en docs) |
| Lenguaje | TypeScript estricto |
| Calidad | ESLint + Prettier + `astro check` + Lighthouse CI |

### 6.2 Estructura de carpetas
```text
orbecore/
├─ astro.config.mjs
├─ wrangler.jsonc
├─ package.json
├─ TODO.md                     # pendientes [[POR CONFIRMAR]]
├─ public/
│  ├─ favicon.svg  favicon.ico  apple-touch-icon.png
│  ├─ robots.txt   llms.txt    _headers   _redirects
│  └─ og/default.png           # 1200×630
├─ src/
│  ├─ assets/                  # imágenes originales (se optimizan en build)
│  │  ├─ brand/  team/  portfolio/
│  ├─ components/
│  │  ├─ ui/        Button, Eyebrow, Card, Badge, Accordion (details/summary)
│  │  ├─ sections/  Hero, Services, Offers, Process, Cases, Team, FAQ, CTA
│  │  ├─ seo/       SEO.astro, JsonLd.astro, Breadcrumbs.astro
│  │  ├─ effects/   OrbHero.astro, Reveal.astro, StickyCta.astro
│  │  └─ forms/     ContactForm.astro, Quiz.astro
│  ├─ content/
│  │  ├─ blog/  portfolio/  services/
│  ├─ content.config.ts
│  ├─ data/         site.ts, nav.ts, pricing.ts, faq.ts
│  ├─ layouts/      BaseLayout.astro, PostLayout.astro
│  ├─ pages/        (rutas de la sección 3)
│  ├─ scripts/      reveal.ts, orb.ts, analytics.ts
│  └─ styles/       global.css
```

### 6.3 `astro.config.mjs` (base)
```js
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://[[DOMINIO-FINAL]]',     // ej. https://orbecore.com
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: false, defaultStrategy: 'viewport' },
  integrations: [sitemap({ filter: (url) => !url.includes('/gracias/') })],
  vite: { plugins: [tailwindcss()] },
});
```

### 6.4 Datos centralizados (`src/data/site.ts`)
Una sola fuente para nombre, URL, teléfono, correo, redes, ciudad, mensajes de WhatsApp y `sameAs`. Todos los componentes (header, footer, JSON-LD, contacto) leen de aquí → consistencia NAP (nombre/dirección/teléfono) para SEO local.

### 6.5 Content Collections (ejemplo portafolio)
```ts
// src/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    client: z.string(),
    sector: z.string(),
    year: z.number(),
    summary: z.string().max(180),
    services: z.array(z.string()),
    cover: image(),
    gallery: z.array(image()).default([]),
    metrics: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    testimonial: z.object({ quote: z.string(), author: z.string(), role: z.string() }).optional(),
    url: z.string().url().optional(),
    permissionToPublish: z.boolean(),      // guardia: no publicar sin permiso
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string().max(60),
    description: z.string().min(120).max(160),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cover: image().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { portfolio, blog };
```
Las páginas de portafolio **filtran** `permissionToPublish === true && !draft`.

### 6.6 Componente `SEO.astro` (requisitos)
Recibe `title`, `description`, `image`, `canonical`, `type`, `noindex`, `jsonLd`. Debe renderizar: `<title>` (≤ 60), `meta description` (140–160), `canonical` absoluto, `og:*` (incl. `og:locale=es_CO`, `og:image` 1200×630), `twitter:card=summary_large_image`, `robots` (noindex solo en `/gracias/`), `theme-color`, y `<html lang="es-CO">`.

### 6.7 Formularios
- **Fase 1:** enlace a WhatsApp con mensaje prellenado + `mailto:` (sin backend).
- **Fase 2:** formulario → endpoint en un **Worker de Cloudflare** con validación, **Cloudflare Turnstile** (anti-spam) y envío por correo (Resend u otro) + registro en hoja/CRM. No guardar datos sin consentimiento (sección 11).

---

## 7. SEO, SEO local y GEO

> El SEO es acumulativo: espera resultados orgánicos en **3–6 meses**. Lo técnico y el contenido bien hechos desde el día 1 acortan ese tiempo. Ninguna guía garantiza posiciones.

### 7.1 Técnico (obligatorio)
- [ ] HTML semántico, **un solo H1** por página, jerarquía H2–H3 lógica.
- [ ] Título ≤ 60 car. y descripción 140–160 car., **únicos por página**, con la keyword principal al inicio.
- [ ] `canonical` absoluto en todas las páginas; `trailingSlash` consistente; redirección `www` → apex (o viceversa).
- [ ] `sitemap-index.xml` automático; `robots.txt` apuntando al sitemap.
- [ ] Imágenes con `alt` descriptivo, `width/height`, formatos AVIF/WebP, `loading="lazy"` salvo la imagen LCP (`fetchpriority="high"`).
- [ ] Enlazado interno: cada servicio ↔ plan ↔ caso ↔ artículo; breadcrumbs con `BreadcrumbList`.
- [ ] 404 útil con enlaces a las secciones principales.
- [ ] Core Web Vitals en verde (sección 8).
- [ ] Open Graph y Twitter Cards con imagen 1200×630 propia por sección clave.

### 7.2 Datos estructurados (JSON-LD)
| Tipo | Dónde |
|------|-------|
| `Organization` + `ProfessionalService` | Home (global) |
| `WebSite` | Home |
| `BreadcrumbList` | Todas las internas |
| `Service` (+ `Offer` con precio desde) | Páginas de servicio y planes |
| `FAQPage` | Páginas con FAQ (Google limita el rich result a ciertos sitios, pero ayuda a la comprensión semántica e IA) |
| `Article` + `Person` (autor) | Blog |
| `CreativeWork`/`Article` | Casos de portafolio |
| `Review`/`AggregateRating` | **Solo con reseñas reales y verificables** |

Ejemplo base (completar con datos reales; omitir `address` si no hay local físico y usar `areaServed`):
```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://[[DOMINIO]]/#organization",
  "name": "Orbecore",
  "description": "Estudio de desarrollo de software, sitios web y automatización para empresas en Colombia.",
  "url": "https://[[DOMINIO]]/",
  "logo": "https://[[DOMINIO]]/logo.png",
  "image": "https://[[DOMINIO]]/og/default.png",
  "email": "orbecore@gmail.com",
  "telephone": "+57-318-833-2243",
  "areaServed": [{ "@type": "Country", "name": "Colombia" }],
  "address": { "@type": "PostalAddress", "addressLocality": "[[CIUDAD]]", "addressRegion": "[[DEPARTAMENTO]]", "addressCountry": "CO" },
  "sameAs": ["[[LINKEDIN]]", "[[GITHUB]]", "[[INSTAGRAM]]"],
  "knowsAbout": ["Desarrollo de software a medida", "Diseño web", "Automatización de procesos", "SEO"]
}
```

### 7.3 SEO local (Colombia / Nariño)
- Crear y verificar **Google Business Profile** (con local físico o como negocio de área de servicio). Categoría principal: *Desarrollador de software* / *Diseñador web* (verificar nombres vigentes).
- **NAP idéntico** en sitio, Google, LinkedIn y directorios (Páginas Amarillas, Cámara de Comercio de tu ciudad, Clutch/GoodFirms, directorios de Nariño).
- **Reseñas:** pide a cada cliente una reseña en Google (enlace corto directo); responde todas.
- **Backlink estratégico:** en cada sitio que entregues, pie "Sitio desarrollado por **Orbecore**" con enlace a tu sitio. Es el backlink más barato y relevante para una agencia web.
- Contenido con contexto local real (casos en Nariño, eventos, alianzas con cámara de comercio o universidades) en vez de repetir "en Pasto" por todos lados.

### 7.4 GEO — optimizar para buscadores con IA (ChatGPT, Gemini, Perplexity, Claude, AI Overviews)
La IA cita páginas que son **claras, específicas y verificables**:
- **Respuesta primero:** cada página/artículo abre con 2–3 líneas que responden la pregunta ("¿Cuánto cuesta una página web en Colombia? Entre $X y $Y, según…").
- **Publica precios y rangos** (`/planes/`): los asistentes los citan; la opacidad te excluye.
- **Entidad consistente:** mismo nombre, descripción corta y enlaces `sameAs` en todas partes (web, LinkedIn, GitHub, GBP).
- **E-E-A-T:** páginas de autor con credenciales reales (Tecnólogo ADSO, años de experiencia, casos), fecha de publicación **y de actualización** visibles.
- **Estructura extraíble:** H2 en forma de pregunta, listas, tablas comparativas, definiciones de 1–2 frases.
- **Dejar entrar a los rastreadores:** en `robots.txt`, no bloquear rastreadores de búsqueda de IA (p. ej. `OAI-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot`) si quieres aparecer en sus respuestas. **Revisa la configuración de Cloudflare** (gestión de bots / control de rastreadores de IA): puede bloquear rastreadores de IA por defecto y debes decidir conscientemente qué permites.
- **`/llms.txt`** (opcional, bajo costo): resumen en Markdown del sitio y enlaces clave. Su efecto sobre visibilidad **no está demostrado**; trátalo como complemento, no como estrategia.
- **Indexar en Bing:** verifica el sitio en Bing Webmaster Tools (varios asistentes dependen del índice de Bing). IndexNow es opcional.

### 7.5 Herramientas de verificación
Google Search Console (propiedad de **dominio** por DNS) · Bing Webmaster Tools · Cloudflare Web Analytics · Lighthouse CI · Rich Results Test / Schema Validator · PageSpeed Insights.

### 7.6 Plan de contenido inicial (blog) — 10 artículos
Cada uno 900–1.500 palabras, con autor, datos propios y enlaces internos a un servicio y a `/planes/`:
1. ¿Cuánto cuesta una página web en Colombia? (con rangos reales)
2. Cómo configurar el catálogo de WhatsApp Business paso a paso
3. Excel vs. sistema de inventario: cuándo dar el salto
4. ¿Qué es un ecosistema digital para pymes? Ejemplos reales
5. Checklist de SEO local para negocios en Colombia
6. Cómo saber si tu negocio necesita software a medida
7. Página web vs. redes sociales: qué necesita primero tu negocio
8. Qué incluye (y qué no) una página web profesional
9. Cómo automatizar respuestas y pedidos por WhatsApp sin perder el trato humano
10. Caso: cómo reemplazamos un sistema de 12 años (INVENSOFT) — *solo con permiso del cliente*

Publica 2 al mes y **actualiza** los antiguos (la frescura cuenta).

---

## 8. Rendimiento y accesibilidad

### Presupuestos (verificables con Lighthouse CI)
| Métrica | Objetivo (móvil) |
|---------|------------------|
| Lighthouse Performance / SEO / Accesibilidad / Buenas prácticas | **≥ 95 / 100 / ≥ 95 / ≥ 95** |
| LCP | < 2,5 s (meta interna < 1,8 s) |
| INP | < 200 ms |
| CLS | < 0,1 |
| JS inicial (home) | < 50 KB comprimido |
| Peso total home | < 600 KB |
| Peticiones a terceros en carga inicial | 0 (analítica diferida) |

### Reglas
- Imagen LCP con `fetchpriority="high"`; el resto `lazy`. Sin imágenes sin dimensiones (CLS).
- Fuentes autohospedadas con `font-display: swap` y subset latino; precargar 1 archivo.
- Scripts de analítica con `defer`/carga diferida; sin librerías de terceros en el camino crítico.
- Prefetch solo al entrar al viewport; View Transitions sin bloquear navegación.

### Accesibilidad (WCAG 2.2 AA)
- Enlace "Saltar al contenido", landmarks (`header`, `nav`, `main`, `footer`), foco visible, orden de tabulación lógico.
- Contraste ≥ 4.5:1; no transmitir información solo por color.
- Formularios con `label`, errores claros; menú móvil operable con teclado y lector de pantalla.
- Acordeones FAQ con `<details>/<summary>` (accesibles y sin JS).
- `prefers-reduced-motion` respetado.

---

## 9. Conversión y analítica

### 9.1 Embudo
Visita → (Test de madurez / lectura de planes) → **Agendar diagnóstico** o **WhatsApp** → Llamada de 15 min → Diagnóstico pagado → Proyecto.

### 9.2 Principios de conversión
- **Un CTA primario por pantalla** ("Agendar diagnóstico"); WhatsApp como secundario permanente.
- **Prueba social cerca del CTA** (caso, cifra real, logo con permiso).
- **Precios visibles** y alcance explícito (qué incluye / qué no).
- **Manejo de objeciones** en FAQ: precio, tiempo, soporte posterior, propiedad del código/dominio, forma de pago.
- **Reducir fricción:** formulario de máximo 5 campos; el WhatsApp abre con mensaje prellenado por página.
- **Garantía de proceso:** entregas semanales visibles, revisión incluida, alcance escrito.

### 9.3 Eventos de analítica (GA4 y/o Cloudflare Web Analytics)
`whatsapp_click` (con parámetro de página) · `book_click` · `form_submit` · `quiz_start` · `quiz_complete` · `pricing_view` · `case_view` · `download_sample_report` · `waitlist_submit`.
Marcar `form_submit`, `book_click` y `whatsapp_click` como **conversiones**. Capturar **UTM** y guardarlos en el mensaje/CRM para saber qué canal trae clientes.
Si usas cookies de analítica o publicidad, implementa banner de consentimiento (sección 11); Cloudflare Web Analytics funciona sin cookies.

### 9.4 Experimentos iniciales
H1 A/B/C (sección 2.1) · CTA "Agendar diagnóstico" vs "Quiero mi diagnóstico" · posición de la tabla de precios. Medir con ≥ 100 visitas por variante antes de decidir.

---

## 10. Despliegue en Cloudflare y migración

### 10.1 Producto recomendado
Cloudflare recomienda **Workers con Static Assets** para proyectos nuevos (Pages sigue funcionando). Para un sitio Astro 100% estático **no se necesita adaptador** ni código de Worker. *Verifica en la documentación vigente de Cloudflare y Astro antes de ejecutar.*

`wrangler.jsonc`:
```jsonc
{
  "name": "orbecore",
  "compatibility_date": "2026-11-26",   // usar la fecha del día del despliegue
  "assets": {
    "directory": "./dist",
    "not_found_handling": "404-page"
  }
}
```

`public/_headers`:
```text
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: DENY
/_astro/*
  Cache-Control: public, max-age=31536000, immutable
```

### 10.2 Pasos
1. **Repositorio en GitHub** (privado o público) con el proyecto Astro.
2. **Dominio:** registra uno propio (`orbecore.com` si está disponible; si no, `orbecore.co`). Recomendado: gestionarlo en Cloudflare (DNS + registro). Verifica disponibilidad y precios.
3. En Cloudflare: **Workers & Pages → Create → importar repositorio**. Build command: `npm run build` · Deploy command: `npx wrangler deploy`. Cada push a `main` despliega; las ramas generan *preview*.
4. Revisar la URL de preview (`*.workers.dev`) → pasar Lighthouse y QA (sección 13).
5. **Dominio personalizado** en la configuración del Worker (Domains & Routes). Activar HTTPS siempre; añadir regla de redirección `www` → apex.
6. Activar **Web Analytics**, revisar **gestión de bots/rastreadores de IA** y reglas de caché.
7. **Search Console + Bing Webmaster:** verificar dominio por DNS, enviar `sitemap-index.xml`, solicitar indexación de las páginas clave.
8. Crear/verificar **Google Business Profile** y actualizar enlaces en LinkedIn, GitHub, redes y firmas de correo.

### 10.3 Migración desde los dominios actuales
- **`orbecore.netlify.app`:** deja el sitio vivo hasta validar el nuevo; luego configura redirección **301** a las URLs nuevas (en Netlify: `_redirects` o `netlify.toml`). Mapa: `/#servicios` → `/servicios/`, `/#casos-exito` → `/portafolio/`, `/#equipo` → `/nosotros/`, `/#contacto` → `/contacto/`.
- **`orbecore.github.io`:** GitHub Pages **no permite 301 del servidor**. Opciones: despublicar, o dejar una página mínima con `<link rel="canonical">` al dominio nuevo y `meta refresh`.
- Como esos subdominios tienen poca autoridad, la migración implica **riesgo bajo** de pérdida de posicionamiento.

### 10.4 Operación
Backups = el repo. Dependabot/Renovate para dependencias. `npm audit` en CI. Revisión mensual de Search Console (consultas, páginas, Core Web Vitals).

---

## 11. Legal y cumplimiento en Colombia

> No soy abogado; valida estos puntos con uno.

- **Habeas data (Ley 1581 de 2012):** política de tratamiento de datos personales en `/politica-de-privacidad/`, autorización expresa (casilla *sin marcar*) en formularios y quiz, finalidad clara, canal para consultas y reclamos.
- **Cookies/analítica:** si usas cookies de seguimiento, aviso y consentimiento previo; preferible analítica sin cookies cuando sea posible.
- **Términos y condiciones** de servicios (alcance, anticipos, revisiones, propiedad intelectual, soporte, garantías).
- **Contratos** y propiedad intelectual de entregables (clientes anteriores incluidos).
- **Facturación y tributario:** consulta con contador (RUT, IVA, factura electrónica).
- **Uso de marcas de clientes** con autorización escrita.
- Si publicas reseñas o testimonios, hazlo con permiso y sin modificar su sentido.

---

## 12. Imágenes y materiales que debes conseguir

En tu carpeta vi: `DanielCriollo.png`, `image copy.png` (parece duplicado de Daniel), `image.png` (logo SENA), `LuisaDiaz.jpeg`, `SantiagoDorado.jpg`, `orbecore_logo_azul_blanco_1.png`, `orboxy.html`, `index.html`, `README.md`.

Prioridad: **P0** = necesario para lanzar · **P1** = lanzamiento+2 semanas · **P2** = mejora.

| P | Material | Especificaciones | Uso |
|---|----------|------------------|-----|
| P0 | **Logo en SVG** (isotipo + horizontal), versiones para **fondo oscuro y claro**, fondo transparente | SVG vectorial; si no existe, PNG ≥ 1600 px transparente. El actual muestra "ORBE" en blanco: se pierde sobre fondo claro | Header, footer, favicon, OG, JSON-LD |
| P0 | **Favicon / app icons** | SVG + 32×32 + 180×180 + 192 y 512 px | Navegadores, móviles |
| P0 | **Fotos del equipo** (3 personas) | Mismo estilo y fondo, buena luz, mirando a cámara, ≥ 1200×1500 px (4:5), originales sin comprimir. La de Daniel debe ser profesional (la actual es un setup gamer) | `/nosotros/`, home, autor del blog |
| P0 | **Capturas de cada proyecto** (INVENSOFT, MyBeeWeb, Test emprendedor U. Mariana, El Doradal, CLEAN USA) | Escritorio 1440 px + móvil 390 px + 1–2 detalles. **Difuminar datos personales/sensibles** | Casos de portafolio |
| P0 | **Permisos escritos** de clientes para nombre/logo/capturas | Mensaje de WhatsApp/correo basta como evidencia | Legal y credibilidad |
| P0 | **Logos de clientes** (con permiso) | SVG o PNG transparente. **Descargar el de Bee Languages**, no enlazarlo | Franja de prueba social |
| P1 | **Testimonios reales** sobre *tu trabajo* | Nombre, cargo, empresa, foto opcional, consentimiento; ideal video de 20–30 s en vertical | Home, casos, planes |
| P1 | **Métricas reales** por caso | Antes/después: tiempo de búsqueda, ventas por canal, usuarios activos, puntaje Lighthouse, clics en Search Console | Casos |
| P1 | **Fotos de trabajo reales** (4–6) | Equipo trabajando, reuniones con clientes, entregas; no stock | Nosotros, confianza (E-E-A-T) |
| P1 | **Dominio** comprado y acceso a DNS | — | Todo el SEO |
| P1 | **Informe de ejemplo** del Diagnóstico (PDF con datos ficticios) | 8–12 páginas | `/asesoria/` |
| P1 | **Contenido de `orboxy.html`** y de la idea del producto | Wireframes, capturas, nombre definitivo | `/productos/…` |
| P2 | **Video de presentación** (30–60 s) | 1080p, subtitulado, con tu cara explicando qué haces | Home / asesoría |
| P2 | **Imagen OG por sección** | 1200×630 (la IA puede generarla por código) | Redes y mensajería |
| P2 | **Material de marca** | Colores finales, tipografías, tono de voz | Consistencia |

**No necesitas:** ilustraciones ni fotos de stock genéricas (el diseño minimalista usa tipografía, SVG y capturas reales). **No uses** las imágenes de inspiración enlazadas en tu mensaje (están alojadas en un CDN ajeno y probablemente con derechos de terceros); la IA debe recrear esas ideas con componentes propios.

**Nombres de archivo:** descriptivos y en minúsculas, p. ej. `santiago-dorado-melo-desarrollador-orbecore.jpg`, `invensoft-dashboard-inventario.png`.

---

## 13. Plan de ejecución y Definition of Done

### Fase 0 — Decisiones y materiales (1–3 días)
Dominio · confirmar precios iniciales (sección 2.2) · reunir P0 de la sección 12 · responder la sección 14.

### Fase 1 — MVP vendedor (1–2 semanas)
Proyecto Astro + tokens + layouts · Header/Footer/SEO/JSON-LD · **Home** · **/servicios/** (hub) · **/planes/** · **/asesoria/** · **/portafolio/** (listado + 2–3 casos con permiso) · **/contacto/** · legales mínimos · `robots`, sitemap, `_headers` · despliegue en Cloudflare con dominio · Search Console.

### Fase 2 — Profundidad SEO (semanas 3–6)
Subpáginas de servicios · todos los casos · `/nosotros/` · blog con 4–6 artículos · Google Business Profile · formulario con Worker + Turnstile · reserva y pago de diagnóstico automatizados · reseñas y backlinks (crédito en sitios entregados).

### Fase 3 — Crecimiento (mes 2–3 en adelante)
Test de madurez interactivo · `/productos/orbecore-control/` con lista de espera · recursos descargables · versión en inglés para USA (solo si hay demanda) · landings locales únicas · pruebas A/B · 2 artículos/mes.

### Definition of Done (por fase)
- [ ] `npm run build` y `astro check` sin errores ni advertencias relevantes.
- [ ] Lighthouse móvil cumple los presupuestos (sección 8) en Home, Planes, un Servicio y un Caso.
- [ ] Cada página tiene título/description únicos, canonical, OG y JSON-LD válidos (Rich Results Test).
- [ ] Sin `[[POR CONFIRMAR]]` visibles en producción (todos listados en `TODO.md` y resueltos o ocultos).
- [ ] Sin afirmaciones no verificables (métricas, testimonios, logos sin permiso).
- [ ] Prueba manual en iOS Safari y Android Chrome; teclado y lector de pantalla en menú y formularios.
- [ ] Eventos de analítica verificados en tiempo real.
- [ ] Redirecciones y sitemap verificados; Search Console sin errores de cobertura.

---

## 14. Supuestos y preguntas abiertas

Supuestos que hice (corrígelos si no aplican):
1. Operan desde **Pasto/Nariño** (por el portafolio y el perfil del equipo) y atienden toda Colombia y algunos clientes en USA.
2. Aún **no tienes dominio propio**.
3. Los precios de la sección 2 son **propuestas a validar**; no consulté tarifas de mercado actualizadas.
4. El sitio será **en español**; inglés solo si hay demanda.

Preguntas para resolver antes/durante la Fase 0:
1. ¿Qué es **`orboxy.html`**? ¿Es parte del producto o de otra idea?
2. ¿Existe ya algo de "Control de mi Negocio" (aunque sea un prototipo)? ¿De quién es el código de INVENSOFT/MyBeeWeb?
3. ¿Ciudad exacta y si hay **local físico** (define `address` y Google Business Profile)?
4. ¿Qué cliente puede darte **testimonio real** y **permiso de uso** hoy?
5. ¿Cuántos proyectos al mes puedes atender sin sacrificar calidad? (limita cuántos planes lanzar)
6. ¿Facturas con IVA? ¿Qué medios de pago aceptarás (Wompi, ePayco, Mercado Pago, Bold, transferencia)?
7. ¿Quieres que el equipo completo (3 personas) aparezca en el sitio o solo tú como cara principal?

---

## Anexo A — Datos reales del negocio a preservar

> Fuente: `index.html` actual. La IA debe leer el archivo original para el texto completo; este anexo evita pérdidas de datos clave.

**Marca:** Orbecore — "el espacio donde las empresas evolucionan al mundo digital, el orbe tecnológico". Colores: azul `#2E78FF` sobre fondo oscuro `#0A0E1A`.
**Contacto:** WhatsApp `+57 318 833 2243` (`https://wa.me/573188332243`) · correo `orbecore@gmail.com`.
**Misión / Visión / Propósito / Valores** (Innovación, Cercanía, Transparencia, Calidad, Resultados): tomar del `index.html` y **resumir** en frases de 1–2 líneas.

**Equipo:**
- **Santiago Dorado Melo** — Analista y Desarrollador de Software, líder de desarrollo. Fullstack: Laravel + Livewire, Angular + NestJS; apps multiplataforma con Capacitor JS; APIs, almacenamiento en la nube (S3, Firebase, AWS/Google Cloud). Stack: Laravel, Angular, NestJS, Capacitor JS, TypeScript, MySQL.
- **Daniel Criollo** — Ingeniero de Sistemas, Backend PHP. +4 años; APIs, sistemas internos, SaaS; Laravel, Livewire, Alpine.js, Docker, MySQL, Pest/PHPUnit. Enlaces: LinkedIn `danielcriollo`, GitHub `DanielCriollo`, correo `danielcriollo9706@gmail.com`.
- **Luisa Fernanda Diaz Maya** — Analista y Desarrolladora de Software. Angular, Java Spring Boot, Laravel; MongoDB, MySQL; Postman; GitHub y Bitbucket.

**Casos (datos a conservar, sujetos a permiso):**
1. **SENA Regional Nariño — INVENSOFT:** software integral para la Comercializadora Centro Lope; reemplazó un sistema de más de 12 años. Inventario con identificación por placas individuales, ventas optimizadas con trazabilidad, perfiles por empleado, búsqueda rápida. Testimonio: Diana Cañizares, Médica Veterinaria.
2. **Bee Languages Academy — MyBeeWeb:** plataforma de gestión y aprendizaje; modalidades presencial/virtual/híbrida, acceso 24/7, sistema de tiqueteras, control de horas. Academia con 500+ estudiantes. Testimonio: Valentina Fajardo, dueña.
3. **Universidad Mariana:** plataformas de diagnóstico empresarial y software de Test de Habilidades Emprendedoras.
4. **El Doradal Snacks:** sitio web con catálogo, SEO y diseño responsive enfocado en conversión.
5. **CLEAN USA (Buffalo, NY):** sitio bilingüe con sistema de cotización online y posicionamiento local. *(El testimonio actual no aplica: ver sección 1.)*

**Servicios actuales:** Diagnóstico Digital, Software a Medida, Sitios Web que Venden, Marketing Digital, Ecosistema Digital Integral → se reorganizan según las secciones 2 y 3.

---

*Fin del documento. Ante cualquier conflicto entre este documento y el sitio actual, priorizan los datos reales del Anexo A y las reglas del Prompt Maestro.*

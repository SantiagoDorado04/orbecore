# TODO — Pendientes [[POR CONFIRMAR]] antes de producción final

Lista de datos que deben confirmarse con el negocio antes del despliegue definitivo en dominio propio (ver `ORBECORE_GUIA_ASTRO.md` secciones 12 y 14):

- [ ] **[[POR CONFIRMAR: Dominio propio]]** — Comprar/configurar `orbecore.com` o `orbecore.co` y actualizar `site` en `astro.config.mjs`, `src/data/site.ts`, `public/robots.txt` y `public/llms.txt`.
- [ ] **[[POR CONFIRMAR: Ciudad / dirección exacta y Google Business Profile]]** — Confirmar si operan con dirección física en Pasto/Nariño o como área de servicio, para completar `address` en `ProfessionalService` JSON-LD.
- [ ] **[[POR CONFIRMAR: Redes sociales de marca]]** — Añadir URLs reales de LinkedIn, Instagram y GitHub corporativo en `src/data/site.ts` (`sameAs`).
- [ ] **[[POR CONFIRMAR: Permisos escritos de clientes y logos]]** — Los 5 logos ya están descargados localmente y optimizados en `src/assets/portfolio/` (sin hotlinks): SENA, Bee Languages, Universidad Mariana, El Doradal Snacks y CLEAN USA; confirmar autorización escrita de uso de marca.
- [ ] **[[POR CONFIRMAR: Testimonio de CLEAN USA]]** — Conseguir un testimonio real de CLEAN USA sobre el **sitio web / cotizador** desarrollado por Orbecore (se retiró el testimonio anterior que elogiaba el servicio de limpieza).
- [ ] **[[POR CONFIRMAR: Capturas reales de proyectos]]** — Reunir capturas escritorio (1440 px) y móvil (390 px) de INVENSOFT, MyBeeWeb, Universidad Mariana, El Doradal y CLEAN USA (difuminando datos sensibles) para enriquecer `/portafolio/[slug]/`.
- [ ] **[[POR CONFIRMAR: Foto profesional de Daniel Criollo]]** — Reemplazar `src/assets/team/daniel-criollo.png` por retrato profesional con iluminación consistente con el resto del equipo.
- [ ] **[[POR CONFIRMAR: Precios finales e IVA]]** — Validar los precios base de `src/data/pricing.ts` con contador/mercado e indicar explícitamente si incluyen o no IVA.
- [ ] **[[POR CONFIRMAR: Informe PDF de ejemplo en `/asesoria/`]]** — Crear PDF de muestra (8–12 páginas con datos ficticios) y enlazarlo en `/asesoria/` + pasarela de pago (Wompi / Mercado Pago / Bold) para Fase 2.
- [ ] **[[POR CONFIRMAR: Endpoint de formulario en Cloudflare Worker + Turnstile]]** — Conectar `ContactForm.astro` y `orbecore-control.astro` a Worker en Fase 2.
- [ ] **[[POR CONFIRMAR: Definición de Orboxy vs Orbecore Control]]** — Confirmar si `orboxy.html` evoluciona a `/productos/orbecore-control/` o permanece como suite interna.

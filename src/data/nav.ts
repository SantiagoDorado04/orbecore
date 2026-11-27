export interface NavItem {
  label: string;
  href: string;
}

export const NAV_MAIN: NavItem[] = [
  { label: 'Servicios', href: '/servicios/' },
  { label: 'Planes', href: '/planes/' },
  { label: 'Diagnóstico', href: '/asesoria/' },
  { label: 'Portafolio', href: '/portafolio/' },
  { label: 'Nosotros', href: '/nosotros/' },
  { label: 'Blog', href: '/blog/' },
];

export const FOOTER_LINKS = {
  servicios: [
    { label: 'Sitios Web que Venden', href: '/servicios/paginas-web/' },
    { label: 'Software a Medida', href: '/servicios/software-a-medida/' },
    { label: 'Automatización WhatsApp', href: '/servicios/automatizacion-whatsapp/' },
    { label: 'Marketing Técnico y SEO', href: '/servicios/marketing-digital/' },
    { label: 'Ecosistema Digital', href: '/servicios/ecosistema-digital/' },
  ],
  empresa: [
    { label: 'Planes y precios', href: '/planes/' },
    { label: 'Diagnóstico Digital', href: '/asesoria/' },
    { label: 'Portafolio', href: '/portafolio/' },
    { label: 'Orbecore Control', href: '/productos/orbecore-control/' },
    { label: 'Nosotros', href: '/nosotros/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Contacto', href: '/contacto/' },
  ],
  legal: [
    { label: 'Política de privacidad', href: '/politica-de-privacidad/' },
    { label: 'Términos y condiciones', href: '/terminos-y-condiciones/' },
  ],
} as const;

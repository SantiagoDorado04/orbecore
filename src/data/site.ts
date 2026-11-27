import santiagoPhoto from '@/assets/team/santiago-dorado.jpg';
import danielPhoto from '@/assets/team/daniel-criollo.png';
import luisaPhoto from '@/assets/team/luisa-diaz.jpeg';

export const SITE = {
  name: 'Orbecore',
  tagline: 'Tu negocio, ordenado y vendiendo en digital.',
  subtitle:
    'Estudio de desarrollo en Colombia. Creamos tu presencia digital, automatizamos tu operación y medimos el resultado.',
  description:
    'Estudio de desarrollo de software a medida, sitios web que venden y automatización para empresas en Colombia y USA.',
  url: 'https://orvatia.github.io',
  locale: 'es-CO',
  ogLocale: 'es_CO',
  phone: '+57 318 833 2243',
  phoneHref: 'https://wa.me/573188332243?text=Hola%20Orbecore%2C%20vengo%20del%20sitio%20web%20y%20quiero%20informaci%C3%B3n.',
  whatsappNumber: '573188332243',
  whatsappUrl: (context = '') => {
    const base = context
      ? `Hola Orbecore, vengo del sitio web (${context}) y quiero información.`
      : 'Hola Orbecore, vengo del sitio web y quiero información.';
    return `https://wa.me/573188332243?text=${encodeURIComponent(base)}`;
  },
  email: 'orbecore@gmail.com',
  areaServed: ['Colombia', 'Estados Unidos'],
  hours: 'Lunes a viernes · 8:00 a. m. – 6:00 p. m. (COT)',
  responseTime: 'Respuesta en menos de 24 h hábiles',
  ogImage: '/og/default.png',
  // Social profiles verified in repository
  sameAs: ['https://github.com/orvatia'],
  team: [
    {
      id: 'santiago-dorado',
      name: 'Santiago Dorado Melo',
      role: 'Líder de Desarrollo · Fullstack & Apps',
      credentials: 'Analista y Desarrollador de Software',
      bio: 'Líder de desarrollo fullstack y móvil. Especializado en Astro, Angular + NestJS, Laravel + Livewire y desarrollo de apps con Flutter y Capacitor JS; arquitectura de sistemas, integración de APIs y almacenamiento en la nube (S3, Firebase, AWS y Google Cloud).',
      skills: [
        'Liderazgo técnico y arquitectura de software',
        'Apps móviles con Flutter y Capacitor JS',
        'Web de alto rendimiento con Astro y SEO técnico',
        'Integración de APIs y nube (S3, Firebase, AWS, GCP)',
      ],
      personalNote: 'Guitarrista y apasionado por el Carnaval de Negros y Blancos.',
      stack: ['Astro', 'Flutter', 'Angular', 'Laravel', 'NestJS', 'Capacitor JS', 'TypeScript', 'MySQL'],
      photo: santiagoPhoto,
      photoAlt: 'Santiago Dorado Melo, Líder de Desarrollo en Orbecore',
      links: {},
    },
    {
      id: 'daniel-criollo',
      name: 'Daniel Criollo',
      role: 'Ingeniero de Sistemas · Backend PHP',
      credentials: 'Ingeniero de Sistemas · +4 años en backend',
      bio: 'Especializado en APIs, sistemas internos y plataformas SaaS con Laravel, Livewire, Alpine.js, Docker, bases de datos SQL y testing automatizado con Pest y PHPUnit.',
      skills: [
        'Arquitectura backend, Clean Code y SaaS',
        'APIs robustas y sistemas internos en Laravel',
        'Testing automatizado (Pest / PHPUnit) y Docker',
      ],
      personalNote: 'Enfocado en Clean Code y arquitectura mantenible.',
      stack: ['PHP', 'Laravel', 'Livewire', 'Alpine.js', 'Docker', 'MySQL'],
      photo: danielPhoto,
      photoAlt: 'Daniel Criollo, Ingeniero Backend PHP en Orbecore',
      links: {
        email: 'mailto:danielcriollo9706@gmail.com',
        linkedin: 'https://www.linkedin.com/in/danielcriollo',
        github: 'https://github.com/DanielCriollo',
      },
    },
    {
      id: 'luisa-diaz',
      name: 'Luisa Fernanda Díaz Maya',
      role: 'Analista y Desarrolladora Fullstack',
      credentials: 'Analista y Desarrolladora de Software',
      bio: 'Desarrollo con Angular, Java Spring Boot y Laravel + Livewire, bases de datos MongoDB y MySQL, pruebas de APIs con Postman y control de versiones en GitHub y Bitbucket.',
      skills: [
        'Desarrollo fullstack con Angular, Spring Boot y Laravel',
        'Modelado y gestión en MySQL y MongoDB',
        'Pruebas y consumo de APIs REST con Postman',
      ],
      personalNote: 'Apasionada por el modelaje y el diseño de interfaces limpias.',
      stack: ['Angular', 'Java Spring Boot', 'Laravel', 'MongoDB', 'MySQL', 'Postman'],
      photo: luisaPhoto,
      photoAlt: 'Luisa Fernanda Díaz Maya, Analista y Desarrolladora en Orbecore',
      links: {},
    },
  ],
  about: {
    story:
      'Orbecore representa el espacio donde las empresas evolucionan al mundo digital: un orbe tecnológico donde el software, la presencia web, la automatización y la analítica operan como un solo ecosistema.',
    mission:
      'Impulsar la transformación digital de las empresas integrando software, presencia web y automatización para mejorar su productividad y ventas.',
    vision:
      'Consolidarnos en Latinoamérica creando ecosistemas digitales modernos, medibles y mantenibles para pymes y organizaciones.',
    purpose:
      'Simplificar la operación de cada negocio mediante tecnología clara y resultados comprobables.',
    values: [
      { title: 'Innovación', desc: 'Aplicamos arquitectura moderna sin complejidad innecesaria.' },
      { title: 'Cercanía', desc: 'Entendemos la operación real de cada negocio antes de escribir código.' },
      { title: 'Transparencia', desc: 'Alcance, tiempos y precios definidos por escrito desde el inicio.' },
      { title: 'Calidad', desc: 'Código limpio, rápido, accesible y preparado para crecer.' },
      { title: 'Resultados', desc: 'Medimos cada entrega frente al objetivo comercial del cliente.' },
    ],
  },
} as const;

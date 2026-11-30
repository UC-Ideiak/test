export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  kicker: string;
  description: string;
  benefits: string[];
  imageAlt: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  meta: string;
}

export const site = {
  name: 'IMPERIA',
  claim: 'Obra bien hecha, desde la base.',
  description:
    'Impermeabilizamos, rehabilitamos y reformamos viviendas y locales. Diagnóstico claro, ejecución cuidada y garantía por escrito.',
  phone: '600 00 00 00',
  phoneHref: 'tel:+34600000000',
  email: 'hola@imperia-ejemplo.example',
  emailHref: 'mailto:hola@imperia-ejemplo.example',
  address: 'C/ de Alcalá 00 · 28001 Madrid',
  hours: 'Lunes a viernes · 8:00–18:00',
  ctaPrimary: 'Pedir presupuesto',
  ctaSecondary: 'Ver servicios',
  demoNote: 'Proyecto de demostración. Identidad y datos de contacto ficticios.',
} as const;

export const navItems: NavItem[] = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo trabajamos', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' },
];

export const copy = {
  hero: {
    eyebrow: 'Impermeabilización · Rehabilitación · Reformas',
    facts: ['Diagnóstico sin compromiso', 'Equipos propios', 'Garantía por escrito'],
    caption: 'Cubiertas y fachadas · Madrid y alrededores',
    imageAlt: 'Operario trabajando con una herramienta eléctrica en una cubierta plana',
  },
  services: {
    eyebrow: 'Qué hacemos',
    title: 'Tres oficios, una misma disciplina.',
    description:
      'Cada problema tiene una solución técnica distinta. Empezamos por entenderlo y terminamos con un trabajo que se puede revisar.',
  },
  process: {
    eyebrow: 'Cómo trabajamos',
    title: 'Del primer aviso a la garantía, sin atajos.',
    description:
      'Un proceso corto y verificable. Sabes qué ocurre en cada momento y quién lo ejecuta.',
    caption: 'Cada intervención queda documentada antes y después.',
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Cuéntanos qué problema tienes.',
    description:
      'Cuanto más concretos seamos al principio, más ajustada será la propuesta. Nos comprometemos a responder en menos de 24 horas laborables.',
    detailLabels: { phone: 'Teléfono', email: 'Correo', address: 'Zona y horario' },
    labels: {
      nombre: 'Nombre y apellidos',
      telefono: 'Teléfono',
      email: 'Correo electrónico',
      trabajo: 'Tipo de trabajo',
      mensaje: 'Detalles del problema',
    },
    workTypes: [
      { value: 'impermeabilizacion', label: 'Impermeabilización' },
      { value: 'rehabilitacion', label: 'Rehabilitación' },
      { value: 'reformas', label: 'Reforma integral' },
      { value: 'otro', label: 'No lo tengo claro' },
    ],
    selectPlaceholder: 'Selecciona una opción',
    submit: 'Enviar solicitud',
    success: 'Solicitud registrada. Te contactaremos en menos de 24 horas laborables.',
    errors: {
      nombre: 'Escribe tu nombre y apellidos (al menos 2 caracteres).',
      telefono: 'Escribe un teléfono válido con al menos 9 dígitos.',
      email: 'Escribe un correo electrónico válido.',
      trabajo: 'Selecciona el tipo de trabajo.',
      mensaje: 'Cuéntanos un poco más (al menos 10 caracteres).',
    },
  },
  footer: {
    description: 'Impermeabilización, rehabilitación y reformas.',
    backToTop: 'Volver arriba ↑',
    photoCredit: 'Fotografías:',
  },
} as const;

export const services: Service[] = [
  {
    id: 'impermeabilizacion',
    title: 'Impermeabilización',
    kicker: 'El agua no se arregla a base de pintura.',
    description:
      'Localizamos por dónde entra el agua y aplicamos el sistema que corresponde: membrana, polímero, poliuretano o ventilación de cámaras. Sin parches provisionales.',
    benefits: [
      'Diagnóstico con medidor de humedad',
      'Terrados, baños, sótanos y fachadas',
      'Garantía por escrito de la intervención',
    ],
    imageAlt: 'Gotas de agua sobre una superficie textil oscura impermeabilizada',
  },
  {
    id: 'rehabilitacion',
    title: 'Rehabilitación',
    kicker: 'Recuperar antes que demoler.',
    description:
      'Reparamos fachadas, cubiertas y elementos degradados respetando la estructura original. Documentamos el estado previo y actuamos sobre la causa, no solo sobre el síntoma.',
    benefits: [
      'Informe de patologías y prioridades',
      'Reparación de morteros, juntas y armados',
      'Coordinación con comunidades de vecinos',
    ],
    imageAlt: 'Andamio adosado a la fachada de un edificio en rehabilitación',
  },
  {
    id: 'reformas',
    title: 'Reformas',
    kicker: 'Espacios que aguantan el uso diario.',
    description:
      'Reformas integrales de viviendas y locales con una sola interlocución. Ortodoxia en instalaciones, acabados honestos y un calendario que se cumple.',
    benefits: [
      'Proyecto, mediciones y presupuesto claros',
      'Equipos propios y plazos realistas',
      'Instalaciones e acabados coordinados',
    ],
    imageAlt: 'Habitación en reforma con soportes metálicos, herramientas y materiales en el suelo',
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: 'Inspección',
    description:
      'Visitamos el inmueble, revisamos la zona afectada y tomamos las primeras medidas. Sin compromiso y sin diagnóstico a distancia.',
    meta: '24–48 h',
  },
  {
    title: 'Diagnóstico',
    description:
      'Identificamos el origen del problema con medición de humedad y revisión de la construcción. Si hay varias causas, las ordenamos por prioridad.',
    meta: '1 día',
  },
  {
    title: 'Propuesta',
    description:
      'Entregamos un presupuesto desglosado, el sistema a aplicar, el plazo previsto y las alternativas cuando las hay.',
    meta: '2 días',
  },
  {
    title: 'Ejecución',
    description:
      'Trabajamos con equipo propio, protegemos las zonas colindantes y respetamos la normativa. Informamos del avance en cada fase.',
    meta: 'Según alcance',
  },
  {
    title: 'Entrega y garantía',
    description:
      'Revisamos el resultado junto al cliente y entregamos la documentación, las recomendaciones de mantenimiento y la garantía por escrito.',
    meta: 'Por escrito',
  },
];

export const processImageAlt =
  'Superficie de yeso agrietada durante la inspección de una posible humedad';

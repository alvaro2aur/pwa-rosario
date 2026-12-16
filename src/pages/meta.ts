/** Dirección, textos para el buscador y nombre en los enlaces de cada página. */
export const SITE = 'https://rosario.urdalab.dev';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

export const HOME: PageMeta = {
  path: '/',
  title: 'Rezar el Santo Rosario de hoy, paso a paso',
  description:
    'Reza el rosario con los misterios de cada día y sigue las cuentas una a una. Gratis, sin registro y también sin internet.',
};

export const PAGES = {
  comoRezar: {
    path: '/como-rezar-el-rosario/',
    name: 'Cómo rezar el rosario',
    title: 'Cómo rezar el rosario: 7 pasos y oraciones completas',
    description:
      'Aprende a rezar el rosario cuenta por cuenta, con un dibujo numerado, los misterios de cada día y todas las oraciones.',
  },
  dolorosos: {
    path: '/misterios-dolorosos/',
    name: 'Misterios dolorosos',
    title: 'Misterios dolorosos del rosario: martes y viernes',
    description:
      'Los cinco misterios dolorosos en orden, con una cita del Evangelio para meditar cada uno y cómo rezarlos.',
  },
  letanias: {
    path: '/letanias/',
    name: 'Letanías del rosario',
    title: 'Letanías del Santo Rosario completas, con respuestas',
    description:
      'Letanías a la Virgen María para rezar al terminar el rosario, con la respuesta de cada parte y la oración final.',
  },
  difuntos: {
    path: '/rosario-por-los-difuntos/',
    name: 'Rosario por los difuntos',
    title: 'Rosario por los difuntos: cómo se reza y oraciones',
    description:
      'Cómo rezar el rosario por un ser querido: qué oraciones se añaden en cada misterio, el orden completo y cuándo se reza.',
  },
} satisfies Record<string, PageMeta & { name: string }>;

export type PageId = keyof typeof PAGES;
export const PAGE_IDS = Object.keys(PAGES) as PageId[];

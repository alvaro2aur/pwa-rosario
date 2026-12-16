import type { JaculatoryId, Motive, SetKey } from '../content';

/** Misterios de cada día. Empieza en domingo, como Date.getDay(). */
export const BY_DAY: SetKey[] = [
  'gloriosos', 'gozosos', 'dolorosos', 'gloriosos', 'luminosos', 'dolorosos', 'gozosos',
];

export const setForDay = (date: Date): SetKey => BY_DAY[date.getDay()];

/** Jaculatorias que se ofrecen para cada motivo, en el orden en que se rezan. */
export const JACULATORIES_BY_MOTIVE: Record<Motive, JaculatoryId[]> = {
  dia: ['fatima', 'maria', 'corazon', 'inmaculada'],
  difuntos: ['fatima', 'descanso', 'piadoso', 'maria'],
  enfermos: ['fatima', 'salud', 'corazon', 'inmaculada'],
  familia: ['fatima', 'jjm', 'reina', 'corazon'],
};

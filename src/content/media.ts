import type { Lang, SetKey } from './types';

export interface Painting extends Record<Lang, { artist: string; title: string }> {
  /** Ruta dentro de public/, p. ej. 'pinturas/anunciacion.webp'. Vacío: no se muestra la pintura ni su nombre. */
  image: string;
}

/** Una pintura por misterio, en orden. */
export const paintings: Record<SetKey, Painting[]> = {
  gozosos: [
    {
      image: '',
      es: { artist: 'Fra Angelico', title: 'La Anunciación' },
      en: { artist: 'Fra Angelico', title: 'The Annunciation' },
      pt: { artist: 'Fra Angelico', title: 'A Anunciação' },
    },
    {
      image: '',
      es: { artist: 'Domenico Ghirlandaio', title: 'La Visitación' },
      en: { artist: 'Domenico Ghirlandaio', title: 'The Visitation' },
      pt: { artist: 'Domenico Ghirlandaio', title: 'A Visitação' },
    },
    {
      image: '',
      es: { artist: 'Murillo', title: 'La adoración de los pastores' },
      en: { artist: 'Murillo', title: 'Adoration of the Shepherds' },
      pt: { artist: 'Murillo', title: 'A adoração dos pastores' },
    },
    {
      image: '',
      es: { artist: 'Rembrandt', title: 'El cántico de Simeón' },
      en: { artist: 'Rembrandt', title: "Simeon's Song of Praise" },
      pt: { artist: 'Rembrandt', title: 'O cântico de Simeão' },
    },
    {
      image: '',
      es: { artist: 'William Holman Hunt', title: 'El Salvador hallado en el Templo' },
      en: { artist: 'William Holman Hunt', title: 'The Finding of the Saviour in the Temple' },
      pt: { artist: 'William Holman Hunt', title: 'O encontro do Salvador no Templo' },
    },
  ],
  luminosos: [
    {
      image: '',
      es: { artist: 'Verrocchio y Leonardo', title: 'El Bautismo de Cristo' },
      en: { artist: 'Verrocchio and Leonardo', title: 'The Baptism of Christ' },
      pt: { artist: 'Verrocchio e Leonardo', title: 'O Batismo de Cristo' },
    },
    {
      image: '',
      es: { artist: 'Veronese', title: 'Las bodas de Caná' },
      en: { artist: 'Veronese', title: 'The Wedding at Cana' },
      pt: { artist: 'Veronese', title: 'As bodas de Caná' },
    },
    {
      image: '',
      es: { artist: 'Carl Bloch', title: 'El Sermón de la montaña' },
      en: { artist: 'Carl Bloch', title: 'The Sermon on the Mount' },
      pt: { artist: 'Carl Bloch', title: 'O Sermão da montanha' },
    },
    {
      image: '',
      es: { artist: 'Rafael', title: 'La Transfiguración' },
      en: { artist: 'Raphael', title: 'The Transfiguration' },
      pt: { artist: 'Rafael', title: 'A Transfiguração' },
    },
    {
      image: '',
      es: { artist: 'Juan de Juanes', title: 'La Última Cena' },
      en: { artist: 'Juan de Juanes', title: 'The Last Supper' },
      pt: { artist: 'Juan de Juanes', title: 'A Última Ceia' },
    },
  ],
  dolorosos: [
    {
      image: '',
      es: { artist: 'El Greco', title: 'La oración en el huerto' },
      en: { artist: 'El Greco', title: 'The Agony in the Garden' },
      pt: { artist: 'El Greco', title: 'A oração no horto' },
    },
    {
      image: '',
      es: { artist: 'Caravaggio', title: 'La flagelación de Cristo' },
      en: { artist: 'Caravaggio', title: 'The Flagellation of Christ' },
      pt: { artist: 'Caravaggio', title: 'A flagelação de Cristo' },
    },
    {
      image: '',
      es: { artist: 'Tiziano', title: 'La coronación de espinas' },
      en: { artist: 'Titian', title: 'The Crowning with Thorns' },
      pt: { artist: 'Ticiano', title: 'A coroação de espinhos' },
    },
    {
      image: '',
      es: { artist: 'El Greco', title: 'Cristo abrazado a la cruz' },
      en: { artist: 'El Greco', title: 'Christ Carrying the Cross' },
      pt: { artist: 'El Greco', title: 'Cristo carregando a cruz' },
    },
    {
      image: '',
      es: { artist: 'Velázquez', title: 'Cristo crucificado' },
      en: { artist: 'Velázquez', title: 'Christ Crucified' },
      pt: { artist: 'Velázquez', title: 'Cristo crucificado' },
    },
  ],
  gloriosos: [
    {
      image: '',
      es: { artist: 'Piero della Francesca', title: 'La Resurrección' },
      en: { artist: 'Piero della Francesca', title: 'The Resurrection' },
      pt: { artist: 'Piero della Francesca', title: 'A Ressurreição' },
    },
    {
      image: '',
      es: { artist: 'Giotto', title: 'La Ascensión' },
      en: { artist: 'Giotto', title: 'The Ascension' },
      pt: { artist: 'Giotto', title: 'A Ascensão' },
    },
    {
      image: '',
      es: { artist: 'El Greco', title: 'Pentecostés' },
      en: { artist: 'El Greco', title: 'Pentecost' },
      pt: { artist: 'El Greco', title: 'Pentecostes' },
    },
    {
      image: '',
      es: { artist: 'Tiziano', title: 'La Asunción de la Virgen' },
      en: { artist: 'Titian', title: 'Assumption of the Virgin' },
      pt: { artist: 'Ticiano', title: 'A Assunção da Virgem' },
    },
    {
      image: '',
      es: { artist: 'Velázquez', title: 'La coronación de la Virgen' },
      en: { artist: 'Velázquez', title: 'Coronation of the Virgin' },
      pt: { artist: 'Velázquez', title: 'A coroação da Virgem' },
    },
  ],
};

/**
 * Reflexiones en audio: cinco rutas dentro de public/ por idioma y grupo de misterios.
 * El reproductor aparece solo en los misterios que tengan audio.
 */
export const audios: Record<Lang, Partial<Record<SetKey, string[]>>> = { es: {}, en: {}, pt: {} };

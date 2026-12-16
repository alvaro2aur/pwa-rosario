export const LANGS = ['es', 'en', 'pt'] as const;
export type Lang = (typeof LANGS)[number];

export const SETS = ['gozosos', 'luminosos', 'dolorosos', 'gloriosos'] as const;
export type SetKey = (typeof SETS)[number];

export const MOTIVES = ['dia', 'difuntos', 'enfermos', 'familia'] as const;
export type Motive = (typeof MOTIVES)[number];

export type JaculatoryId =
  | 'fatima'
  | 'maria'
  | 'corazon'
  | 'inmaculada'
  | 'descanso'
  | 'piadoso'
  | 'salud'
  | 'jjm'
  | 'reina';

export const PALETTES = ['azul', 'rosa', 'oliva', 'vino'] as const;
export type PaletteId = (typeof PALETTES)[number];

export const THEMES = ['auto', 'light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

export const TEXT_SIZES = ['normal', 'large', 'xlarge'] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

type UiText =
  | 'title' | 'today' | 'start' | 'resume' | 'motiveTitle' | 'cont' | 'litanyOpt' | 'home'
  | 'audioTitle' | 'config' | 'about' | 'language' | 'colors' | 'jacTitle' | 'jacHelp' | 'done'
  | 'hide' | 'show' | 'finish' | 'next' | 'nextMystery' | 'closing' | 'back' | 'rosary' | 'mysteriesLabel'
  | 'mysteriesToday' | 'appearance' | 'textSize'
  /** Origen de las citas bíblicas. Vacío donde no haya citas. */
  | 'versesNote';

type PrayerId =
  | 'cross' | 'creed' | 'our' | 'hail' | 'glory' | 'salve' | 'amparo' | 'memorare' | 'amen';

export interface Verse {
  /** Cita textual. Vacía mientras no haya una traducción aprobada. */
  quote: string;
  ref: string;
  summary: string;
}

/** Textos de la pantalla «Acerca de la aplicación». */
export interface AboutText {
  installTitle: string;
  installText: string;
  iphone: { name: string; steps: string[] };
  android: { name: string; steps: string[] };
  installNote: string;
  offlineTitle: string;
  offlineText: string;
  setupTitle: string;
  mysteries: { name: string; text: string };
  motive: { name: string; text: string };
  settingsText: string;
  whyTitle: string;
  why: string[];
}

/** Todo el texto de la aplicación en un idioma. */
export interface Content {
  ui: Record<UiText, string> & {
    themes: Record<Theme, string>;
    sizes: Record<TextSize, string>;
  };
  about: AboutText;
  /** Empieza en domingo, como Date.getDay(). */
  days: string[];
  /** Nombre completo («Misterios gozosos») y corto («Gozosos»). */
  sets: Record<SetKey, string>;
  setNames: Record<SetKey, string>;
  palettes: Record<PaletteId, string>;
  motives: Record<Motive, { name: string; note: string }>;
  ordinals: string[];
  mysteries: Record<SetKey, string[]>;
  verses: Record<SetKey, Verse[]>;
  prayers: Record<PrayerId, string>;
  titles: Record<PrayerId | 'of' | 'litany', string>;
  sections: Record<'start' | 'end' | 'sick' | 'family', string>;
  jaculatories: Record<JaculatoryId, { title: string; text: string }>;
  litanies: { response: string; lines: string[] }[];
}

import {
  LANGS, MOTIVES, PALETTES, SETS, TEXT_SIZES, THEMES,
  type JaculatoryId, type Lang, type Motive, type PaletteId, type SetKey, type TextSize, type Theme,
} from '../content';
import { JACULATORIES_BY_MOTIVE } from './mysteries';

export interface Preferences {
  lang: Lang;
  palette: PaletteId;
  theme: Theme;
  textSize: TextSize;
  hideRepeated: boolean;
  litany: boolean;
  jaculatories: Record<Motive, JaculatoryId[]>;
}

/** Rosario a medias, para poder continuarlo. */
export interface Session {
  set: SetKey;
  motive: Motive;
  stepId: string;
  /** Posición de respaldo, por si el paso ya no existe. */
  index: number;
  savedAt: number;
}

const PREFERENCES_KEY = 'rosario:preferencias';
const SESSION_KEY = 'rosario:avance';
const SESSION_MAX_AGE = 24 * 60 * 60 * 1000;

const oneOf = <T extends string>(options: readonly T[], value: unknown): T | undefined =>
  options.find((option) => option === value);

// El almacenamiento puede estar bloqueado o lleno; el rosario debe funcionar igual.
function read(key: string): Record<string, unknown> {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
    return value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

function write(key: string, value: unknown): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Sin almacenamiento no se guarda nada, pero se puede seguir rezando.
  }
}

export function loadPreferences(browserLang: string): Preferences {
  const saved = read(PREFERENCES_KEY);
  const savedJaculatories = (saved.jaculatories ?? {}) as Record<string, unknown>;
  const chosen = (motive: Motive, fallback: JaculatoryId[]) => {
    const list = savedJaculatories[motive];
    return Array.isArray(list)
      ? JACULATORIES_BY_MOTIVE[motive].filter((id) => list.includes(id))
      : fallback;
  };
  return {
    lang: oneOf(LANGS, saved.lang) ?? oneOf(LANGS, browserLang.slice(0, 2).toLowerCase()) ?? 'es',
    palette: oneOf(PALETTES, saved.palette) ?? 'azul',
    theme: oneOf(THEMES, saved.theme) ?? 'auto',
    textSize: oneOf(TEXT_SIZES, saved.textSize) ?? 'normal',
    hideRepeated: saved.hideRepeated === true,
    litany: saved.litany === true,
    jaculatories: {
      dia: chosen('dia', ['fatima']),
      difuntos: chosen('difuntos', ['fatima', 'descanso']),
      enfermos: chosen('enfermos', ['fatima']),
      familia: chosen('familia', ['fatima']),
    },
  };
}

export const savePreferences = (preferences: Preferences) => write(PREFERENCES_KEY, preferences);

export function loadSession(now = Date.now()): Session | null {
  const saved = read(SESSION_KEY);
  const set = oneOf(SETS, saved.set);
  const motive = oneOf(MOTIVES, saved.motive);
  const { stepId, index, savedAt } = saved;
  if (!set || !motive || typeof stepId !== 'string') return null;
  if (typeof index !== 'number' || !Number.isInteger(index) || index < 0) return null;
  if (typeof savedAt !== 'number' || now - savedAt > SESSION_MAX_AGE) return null;
  return { set, motive, stepId, index, savedAt };
}

export const saveSession = (session: Session | null) => write(SESSION_KEY, session);

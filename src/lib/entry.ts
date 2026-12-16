import { MOTIVES, SETS, type Motive, type SetKey } from '../content';

export interface Entry {
  set?: SetKey;
  motive?: Motive;
  litany?: true;
}

/** Elección que traen los enlaces de las páginas: `/#dolorosos`, `/#difuntos` o `/#letanias`. */
export function readEntry(hash: string): Entry | null {
  const value = hash.slice(1);
  const set = SETS.find((id) => id === value);
  if (set) return { set };
  const motive = MOTIVES.find((id) => id === value);
  if (motive) return { motive };
  return value === 'letanias' ? { litany: true } : null;
}

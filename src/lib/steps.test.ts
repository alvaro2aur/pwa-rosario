import { describe, expect, it } from 'vitest';
import { content, LANGS, MOTIVES, SETS } from '../content';
import { JACULATORIES_BY_MOTIVE, setForDay } from './mysteries';
import { buildSteps, nextStop, relocate, type RosaryOptions } from './steps';

const base: RosaryOptions = { set: 'gozosos', motive: 'dia', jaculatories: ['fatima'], litany: false };
const build = (options: Partial<RosaryOptions> = {}, lang: 'es' | 'en' | 'pt' = 'es') =>
  buildSteps(content[lang], { ...base, ...options });
const indexOf = (steps: { id: string }[], id: string) => steps.findIndex((s) => s.id === id);

describe('pasos del rosario', () => {
  it('tiene 53 avemarías, 6 padrenuestros y 58 cuentas marcadas', () => {
    const steps = build();
    expect(steps.filter((s) => s.id.includes('-hail-'))).toHaveLength(53);
    expect(steps.filter((s) => s.id.endsWith('-our'))).toHaveLength(6);
    // El primer padrenuestro de las decenas se reza en la medalla, que no es una cuenta.
    expect(steps.filter((s) => s.bead)).toHaveLength(58);
  });

  it('está completo y sin pasos repetidos en todas las combinaciones', () => {
    for (const lang of LANGS) {
      for (const set of SETS) {
        for (const motive of MOTIVES) {
          const steps = build(
            { set, motive, litany: true, jaculatories: JACULATORIES_BY_MOTIVE[motive] }, lang,
          );
          expect(new Set(steps.map((s) => s.id)).size).toBe(steps.length);
          expect(steps.every((s) => s.title && s.text && s.section)).toBe(true);
          expect(steps.filter((s) => s.mystery?.verse.ref)).toHaveLength(5);
        }
      }
    }
  });

  it('usa los mismos pasos en los tres idiomas', () => {
    const ids = (lang: 'es' | 'en' | 'pt') => build({ litany: true }, lang).map((s) => s.id);
    expect(ids('en')).toEqual(ids('es'));
    expect(ids('pt')).toEqual(ids('es'));
  });

  it('agrega la oración final de cada motivo', () => {
    expect(build({ motive: 'enfermos' }).at(-2)?.id).toBe('end-amparo');
    expect(build({ motive: 'familia' }).at(-2)?.id).toBe('end-memorare');
    expect(build().at(-2)?.id).toBe('end-salve');
  });
});

it('salta de un misterio a otro y, al final, a la salve', () => {
  const steps = build({ litany: true });
  const from = (id: string) => {
    const stop = nextStop(steps, indexOf(steps, id));
    return stop === null ? null : steps[stop].id;
  };
  expect(from('start-cross')).toBe('m1-word');
  expect(from('m1-word')).toBe('m2-word');
  expect(from('m2-hail-4')).toBe('m3-word');
  expect(from('m4-jac-fatima')).toBe('m5-word');
  expect(from('m5-hail-10')).toBe('end-salve');
  expect(from('end-salve')).toBeNull();
  expect(from('end-litany-2')).toBeNull();
});

describe('relocate', () => {
  it('conserva la oración al agregar jaculatorias', () => {
    const before = build();
    const after = build({ jaculatories: ['fatima', 'maria'] });
    const index = indexOf(before, 'm3-hail-4');
    expect(after[relocate(before, index, after)].id).toBe('m3-hail-4');
    expect(relocate(before, index, after)).toBe(index + 2);
  });

  it('retrocede a la oración anterior si la actual desaparece', () => {
    const before = build({ litany: true });
    const after = build({ jaculatories: [] });
    expect(after[relocate(before, indexOf(before, 'm2-jac-fatima'), after)].id).toBe('m2-glory');
    expect(after[relocate(before, indexOf(before, 'end-litany-3'), after)].id).toBe('end-salve');
  });
});

it('asigna los misterios según el día', () => {
  // El 13 de diciembre de 2026 es domingo.
  const week = Array.from({ length: 7 }, (_, i) => setForDay(new Date(2026, 11, 13 + i)));
  expect(week).toEqual([
    'gloriosos', 'gozosos', 'dolorosos', 'gloriosos', 'luminosos', 'dolorosos', 'gozosos',
  ]);
});

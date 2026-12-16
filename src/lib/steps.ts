import type { Content, JaculatoryId, Motive, SetKey, Verse } from '../content';
import { geometry, type Point } from './geometry';

export interface Step {
  /** Identidad estable: no cambia con el idioma, las jaculatorias ni las letanías. */
  id: string;
  section: string;
  title: string;
  text: string;
  /** Punto del rosario que se enfoca en este paso. */
  at: Point;
  /** Cuenta que queda marcada como rezada. */
  bead?: { at: Point; r: number };
  /** Oración repetida, cuyo texto se puede ocultar. */
  repeated?: boolean;
  mystery?: { index: number; verse: Verse };
}

export interface RosaryOptions {
  set: SetKey;
  motive: Motive;
  jaculatories: JaculatoryId[];
  litany: boolean;
}

export function buildSteps(content: Content, options: RosaryOptions): Step[] {
  const { prayers, titles, sections } = content;
  const g = geometry;
  const steps: Step[] = [];
  const count = (title: string, n: number, total: number) => `${title} ${n}${titles.of}${total}`;

  const start = sections.start;
  steps.push(
    { id: 'start-cross', section: start, title: titles.cross, text: prayers.cross, at: g.cross },
    { id: 'start-creed', section: start, title: titles.creed, text: prayers.creed, at: g.cross },
    {
      id: 'start-our', section: start, title: titles.our, text: prayers.our, repeated: true,
      at: g.openingOurFather, bead: { at: g.openingOurFather, r: 9 },
    },
    ...g.openingHails.map((at, i): Step => ({
      id: `start-hail-${i + 1}`, section: start, title: count(titles.hail, i + 1, 3),
      text: prayers.hail, repeated: true, at, bead: { at, r: 7 },
    })),
    {
      id: 'start-glory', section: start, title: titles.glory, text: prayers.glory,
      repeated: true, at: [200, 450],
    },
  );

  content.mysteries[options.set].forEach((name, d) => {
    const prefix = `m${d + 1}`;
    const section = `${content.ordinals[d]} · ${name}`;
    const separator = g.separators[d];
    const lastHail = g.hails[d][9];
    steps.push(
      {
        id: `${prefix}-word`, section, title: content.ordinals[d], text: name, at: separator,
        mystery: { index: d, verse: content.verses[options.set][d] },
      },
      {
        id: `${prefix}-our`, section, title: titles.our, text: prayers.our, repeated: true,
        at: separator, bead: d > 0 ? { at: separator, r: 7.5 } : undefined,
      },
      ...g.hails[d].map((at, i): Step => ({
        id: `${prefix}-hail-${i + 1}`, section, title: count(titles.hail, i + 1, 10),
        text: prayers.hail, repeated: true, at, bead: { at, r: 5.5 },
      })),
      {
        id: `${prefix}-glory`, section, title: titles.glory, text: prayers.glory,
        repeated: true, at: lastHail,
      },
      ...options.jaculatories.map((jac): Step => ({
        id: `${prefix}-jac-${jac}`, section, ...content.jaculatories[jac], at: lastHail,
      })),
    );
  });

  const end = sections.end;
  steps.push({ id: 'end-salve', section: end, title: titles.salve, text: prayers.salve, at: g.medal });
  if (options.litany) {
    content.litanies.forEach(({ response, lines }, i) => {
      steps.push({
        id: `end-litany-${i + 1}`, section: response,
        title: count(titles.litany.trim(), i + 1, content.litanies.length),
        text: lines.join('\n'), at: g.medal,
      });
    });
  }
  if (options.motive === 'enfermos') {
    steps.push({
      id: 'end-amparo', section: sections.sick, title: titles.amparo, text: prayers.amparo, at: g.medal,
    });
  }
  if (options.motive === 'familia') {
    steps.push({
      id: 'end-memorare', section: sections.family, title: titles.memorare, text: prayers.memorare,
      at: g.medal,
    });
  }
  steps.push({ id: 'end-amen', section: end, title: titles.amen, text: prayers.amen, at: g.cross });
  return steps;
}

/**
 * Posición del siguiente misterio o, después del quinto, de las oraciones finales.
 * Sirve a quien reza con un rosario en la mano y no marca cada avemaría.
 */
export function nextStop(steps: Step[], index: number): number | null {
  const found = steps.findIndex((step, i) => i > index && (step.mystery || step.id === 'end-salve'));
  return found < 0 ? null : found;
}

/**
 * Encuentra en `next` el paso que se estaba rezando en `previous[index]`.
 * Si ya no existe, se queda en el anterior más cercano que siga en la lista.
 */
export function relocate(previous: Step[], index: number, next: Step[]): number {
  const positions = new Map(next.map((step, i) => [step.id, i]));
  for (let i = Math.min(index, previous.length - 1); i >= 0; i--) {
    const found = positions.get(previous[i].id);
    if (found !== undefined) return found;
  }
  return 0;
}

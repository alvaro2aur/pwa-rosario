import type { ReactNode } from 'react';
import { RosaryArt, Virgin } from '../components/RosaryArt';
import { es } from '../content/es';
import { geometry } from '../lib/geometry';
import { PAGES } from './meta';
import { Days, Intro, Lines, PageLink, Section } from './parts';

const STEPS: [title: string, text: ReactNode][] = [
  ['En la cruz', 'Haz la señal de la Cruz y reza el Credo.'],
  ['En la cuenta grande', 'Reza un Padre Nuestro.'],
  ['En las tres cuentas pequeñas', 'Reza tres Ave Marías y, al final, un Gloria.'],
  ['En la medalla', 'Di el primer misterio del día, piensa un momento en él y reza un Padre Nuestro.'],
  ['En las diez cuentas pequeñas', 'Reza diez Ave Marías. Termina con un Gloria y la oración «Oh Jesús mío».'],
  [
    'En cada cuenta grande que sigue',
    'Di el siguiente misterio, reza un Padre Nuestro y repite el paso 5. Hazlo hasta completar los cinco misterios.',
  ],
  [
    'De vuelta en la medalla',
    <>Reza la Salve. Si quieres, añade <PageLink to="letanias">las letanías</PageLink>. Termina con la señal de la Cruz.</>,
  ],
];

// Números del dibujo: centro del número y punto del rosario que señala.
const hail = geometry.hails[0][5];
const separator = geometry.separators[1];
const MARKS: [x: number, y: number, toX: number, toY: number][] = [
  [264, 618, 220, 610],
  [264, 560, 211, 560],
  [264, 498, 209, 498],
  [136, 448, 188, 430],
  [hail[0] - 36, hail[1] + 22, hail[0] - 7, hail[1] + 4],
  [separator[0] - 26, separator[1] - 26, separator[0] - 6, separator[1] - 6],
  [264, 440, 212, 430],
];

const { prayers, titles, jaculatories } = es;
const PRAYERS: [title: string, text: string][] = [
  [titles.cross, prayers.cross],
  [titles.creed, prayers.creed],
  [titles.our, prayers.our],
  [titles.hail, prayers.hail],
  [titles.glory, prayers.glory],
  [jaculatories.fatima.title, jaculatories.fatima.text],
  [titles.salve, prayers.salve],
];

export const ComoRezar = () => (
  <>
    <section className="split">
      <Intro
        title={PAGES.comoRezar.name}
        lead="El rosario se reza siguiendo las cuentas, de una en una. Estos son los siete pasos; los números del dibujo te dicen dónde va cada uno."
        action={{ href: '/', label: 'Rezar paso a paso' }}
      />
      <svg className="diagram" role="img" aria-label="Rosario con los siete pasos numerados" viewBox="0 10 400 650">
        <Virgin />
        <RosaryArt />
        {MARKS.map(([x, y, toX, toY], i) => (
          <g key={i}>
            <path d={`M${x} ${y}L${toX} ${toY}`} stroke="var(--thread)" />
            <circle cx={x} cy={y} r="13" fill="var(--accent)" />
            <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--on)">{i + 1}</text>
          </g>
        ))}
      </svg>
    </section>

    <Section title="Los siete pasos">
      <ol className="steps">
        {STEPS.map(([title, text], i) => (
          <li key={title}>
            <span className="number" aria-hidden="true">{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>

    <Section title="Qué misterios se rezan cada día">
      <Days />
    </Section>

    <Section title="Las oraciones del rosario">
      <div>
        {PRAYERS.map(([title, text]) => (
          <div key={title} className="prayer-text">
            <h3>{title}</h3>
            <div><Lines text={text} /></div>
          </div>
        ))}
      </div>
    </Section>
  </>
);

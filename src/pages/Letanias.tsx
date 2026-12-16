import { es } from '../content/es';
import { Intro, Section } from './parts';

const [opening, ...rest] = es.litanies;
const toMary = rest.slice(0, -1);
const closing = rest[rest.length - 1];

/** Divide las líneas en los grupos que separa una línea vacía. */
const groups = (lines: string[]) =>
  lines.join('\n').split('\n\n').map((group) => group.split('\n'));

const [start, [, ...trinity]] = groups(opening.lines);

const List = ({ lines }: { lines: string[] }) => (
  <ul>{lines.map((line, i) => <li key={i}>{line}</li>)}</ul>
);

export const Letanias = () => (
  <>
    <Intro
      title="Letanías del Santo Rosario"
      lead="Se rezan al terminar el rosario, después de la Salve. Una persona dice cada invocación y los demás responden."
      action={{ href: '/#letanias', label: 'Rezar con letanías' }}
    />

    <div className="split litany">
      <Section title="Para empezar">
        <p className="response">Se repite cada frase</p>
        <List lines={start} />
      </Section>
      <Section title="A la Santísima Trinidad">
        <p className="response">Responde: ten piedad de nosotros</p>
        <List lines={trinity} />
      </Section>
    </div>

    <div className="litany">
      <Section title="A la Virgen María">
        <p className="response">{toMary[0].response}</p>
        <div className="columns">
          {toMary.map(({ lines }) => <List key={lines[0]} lines={lines} />)}
        </div>
      </Section>
    </div>

    <Section title="Para terminar">
      <div className="closing">
        {groups(closing.lines).map((lines) => (
          <div key={lines[0]}>{lines.map((line) => <p key={line}>{line}</p>)}</div>
        ))}
      </div>
    </Section>
  </>
);

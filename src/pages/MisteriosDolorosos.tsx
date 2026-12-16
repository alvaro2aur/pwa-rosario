import { es } from '../content/es';
import { PAGES } from './meta';
import { Days, Intro, PageLink, Section } from './parts';

export const MisteriosDolorosos = () => (
  <>
    <Intro
      title={PAGES.dolorosos.name}
      lead="Se rezan los martes y los viernes. Recuerdan la Pasión de Jesús, desde la oración en el huerto hasta su muerte en la cruz."
      action={{ href: '/#dolorosos', label: 'Rezar los misterios dolorosos' }}
    />

    <Section title="Los cinco misterios">
      <ol className="mysteries">
        {es.mysteries.dolorosos.map((name, i) => {
          const { quote, ref, summary } = es.verses.dolorosos[i];
          return (
            <li key={name}>
              <div>
                <span className="ordinal">{es.ordinals[i]}</span>
                <h3>{name}</h3>
                <p>{summary}</p>
              </div>
              <figure>
                <blockquote>«{quote}»</blockquote>
                <figcaption>{ref}</figcaption>
              </figure>
            </li>
          );
        })}
      </ol>
      <p className="note">{es.ui.versesNote}</p>
    </Section>

    <Section title="Cómo se reza cada misterio">
      <p className="measure">
        Di el nombre del misterio y piensa un momento en él. Después reza un Padre Nuestro, diez Ave Marías, un
        Gloria y la oración «Oh Jesús mío». Si es tu primera vez, mira{' '}
        <PageLink to="comoRezar">cómo rezar el rosario</PageLink> completo.
      </p>
    </Section>

    <Section title="Los misterios de los otros días">
      <Days except="dolorosos" />
    </Section>
  </>
);

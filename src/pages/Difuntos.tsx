import { es } from '../content/es';
import { PAGES } from './meta';
import { Intro, PageLink, Section } from './parts';

export const Difuntos = () => (
  <>
    <Intro
      title={PAGES.difuntos.name}
      lead="Se reza como el rosario de siempre. Al final de cada misterio se añade una oración por el descanso de quienes ya partieron."
      action={{ href: '/#difuntos', label: 'Rezar por los difuntos' }}
    />

    <Section title="Qué se añade en cada misterio">
      <p className="measure">
        Después de las diez Ave Marías y el Gloria, reza estas oraciones por la persona que recuerdas.
      </p>
      <div className="cards">
        {(['descanso', 'piadoso'] as const).map((id) => (
          <div key={id}>
            <h3>{es.jaculatories[id].title}</h3>
            <p>{es.jaculatories[id].text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section title="El orden completo">
      <ol className="order">
        <li>Di por quién ofreces el rosario.</li>
        <li>Haz la señal de la Cruz y reza el Credo, un Padre Nuestro, tres Ave Marías y un Gloria.</li>
        <li>
          En cada uno de los cinco misterios, reza un Padre Nuestro, diez Ave Marías, un Gloria, «Oh Jesús mío» y
          las oraciones por los difuntos.
        </li>
        <li>Termina con la Salve y, si quieres, con <PageLink to="letanias">las letanías</PageLink>.</li>
      </ol>
      <p>
        ¿No recuerdas alguna oración? Están todas en <PageLink to="comoRezar">cómo rezar el rosario</PageLink>.
      </p>
    </Section>

    <div className="split">
      <Section title="Qué misterios rezar">
        <p>
          Puedes rezar los del día. Muchas familias prefieren <PageLink to="dolorosos">los dolorosos</PageLink>, que
          recuerdan la Pasión de Jesús. En la app puedes elegir.
        </p>
      </Section>
      <Section title="Cuándo se reza">
        <p>
          En muchos lugares, la familia se reúne a rezarlo durante nueve días después del fallecimiento. También se
          reza en los aniversarios y el 2 de noviembre, día de los Fieles Difuntos.
        </p>
      </Section>
    </div>
  </>
);

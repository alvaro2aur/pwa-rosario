import type { ReactNode } from 'react';
import type { SetKey } from '../content';
import { es } from '../content/es';
import { BY_DAY } from '../lib/mysteries';
import { PAGES, PAGE_IDS, type PageId } from './meta';

export const PageLink = ({ to, children }: { to: PageId; children: ReactNode }) => (
  <a href={PAGES[to].path}>{children}</a>
);

/** `href` abre la aplicación; `/#…` la abre con algo ya elegido (ver lib/entry.ts). */
const Cta = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className="cta" href={href}>{children}</a>
);

interface IntroProps {
  title: string;
  lead: string;
  action: { href: string; label: string };
}

export const Intro = ({ title, lead, action }: IntroProps) => (
  <div className="intro">
    <h1>{title}</h1>
    <p className="lead">{lead}</p>
    <div className="cta-row">
      <Cta href={action.href}>{action.label}</Cta>
      <span>Gratis, sin registro y también sin internet</span>
    </div>
  </div>
);

export const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2>{title}</h2>
    {children}
  </section>
);

/** Texto con saltos de línea: un párrafo por línea. */
export const Lines = ({ text }: { text: string }) =>
  text.split('\n').map((line) => <p key={line}>{line}</p>);

const WEEK: SetKey[] = ['gozosos', 'dolorosos', 'gloriosos', 'luminosos'];

/** Días en que se reza un grupo de misterios, empezando por el lunes: «Lunes y sábado». */
function daysOf(set: SetKey): string {
  const names = [1, 2, 3, 4, 5, 6, 0].filter((day) => BY_DAY[day] === set).map((day) => es.days[day]);
  const text = names.join(' y ');
  return text[0].toUpperCase() + text.slice(1);
}

export const Days = ({ except }: { except?: SetKey }) => (
  <dl className="columns">
    {WEEK.filter((set) => set !== except).map((set) => (
      <div key={set}>
        <dt>{daysOf(set)}</dt>
        <dd>{set === 'dolorosos' ? <PageLink to="dolorosos">{es.sets[set]}</PageLink> : es.sets[set]}</dd>
      </div>
    ))}
  </dl>
);

export const Layout = ({ page, children }: { page: PageId; children: ReactNode }) => (
  <div className="page">
    <header>
      <a className="brand" href="/">
        <img src="/icon.svg" alt="" width="32" height="32" />
        Santo Rosario
      </a>
    </header>
    <main>{children}</main>
    <footer>
      <div className="footer-cta">
        <h2>Reza el rosario de hoy</h2>
        <Cta href="/">Empezar a rezar</Cta>
      </div>
      <nav aria-label="Más páginas">
        {PAGE_IDS.filter((id) => id !== page).map((id) => (
          <PageLink key={id} to={id}>{PAGES[id].name}</PageLink>
        ))}
      </nav>
    </footer>
  </div>
);

import type { ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { themeColors } from '../lib/theme';
import { ComoRezar } from './ComoRezar';
import { Difuntos } from './Difuntos';
import { Letanias } from './Letanias';
import { HOME, PAGES, PAGE_IDS, SITE, type PageId, type PageMeta } from './meta';
import { MisteriosDolorosos } from './MisteriosDolorosos';
import { Layout } from './parts';

const COMPONENTS: Record<PageId, ComponentType> = {
  comoRezar: ComoRezar, dolorosos: MisteriosDolorosos, letanias: Letanias, difuntos: Difuntos,
};

const Head = ({ path, title, description }: PageMeta) => (
  <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={SITE + path} />
    <meta property="og:site_name" content="Santo Rosario" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es" />
    <meta property="og:url" content={SITE + path} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={`${SITE}/compartir.png`} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Santo Rosario: reza paso a paso con los misterios de cada día" />
    <meta name="twitter:card" content="summary_large_image" />
  </>
);

const variables = (dark: boolean) =>
  Object.entries(themeColors('azul', dark)).map(([name, value]) => `--${name}:${value}`).join(';');

const COLORS = `<style>:root{color-scheme:light dark;${variables(false)}}`
  + `@media (prefers-color-scheme:dark){:root{${variables(true)}}}</style>`
  + `<meta name="theme-color" content="${themeColors('azul', false).bg}" media="(prefers-color-scheme: light)">`
  + `<meta name="theme-color" content="${themeColors('azul', true).bg}" media="(prefers-color-scheme: dark)">`;

/** Cabecera y contenido de una dirección, o `null` si no es una página conocida. */
export function renderPage(path: string): { head: string; body: string } | null {
  if (path === HOME.path) return { head: renderToStaticMarkup(<Head {...HOME} />), body: '' };
  const id = PAGE_IDS.find((key) => PAGES[key].path === path);
  if (!id) return null;
  const Page = COMPONENTS[id];
  return {
    head: renderToStaticMarkup(<Head {...PAGES[id]} />) + COLORS,
    body: renderToStaticMarkup(<Layout page={id}><Page /></Layout>),
  };
}

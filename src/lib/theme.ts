import type { PaletteId, TextSize } from '../content';

const BASE = {
  light: {
    card: '#ffffff', ink: '#171b26', soft: '#565d70', on: '#ffffff', gold: '#80601c', thread: '#9aa1b5',
  },
  dark: { ink: '#eef0f6', soft: '#a5abbd', gold: '#d5ad5c', thread: '#59607a' },
};

const TONES = {
  azul: {
    light: { bg: '#f7f8fb', line: '#e1e4ec', accent: '#2e479c' },
    dark: { bg: '#10131c', card: '#181d2a', line: '#2a3042', accent: '#a9bbff' },
  },
  rosa: {
    light: { bg: '#fbf6f8', line: '#eedfe5', accent: '#9c2f5c' },
    dark: { bg: '#1a1015', card: '#261820', line: '#42293a', accent: '#f2a9c6' },
  },
  oliva: {
    light: { bg: '#f6f8f3', line: '#e0e5d8', accent: '#4a6130' },
    dark: { bg: '#12160f', card: '#1c2218', line: '#323c29', accent: '#bdd49a' },
  },
  vino: {
    light: { bg: '#faf6f3', line: '#ebe0da', accent: '#7a2833' },
    dark: { bg: '#19100f', card: '#261918', line: '#43302c', accent: '#eeb0a4' },
  },
} satisfies Record<PaletteId, unknown>;

const FONT_SCALE: Record<TextSize, string> = { normal: '100%', large: '118%', xlarge: '136%' };

export const paletteColor = (palette: PaletteId, dark: boolean) =>
  TONES[palette][dark ? 'dark' : 'light'].accent;

export const themeColors = (palette: PaletteId, dark: boolean) =>
  dark
    ? { ...BASE.dark, on: TONES[palette].dark.bg, ...TONES[palette].dark }
    : { ...BASE.light, ...TONES[palette].light };

export function applyTheme(palette: PaletteId, dark: boolean, textSize: TextSize): void {
  const root = document.documentElement;
  const colors = themeColors(palette, dark);
  for (const [name, value] of Object.entries(colors)) root.style.setProperty(`--${name}`, value);
  root.style.colorScheme = dark ? 'dark' : 'light';
  root.style.fontSize = FONT_SCALE[textSize];
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colors.bg);
}

export type Point = readonly [x: number, y: number];

const MEDAL: Point = [200, 426];
const CROSS: Point = [200, 618];
const OPENING_OUR_FATHER: Point = [200, 560];
const OPENING_HAILS: Point[] = [[200, 524], [200, 498], [200, 472]];

function build() {
  // Contorno del rosario, con la longitud acumulada para repartir las cuentas por igual.
  const outline: [x: number, y: number, length: number][] = [];
  let length = 0;
  for (let k = 0; k <= 720; k++) {
    const a = Math.PI + (k / 720) * Math.PI * 2;
    const x = 200 + 160 * Math.sin(a) * (1 - 0.1 * (1 - Math.cos(a)));
    const y = 228 - 198 * Math.cos(a);
    const last = outline.at(-1);
    if (last) length += Math.hypot(x - last[0], y - last[1]);
    outline.push([x, y, length]);
  }

  // Posiciones en unidades de cuenta, con más espacio alrededor de cada Padre Nuestro.
  let u = 2;
  const separatorUnits: number[] = [];
  const hailUnits: number[][] = [];
  for (let decade = 0; decade < 5; decade++) {
    if (decade > 0) {
      u += 0.6;
      separatorUnits.push(u);
      u += 1.6;
    }
    hailUnits.push(Array.from({ length: 10 }, () => u++));
  }

  const unit = length / (u + 1);
  const at = (units: number): Point => {
    const point = outline.find((p) => p[2] >= units * unit) ?? outline[outline.length - 1];
    return [point[0], point[1]];
  };

  const loop = outline
    .filter((_, k) => k % 6 === 0)
    .map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`)
    .join('L');

  return {
    medal: MEDAL,
    cross: CROSS,
    openingOurFather: OPENING_OUR_FATHER,
    openingHails: OPENING_HAILS,
    /** Dónde se reza el Padre Nuestro de cada decena; la primera usa la medalla. */
    separators: [MEDAL, ...separatorUnits.map(at)],
    hails: hailUnits.map((row) => row.map(at)),
    thread: `M${loop}ZM200 426V600`,
  };
}

export const geometry = build();

export function circlePath([x, y]: Point, r: number): string {
  return `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
}

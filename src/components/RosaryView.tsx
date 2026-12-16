import { useMemo } from 'react';
import { circlePath, type Point } from '../lib/geometry';
import type { Step } from '../lib/steps';
import { RosaryArt, Virgin } from './RosaryArt';

interface Props {
  label: string;
  focus: Point;
  /** 0: rosario completo con la Virgen. 1: acercamiento a la cuenta que se reza. */
  zoom: number;
  /** Ancho visible, en unidades del dibujo, con el acercamiento completo. */
  closeUp: number;
  haloOpacity: number;
  prayed: Step[];
}

export function RosaryView({ label, focus, zoom, closeUp, haloOpacity, prayed }: Props) {
  const prayedPath = useMemo(
    () => prayed.map(({ bead }) => (bead ? circlePath(bead.at, bead.r) : '')).join(''),
    [prayed],
  );
  const mix = (from: number, to: number) => (from + (to - from) * zoom).toFixed(1);
  const viewBox = [
    mix(0, focus[0] - closeUp / 2), mix(0, focus[1] - closeUp / 2), mix(400, closeUp), mix(660, closeUp),
  ].join(' ');

  return (
    <svg role="img" aria-label={label} width="100%" height="100%" viewBox={viewBox}>
      <g opacity={1 - zoom}><Virgin /></g>
      <RosaryArt />
      {prayedPath && <path d={prayedPath} fill="var(--accent)" stroke="var(--accent)" strokeWidth="1.5" />}
      <circle cx={focus[0]} cy={focus[1]} r="14" fill="none" stroke="#c59a45" strokeWidth="2" opacity={haloOpacity} />
    </svg>
  );
}

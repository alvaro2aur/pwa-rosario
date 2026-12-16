import { expect, it } from 'vitest';
import { readEntry } from './entry';

it('lee la elección del enlace e ignora lo demás', () => {
  expect(readEntry('#dolorosos')).toEqual({ set: 'dolorosos' });
  expect(readEntry('#difuntos')).toEqual({ motive: 'difuntos' });
  expect(readEntry('#letanias')).toEqual({ litany: true });
  expect(readEntry('')).toBeNull();
  expect(readEntry('#otra-cosa')).toBeNull();
});

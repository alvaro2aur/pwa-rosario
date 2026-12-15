import { beforeEach, expect, it, vi } from 'vitest';
import { loadPreferences, loadSession, saveSession, type Session } from './storage';

const data = new Map<string, string>();
beforeEach(() => {
  data.clear();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
    removeItem: (k: string) => data.delete(k),
  });
});

const session: Session = { set: 'gozosos', motive: 'dia', stepId: 'm1-our', index: 8, savedAt: 1000 };

it('toma el idioma del navegador y usa español si no lo conoce', () => {
  expect(loadPreferences('pt-BR').lang).toBe('pt');
  expect(loadPreferences('fr-FR').lang).toBe('es');
});

it('ignora preferencias dañadas', () => {
  data.set('rosario:preferencias', '{no es json');
  expect(loadPreferences('es').palette).toBe('azul');
  data.set('rosario:preferencias', JSON.stringify({ palette: 'x', jaculatories: { dia: ['maria', 'x'] } }));
  const preferences = loadPreferences('es');
  expect(preferences.palette).toBe('azul');
  expect(preferences.jaculatories.dia).toEqual(['maria']);
  expect(preferences.jaculatories.difuntos).toEqual(['fatima', 'descanso']);
});

it('recupera el avance reciente y descarta el de más de un día', () => {
  saveSession(session);
  expect(loadSession(2000)).toEqual(session);
  expect(loadSession(1000 + 25 * 60 * 60 * 1000)).toBeNull();
  saveSession(null);
  expect(loadSession(2000)).toBeNull();
});

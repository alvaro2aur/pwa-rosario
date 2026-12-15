import { useEffect, useLayoutEffect, useState, useSyncExternalStore, type RefObject } from 'react';

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', notify);
      return () => media.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
  );
}

/** Fecha actual, que cambia solo cuando cambia el día. */
export function useToday(): Date {
  const [today, setToday] = useState(() => new Date());
  useEffect(() => {
    const refresh = () =>
      setToday((previous) => {
        const now = new Date();
        return now.toDateString() === previous.toDateString() ? previous : now;
      });
    const timer = setInterval(refresh, 60_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return today;
}

/** Mantiene la pantalla encendida, donde el navegador lo permita. */
export function useWakeLock(active: boolean): void {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | undefined;
    let cancelled = false;
    const request = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const granted = await navigator.wakeLock.request('screen');
        if (cancelled) void granted.release();
        else lock = granted;
      } catch {
        // Por ejemplo, con batería baja: la pantalla se apagará como siempre.
      }
    };
    // El navegador suelta el bloqueo al ocultar la página; se pide de nuevo al volver.
    void request();
    document.addEventListener('visibilitychange', request);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', request);
      void lock?.release();
    };
  }, [active]);
}

/**
 * Espacio que dejan libre los textos para dibujar el rosario, en px desde arriba.
 * Se mide porque cambia con el idioma, el tamaño de letra y la oración.
 */
export function useFreeSpace(frame: RefObject<HTMLElement | null>) {
  const [space, setSpace] = useState({ introTop: 0, introBottom: 0, prayerBottom: 0 });
  useLayoutEffect(() => {
    const root = frame.current;
    const header = root?.querySelector('.welcome header');
    const actions = root?.querySelector('.welcome-actions');
    const panel = root?.querySelector('.panel');
    if (!root || !header || !actions || !panel) return;
    const measure = () => {
      const top = root.getBoundingClientRect().top;
      const next = {
        introTop: header.getBoundingClientRect().bottom - top,
        introBottom: actions.getBoundingClientRect().top - top,
        prayerBottom: panel.getBoundingClientRect().top - top,
      };
      setSpace((old) =>
        old.introTop === next.introTop && old.introBottom === next.introBottom
          && old.prayerBottom === next.prayerBottom ? old : next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    [root, header, actions, panel].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [frame]);
  return space;
}

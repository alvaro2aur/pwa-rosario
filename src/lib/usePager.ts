import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Recorrido vertical de pantalla en pantalla. `position` es la pantalla actual,
 * con decimales mientras se desliza, para animar la transición.
 */
export function usePager() {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const current = useRef(0);
  // Destino del desplazamiento en curso, para que varios toques seguidos avancen uno cada uno.
  const target = useRef<number | null>(null);

  const jump = useCallback((page: number) => {
    const el = ref.current;
    if (!el) return;
    target.current = null;
    current.current = page;
    el.scrollTo({ top: page * el.clientHeight, behavior: 'instant' });
    setPosition(page);
  }, []);

  const step = useCallback((delta: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const last = Math.round(el.scrollHeight / el.clientHeight) - 1;
    const from = target.current ?? Math.round(current.current);
    const page = Math.max(0, Math.min(last, from + delta));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      jump(page);
      return;
    }
    if (Math.abs(page * el.clientHeight - el.scrollTop) < 1) return;
    target.current = page;
    el.scrollTo({ top: page * el.clientHeight, behavior: 'smooth' });
  }, [jump]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let settled = 0;
    const onScroll = () => {
      clearTimeout(settled);
      settled = window.setTimeout(() => { target.current = null; }, 150);
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!el.clientHeight) return;
        current.current = el.scrollTop / el.clientHeight;
        setPosition(current.current);
      });
    };
    // Al girar el teléfono cambia el alto: se vuelve a la misma pantalla.
    let height = el.clientHeight;
    const observer = new ResizeObserver(() => {
      if (el.clientHeight === height || !el.clientHeight) return;
      height = el.clientHeight;
      jump(target.current ?? Math.round(current.current));
    });
    el.addEventListener('scroll', onScroll, { passive: true });
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', onScroll);
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(settled);
    };
  }, [jump]);

  return { ref, position, step, jump };
}

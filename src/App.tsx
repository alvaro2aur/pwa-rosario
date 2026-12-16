import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { content as allContent, type Motive, type SetKey } from './content';
import { About } from './components/About';
import { SettingsIcon } from './components/controls';
import { Intention } from './components/Intention';
import { Prayer } from './components/Prayer';
import { RosaryView } from './components/RosaryView';
import { Settings } from './components/Settings';
import { Welcome } from './components/Welcome';
import { readEntry } from './lib/entry';
import { useFreeSpace, useMediaQuery, useToday, useWakeLock } from './lib/hooks';
import { setForDay } from './lib/mysteries';
import { buildSteps, nextStop, relocate, type Step } from './lib/steps';
import { loadPreferences, loadSession, savePreferences, saveSession, type Preferences } from './lib/storage';
import { applyTheme } from './lib/theme';
import { HOME } from './pages/meta';
import { usePager } from './lib/usePager';

/** Pantallas antes de la primera oración: bienvenida y motivo. */
const INTRO = 2;
/** Alto de la barra superior durante el rezo, en px. */
const PRAYER_BAR = 56;
const WIDE = '(min-width: 56rem), (orientation: landscape) and (max-height: 34rem)';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const layer = (opacity: number): CSSProperties => ({
  opacity, visibility: opacity > 0.02 ? 'visible' : 'hidden',
});

export function App() {
  const [entry] = useState(() => readEntry(location.hash));
  const [preferences, setPreferences] = useState(() => {
    const saved = loadPreferences(navigator.language);
    return entry?.litany ? { ...saved, litany: true } : saved;
  });
  const [dialog, setDialog] = useState<'settings' | 'about' | null>(null);
  const [motive, setMotive] = useState<Motive>(entry?.motive ?? 'dia');
  const [chosenSet, setChosenSet] = useState<SetKey | null>(entry?.set ?? null);
  // Misterios fijados al empezar, para que no cambien si el rezo pasa de medianoche.
  const [prayingSet, setPrayingSet] = useState<SetKey | null>(null);
  const [session, setSession] = useState(loadSession);
  const resuming = useRef(false);
  const { ref: pager, position, step: turn, jump } = usePager();

  const { lang, litany, palette, theme, textSize } = preferences;
  const jaculatories = preferences.jaculatories[motive];
  const content = allContent[lang];
  const today = useToday();
  const todaySet = setForDay(today);
  const set = prayingSet ?? chosenSet ?? todaySet;
  const steps = useMemo(
    () => buildSteps(content, { set, motive, jaculatories, litany }),
    [content, set, motive, jaculatories, litany],
  );

  const praying = Math.round(position) >= INTRO;
  const cursor = Math.max(0, Math.min(steps.length - 1, position - INTRO));
  const index = Math.round(cursor);
  const current = steps[index];
  const stop = nextStop(steps, index);
  const isLast = index === steps.length - 1;

  const frame = useRef<HTMLDivElement>(null);
  const space = useFreeSpace(frame);
  const wide = useMediaQuery(WIDE);
  const systemDark = useMediaQuery('(prefers-color-scheme: dark)');
  const dark = theme === 'auto' ? systemDark : theme === 'dark';

  useWakeLock(praying);
  useLayoutEffect(() => applyTheme(palette, dark, textSize), [palette, dark, textSize]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === 'es' ? HOME.title : content.ui.title;
  }, [lang, content]);
  // Quien llega con algo elegido empieza en la pantalla donde se ve esa elección.
  useLayoutEffect(() => {
    if (!entry) return;
    history.replaceState(null, '', location.pathname);
    jump(1);
  }, [entry, jump]);
  useEffect(() => savePreferences(preferences), [preferences]);
  useEffect(() => saveSession(session), [session]);

  // Al empezar se fijan los misterios; al volver al inicio se sueltan.
  useEffect(() => {
    setPrayingSet(praying ? set : null);
    // Solo importa el cambio de fase, no los cambios posteriores de misterios.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [praying]);

  useEffect(() => {
    if (!praying) return;
    setSession({ set, motive, stepId: current.id, index, savedAt: Date.now() });
    navigator.vibrate?.(12);
  }, [praying, set, motive, current.id, index]);

  // Si la lista de oraciones cambia durante el rezo, se sigue en la misma oración.
  const previousSteps = useRef<Step[]>(steps);
  useLayoutEffect(() => {
    const previous = previousSteps.current;
    previousSteps.current = steps;
    if (resuming.current || previous === steps || !praying) return;
    const next = relocate(previous, index, steps);
    if (next !== index) jump(INTRO + next);
  }, [steps, praying, index, jump]);

  // Se salta al rosario guardado cuando sus oraciones ya están en pantalla.
  useLayoutEffect(() => {
    if (!resuming.current || !session) return;
    resuming.current = false;
    const found = steps.findIndex((s) => s.id === session.stepId);
    jump(INTRO + (found >= 0 ? found : Math.min(session.index, steps.length - 1)));
  });

  const resume = () => {
    if (!session) return;
    resuming.current = true;
    setMotive(session.motive);
    setPrayingSet(session.set);
    setSession({ ...session });
  };

  const next = () => {
    if (!praying || !isLast) {
      turn(1);
      return;
    }
    setSession(null);
    setChosenSet(null);
    jump(0);
  };

  // Teclado: las flechas leen el texto hasta el final y luego pasan de oración.
  const onKey = useRef<(event: KeyboardEvent) => void>(() => {});
  useLayoutEffect(() => {
    onKey.current = (event) => {
      if (dialog || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement;
      const delta = ({
        ArrowRight: 1, ArrowDown: 1, PageDown: 1, ' ': 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1,
      } as Record<string, 1 | -1>)[event.key];
      if (!delta || target.closest('select, audio')) return;
      if (event.key === ' ' && target.closest('button, a, input')) return;
      event.preventDefault();
      const text = praying && /^(Arrow(Up|Down)|Page|\s)/.test(event.key)
        ? pager.current?.querySelector('[data-scrollable]')
        : null;
      if (text) {
        const left = delta > 0 ? text.scrollHeight - text.clientHeight - text.scrollTop : text.scrollTop;
        if (left > 1) {
          text.scrollBy({ top: delta * (event.key.startsWith('Arrow') ? 60 : text.clientHeight * 0.85) });
          return;
        }
      }
      if (delta < 0) turn(-1);
      else if (!praying || !isLast) turn(1);
    };
  });
  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKey.current(event);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  const change = (changes: Partial<Preferences>) => setPreferences((old) => ({ ...old, ...changes }));

  // Transición entre pantallas.
  const before = steps[Math.floor(cursor)];
  const after = steps[Math.ceil(cursor)];
  const between = cursor - Math.floor(cursor);
  const zoom = clamp(position - 1);
  const prayerOpacity = clamp((position - 1.4) / 0.6);
  const prayed = useMemo(() => (praying ? steps.slice(0, index + 1) : []), [praying, steps, index]);
  const rosaryBox: CSSProperties = wide
    ? {}
    : {
        top: mix(space.introTop + 12, PRAYER_BAR, zoom),
        height: Math.max(0, mix(
          space.introBottom - space.introTop - 20, space.prayerBottom - PRAYER_BAR, zoom,
        )),
        opacity: position <= 1 ? 1 - 0.9 * clamp(position * 1.4) : mix(0.1, 1, zoom),
      };

  const resumeStep = session && session.index > 0
    ? buildSteps(content, { ...session, jaculatories: preferences.jaculatories[session.motive], litany })
        .find((s) => s.id === session.stepId)
    : undefined;

  return (
    <div className="pager" ref={pager} tabIndex={-1}>
      <main className={wide ? 'stage wide' : 'stage'}>
        <div className="frame" ref={frame}>
          <div className="rosary" style={rosaryBox}>
            <RosaryView
              label={content.ui.rosary}
              focus={[mix(before.at[0], after.at[0], between), mix(before.at[1], after.at[1], between)]}
              zoom={zoom} closeUp={wide ? 220 : 130} haloOpacity={prayerOpacity} prayed={prayed}
            />
          </div>

          <div className="layer" style={layer(clamp(1 - position * 1.8))}>
            <Welcome
              content={content} lang={lang} onLang={(value) => change({ lang: value })}
              today={content.days[today.getDay()]} mysteries={content.sets[chosenSet ?? todaySet]}
              resumeAt={session && session.index > 0
                ? [content.sets[session.set], resumeStep?.title].filter(Boolean).join(' · ')
                : null}
              onResume={resume} onStart={() => turn(1)} onAbout={() => setDialog('about')}
            />
          </div>

          <div className="layer" style={layer(clamp(1 - Math.abs(position - 1) * 1.8))}>
            <Intention
              content={content} motive={motive} onMotive={setMotive}
              todaySet={todaySet} chosenSet={chosenSet} onSet={setChosenSet}
              litany={litany} onLitany={() => change({ litany: !litany })} onContinue={() => turn(1)}
            />
          </div>

          <div className="layer" style={layer(prayerOpacity)}>
            <Prayer
              content={content} lang={lang} set={set} step={current}
              progress={cursor / (steps.length - 1)} isLast={isLast}
              motiveName={content.motives[motive].name} hideRepeated={preferences.hideRepeated}
              onToggleText={() => change({ hideRepeated: !preferences.hideRepeated })}
              onHome={() => jump(0)} onBack={() => turn(-1)} onNext={next}
              stop={stop === null ? null : steps[stop]}
              onStop={() => { if (stop !== null) jump(INTRO + stop); }}
            />
          </div>

          <button
            type="button" className="corner" aria-label={content.ui.config}
            onClick={() => setDialog('settings')}
          >
            <SettingsIcon />
          </button>
        </div>
      </main>

      <div className="pages" aria-hidden="true">
        {Array.from({ length: steps.length + INTRO }, (_, i) => <div key={i} />)}
      </div>

      {dialog === 'settings' && (
        <Settings
          content={content} preferences={preferences} dark={dark}
          onChange={change} onClose={() => setDialog(null)}
        />
      )}
      {dialog === 'about' && <About content={content} onClose={() => setDialog(null)} />}
    </div>
  );
}

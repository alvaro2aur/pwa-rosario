import { useEffect, useRef } from 'react';
import type { Content, Lang, SetKey } from '../content';
import { audios, paintings } from '../content/media';
import type { Step } from '../lib/steps';

interface Props {
  content: Content;
  lang: Lang;
  set: SetKey;
  step: Step;
  progress: number;
  isLast: boolean;
  motiveName: string;
  hideRepeated: boolean;
  onToggleText: () => void;
  onHome: () => void;
  onBack: () => void;
  onNext: () => void;
  /** Siguiente misterio u oraciones finales. Vacío cuando ya no queda ninguno. */
  stop: Step | null;
  onStop: () => void;
}

export function Prayer(props: Props) {
  const { content, step, stop } = props;
  const { ui } = content;
  const collapsed = !!step.repeated && props.hideRepeated;
  const stopLabel = !stop?.mystery ? ui.closing
    : stop.mystery.index === 0 ? content.ordinals[0] : ui.nextMystery;
  const body = useRef<HTMLDivElement>(null);

  // El mismo panel muestra todas las oraciones: cada una empieza desde arriba.
  useEffect(() => { body.current?.scrollTo({ top: 0 }); }, [step.id]);

  return (
    <div className="prayer">
      <div className="progress" aria-hidden="true"><div style={{ width: `${props.progress * 100}%` }} /></div>
      <div className="prayer-bar">
        <button type="button" onClick={props.onHome}>{ui.home}</button>
        <span>{props.motiveName}</span>
      </div>
      <section className={`panel ${collapsed ? 'collapsed' : ''}`}>
        <div className="panel-text" aria-live="polite" aria-atomic="true">
          <p className="panel-section">{step.section}</p>
          <h2>{step.title}</h2>
          {!collapsed && (
            <div className="panel-body" ref={body} data-scrollable>
              <p className={step.text.length > 350 ? 'text long' : 'text'}>{step.text}</p>
              {step.mystery && (
                <Meditation ui={ui} lang={props.lang} set={props.set} mystery={step.mystery} />
              )}
            </div>
          )}
        </div>
        {(step.repeated || stop) && (
          <div className="panel-links">
            {step.repeated && (
              <button type="button" className="link" onClick={props.onToggleText}>
                {props.hideRepeated ? ui.show : ui.hide}
              </button>
            )}
            {stop && (
              <button type="button" className="link skip" onClick={props.onStop}>
                {stopLabel}
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24"><path d="M6 5l6 6 6-6M6 13l6 6 6-6" /></svg>
              </button>
            )}
          </div>
        )}
        <div className="panel-nav">
          <button type="button" className="back" aria-label={ui.back} onClick={props.onBack}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" /></svg>
          </button>
          <button type="button" className="primary" onClick={props.onNext}>
            {props.isLast ? ui.finish : ui.next}
          </button>
        </div>
      </section>
    </div>
  );
}

interface MeditationProps {
  ui: Content['ui'];
  lang: Lang;
  set: SetKey;
  mystery: NonNullable<Step['mystery']>;
}

function Meditation({ ui, lang, set, mystery: { index, verse } }: MeditationProps) {
  const painting = paintings[set][index];
  const audio = audios[lang][set]?.[index];
  const caption = `${painting[lang].title}, ${painting[lang].artist}`;
  return (
    <>
      <figure className="verse">
        {verse.quote && <blockquote>«{verse.quote}»</blockquote>}
        <figcaption>{verse.ref}</figcaption>
        <p>{verse.summary}</p>
      </figure>
      {audio && (
        <div className="audio">
          <p>{ui.audioTitle}</p>
          <audio key={audio} controls preload="none" src={`${import.meta.env.BASE_URL}${audio}`} />
        </div>
      )}
      {painting.image && (
        <figure className="painting">
          <img src={`${import.meta.env.BASE_URL}${painting.image}`} alt="" />
          <figcaption>{caption}</figcaption>
        </figure>
      )}
    </>
  );
}

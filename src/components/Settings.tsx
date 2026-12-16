import { useEffect, useRef } from 'react';
import {
  MOTIVES, PALETTES, TEXT_SIZES, THEMES, type Content, type JaculatoryId, type Motive,
} from '../content';
import { JACULATORIES_BY_MOTIVE } from '../lib/mysteries';
import type { Preferences } from '../lib/storage';
import { paletteColor } from '../lib/theme';
import { PAGES, PAGE_IDS } from '../pages/meta';
import { CheckRow, LanguagePicker, Segmented } from './controls';

interface Props {
  content: Content;
  preferences: Preferences;
  dark: boolean;
  onChange: (changes: Partial<Preferences>) => void;
  onClose: () => void;
}

export function Settings({ content, preferences, dark, onChange, onClose }: Props) {
  const { ui } = content;
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => el?.close();
  }, []);

  const toggleJaculatory = (motive: Motive, id: JaculatoryId) => {
    const current = preferences.jaculatories[motive];
    const chosen = JACULATORIES_BY_MOTIVE[motive].filter((other) =>
      other === id ? !current.includes(id) : current.includes(other),
    );
    onChange({ jaculatories: { ...preferences.jaculatories, [motive]: chosen } });
  };

  return (
    <dialog
      ref={dialog} className="settings" aria-labelledby="settings-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
    >
      <div className="settings-body">
        <h2 id="settings-title">{ui.config}</h2>

        <h3>{ui.language}</h3>
        <LanguagePicker label={ui.language} value={preferences.lang} onChange={(lang) => onChange({ lang })} />

        <h3>{ui.textSize}</h3>
        <Segmented
          label={ui.textSize} value={preferences.textSize} onChange={(textSize) => onChange({ textSize })}
          options={TEXT_SIZES.map((id) => ({ id, label: ui.sizes[id] }))}
        />

        <h3>{ui.appearance}</h3>
        <Segmented
          label={ui.appearance} value={preferences.theme} onChange={(theme) => onChange({ theme })}
          options={THEMES.map((id) => ({ id, label: ui.themes[id] }))}
        />

        <h3>{ui.colors}</h3>
        <div className="palettes">
          {PALETTES.map((id) => (
            <button
              key={id} type="button" aria-pressed={id === preferences.palette}
              onClick={() => onChange({ palette: id })}
            >
              <span className="swatch" aria-hidden="true" style={{ background: paletteColor(id, dark) }} />
              {content.palettes[id]}
            </button>
          ))}
        </div>

        <CheckRow
          label={ui.litanyOpt} checked={preferences.litany}
          onChange={() => onChange({ litany: !preferences.litany })}
        />

        <h3>{ui.jacTitle}</h3>
        <p className="help">{ui.jacHelp}</p>
        {MOTIVES.map((motive) => (
          <fieldset key={motive}>
            <legend>{content.motives[motive].name}</legend>
            {JACULATORIES_BY_MOTIVE[motive].map((id) => (
              <label key={id} className="jaculatory">
                <input
                  type="checkbox" checked={preferences.jaculatories[motive].includes(id)}
                  onChange={() => toggleJaculatory(motive, id)}
                />
                <span>
                  <strong>{content.jaculatories[id].title}</strong>
                  <span>{content.jaculatories[id].text}</span>
                </span>
              </label>
            ))}
          </fieldset>
        ))}

        {preferences.lang === 'es' && (
          <nav className="pages-nav" aria-labelledby="pages-title">
            <h3 id="pages-title">Para saber más</h3>
            {PAGE_IDS.map((id) => <a key={id} href={PAGES[id].path}>{PAGES[id].name}</a>)}
          </nav>
        )}

        {ui.versesNote && <p className="help verses-note">{ui.versesNote}</p>}
      </div>
      <div className="settings-footer">
        <button type="button" className="primary" onClick={onClose}>{ui.done}</button>
      </div>
    </dialog>
  );
}

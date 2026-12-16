import type { Content, Lang } from '../content';
import { LanguagePicker } from './controls';

interface Props {
  content: Content;
  lang: Lang;
  onLang: (lang: Lang) => void;
  today: string;
  mysteries: string;
  /** Oración en la que quedó un rosario a medias. */
  resumeAt: string | null;
  onResume: () => void;
  onStart: () => void;
  onAbout: () => void;
}

export function Welcome({
  content, lang, onLang, today, mysteries, resumeAt, onResume, onStart, onAbout,
}: Props) {
  const { ui } = content;
  return (
    <div className="welcome">
      <div className="welcome-lang">
        <LanguagePicker label={ui.language} value={lang} onChange={onLang} />
      </div>
      <button type="button" className="corner open-about" aria-label={ui.about} onClick={onAbout}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" /><path d="M12 11v5.5M12 7.6v.1" />
        </svg>
      </button>
      <header>
        <h1>{ui.title}</h1>
        <p>{ui.today}{today}<br />{mysteries}</p>
      </header>
      <div className="welcome-actions">
        {resumeAt && (
          <button type="button" className="primary resume" onClick={onResume}>
            {ui.resume}
            <small>{resumeAt}</small>
          </button>
        )}
        <button type="button" className="quiet" onClick={onStart}>
          <span>{ui.start}</span>
          <svg className="nudge" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg>
        </button>
      </div>
    </div>
  );
}

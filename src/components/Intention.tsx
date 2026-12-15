import { MOTIVES, SETS, type Content, type Motive, type SetKey } from '../content';
import { CheckRow } from './controls';

interface Props {
  content: Content;
  motive: Motive;
  onMotive: (motive: Motive) => void;
  todaySet: SetKey;
  /** null: los misterios del día. */
  chosenSet: SetKey | null;
  onSet: (set: SetKey | null) => void;
  litany: boolean;
  onLitany: () => void;
  onContinue: () => void;
}

export function Intention(props: Props) {
  const { content, motive, todaySet, chosenSet } = props;
  const { ui, motives, setNames } = content;
  return (
    <div className="intention">
      <h2>{ui.motiveTitle}</h2>
      <div className="motives">
        {MOTIVES.map((id) => (
          <button key={id} type="button" aria-pressed={id === motive} onClick={() => props.onMotive(id)}>
            <span className="motive-name">{motives[id].name}</span>
            <span className="motive-note">{motives[id].note}</span>
          </button>
        ))}
      </div>
      <div className="options">
        <label className="row">
          <span>{ui.mysteriesLabel}</span>
          <select
            value={chosenSet ?? ''}
            onChange={(event) => props.onSet((event.target.value || null) as SetKey | null)}
          >
            <option value="">{ui.mysteriesToday}{setNames[todaySet]}</option>
            {SETS.map((id) => <option key={id} value={id}>{setNames[id]}</option>)}
          </select>
        </label>
        <CheckRow label={ui.litanyOpt} checked={props.litany} onChange={props.onLitany} />
      </div>
      <button type="button" className="quiet" onClick={props.onContinue}>{ui.cont}</button>
    </div>
  );
}

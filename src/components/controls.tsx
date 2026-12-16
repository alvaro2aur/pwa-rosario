import { LANGS, type Lang } from '../content';

interface SegmentedProps<T extends string> {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}

export function Segmented<T extends string>({ label, options, value, onChange }: SegmentedProps<T>) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id} type="button" aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function LanguagePicker(props: { label: string; value: Lang; onChange: (lang: Lang) => void }) {
  return <Segmented {...props} options={LANGS.map((id) => ({ id, label: id.toUpperCase() }))} />;
}

interface CheckRowProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

export function CheckRow({ label, checked, onChange }: CheckRowProps) {
  return (
    <label className="row">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}

export function SettingsIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24">
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" />
    </svg>
  );
}

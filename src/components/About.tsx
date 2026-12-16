import type { Content } from '../content';
import { SettingsIcon } from './controls';
import { Dialog } from './Dialog';

interface Props {
  content: Content;
  onClose: () => void;
}

const ShareIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
    <path d="M12 15V4M8 7.5l4-4 4 4M8 10.5H5.5v10h13v-10H16" />
  </svg>
);
const MenuIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
    <circle cx="12" cy="5" r="0.8" /><circle cx="12" cy="12" r="0.8" /><circle cx="12" cy="19" r="0.8" />
  </svg>
);

export function About({ content, onClose }: Props) {
  const { ui, about } = content;
  // El segundo paso de cada teléfono lleva al lado el dibujo del botón que hay que tocar.
  const phones = [
    { ...about.iphone, icon: <ShareIcon /> },
    { ...about.android, icon: <MenuIcon /> },
  ];

  return (
    <Dialog title={ui.about} done={ui.done} className="about" onClose={onClose}>
      <section>
        <h3>{about.installTitle}</h3>
        <p>{about.installText}</p>
        {phones.map(({ name, steps, icon }) => (
          <div key={name}>
            <h4>{name}</h4>
            <ol>
              {steps.map((step, i) => <li key={step}><span>{step}{i === 1 && icon}</span></li>)}
            </ol>
          </div>
        ))}
        <p className="about-note">{about.installNote}</p>
      </section>
      <section>
        <h3>{about.offlineTitle}</h3>
        <p>{about.offlineText}</p>
      </section>
      <section>
        <h3>{about.setupTitle}</h3>
        <dl>
          <div><dt>{about.mysteries.name}</dt><dd>{about.mysteries.text}</dd></div>
          <div><dt>{about.motive.name}</dt><dd>{about.motive.text}</dd></div>
          <div><dt>{ui.config}<SettingsIcon size={20} /></dt><dd>{about.settingsText}</dd></div>
        </dl>
      </section>
      <section>
        <h3>{about.whyTitle}</h3>
        {about.why.map((text) => <p key={text}>{text}</p>)}
      </section>
    </Dialog>
  );
}

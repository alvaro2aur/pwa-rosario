import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  title: string;
  done: string;
  className?: string;
  onClose: () => void;
  children: ReactNode;
}

/** Pantalla que se abre encima de la aplicación, con un botón para cerrarla. */
export function Dialog({ title, done, className = '', onClose, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => el?.close();
  }, []);

  return (
    <dialog
      ref={dialog} className={`dialog ${className}`.trim()} aria-labelledby="dialog-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
    >
      <div className="dialog-body">
        <h2 id="dialog-title">{title}</h2>
        {children}
      </div>
      <div className="dialog-footer">
        <button type="button" className="primary" onClick={onClose}>{done}</button>
      </div>
    </dialog>
  );
}

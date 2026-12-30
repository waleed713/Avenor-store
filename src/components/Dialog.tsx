'use client';
import { useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

/** Native <dialog>: focus trapping, Escape and inert background come from the browser. */
export function Dialog({ label, className, onClose, children }: { label: string; className: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!; const back = document.activeElement as HTMLElement | null;
    if (!d.open) d.showModal();
    return () => { d.close(); back?.focus?.(); };
  }, []);
  return (
    <dialog ref={ref} className={`dialog ${className}`} aria-label={label} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="dialog__body">
        <button type="button" className="iconbtn dialog__close" onClick={onClose} aria-label="Close"><FontAwesomeIcon icon={faXmark} /></button>
        {children}
      </div>
    </dialog>
  );
}

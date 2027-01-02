'use client';
/* Small interaction pieces. Movement uses the Web Animations API or CSS classes, so no style attributes are ever written. */
import { useEffect, useId, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { faHeart } from '@fortawesome/free-solid-svg-icons';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Tab Pill Glide: slides one highlight behind the hovered item, resting on the active one. */
export function Glide({ active }: { active: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const pill = ref.current!, box = pill.parentElement!;
    const to = (el: HTMLElement | null, instant = false) => {
      const next = el
        ? { opacity: 1, width: `${el.offsetWidth}px`, height: `${el.offsetHeight}px`, transform: `translate(${el.offsetLeft}px, ${el.offsetTop}px)` }
        : { opacity: 0 };
      pill.animate([next], { duration: instant || still() ? 0 : 380, easing: 'cubic-bezier(.3,1.25,.5,1)', fill: 'forwards' });
    };
    const home = () => box.querySelector<HTMLElement>(active);
    const over = (e: Event) => { const t = (e.target as HTMLElement).closest<HTMLElement>('a, button'); if (t && box.contains(t)) to(t); };
    const back = () => to(home());
    to(home(), !pill.getAnimations().length);
    box.addEventListener('pointerover', over); box.addEventListener('pointerleave', back); box.addEventListener('focusin', over); box.addEventListener('focusout', back);
    const ro = new ResizeObserver(() => to(home(), true)); ro.observe(box);
    return () => { ro.disconnect(); box.removeEventListener('pointerover', over); box.removeEventListener('pointerleave', back); box.removeEventListener('focusin', over); box.removeEventListener('focusout', back); };
  }, [active]);
  return <i ref={ref} className="glide" aria-hidden="true" />;
}

/** Button to Progress: fills, runs the action, then confirms. `check` can stop it before it starts. */
export function ProgressButton({ className, disabled, check, run, done = 'Added', children }: { className: string; disabled?: boolean; check?: () => boolean; run: () => unknown; done?: string; children: React.ReactNode }) {
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const start = () => {
    if (state !== 'idle' || (check && !check())) return;
    setState('busy');
    timers.current.push(window.setTimeout(async () => {
      await run(); setState('done');
      timers.current.push(window.setTimeout(() => setState('idle'), 1100));
    }, 650));
  };
  return (
    <button type="button" className={`${className} progressbtn progressbtn--${state}`} disabled={disabled} aria-busy={state === 'busy'} onClick={start}>
      <span>{state === 'done' ? <><FontAwesomeIcon icon={faCheck} /> {done}</> : children}</span>
    </button>
  );
}

/** Hold to Confirm: the action runs only after a full press. Assistive tech that sends a plain click gets a confirm prompt. */
export function HoldButton({ children, run, className = '' }: { children: React.ReactNode; run: () => void; className?: string }) {
  const [holding, setHolding] = useState(false);
  const timer = useRef(0);
  const pressed = useRef(false);
  const stop = () => { clearTimeout(timer.current); setHolding(false); };
  const start = () => { pressed.current = true; setHolding(true); timer.current = window.setTimeout(() => { setHolding(false); run(); }, 1200); };
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button type="button" className={`holdbtn ${holding ? 'holdbtn--on' : ''} ${className}`}
      onPointerDown={(e) => { if (e.button === 0) start(); }} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
      onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); } }} onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); stop(); } }}
      onClick={(e) => { if (e.detail === 0 && !pressed.current && window.confirm('Are you sure?')) run(); pressed.current = false; }} onContextMenu={(e) => e.preventDefault()}>
      <span>{children}</span>
    </button>
  );
}

/** Origin-Aware Menu: the list grows out of the corner of the button that opened it. */
export function Dropdown<T extends string>({ label, value, options, onChange, className = '' }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void; className?: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const items = () => Array.from(root.current!.querySelectorAll<HTMLButtonElement>('[role=option]'));
  const close = () => { setOpen(false); root.current!.querySelector('button')!.focus(); };
  useEffect(() => {
    if (!open) return;
    items().find((i) => i.getAttribute('aria-selected') === 'true')?.focus();
    const out = (e: PointerEvent) => { if (!root.current!.contains(e.target as Node)) setOpen(false); };
    addEventListener('pointerdown', out);
    return () => removeEventListener('pointerdown', out);
  }, [open]);
  const keys = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && open) { e.preventDefault(); close(); }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    if (!open) return setOpen(true);
    const list = items(), at = list.indexOf(document.activeElement as HTMLButtonElement);
    list[(at + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length].focus();
  };
  return (
    <div ref={root} className={`drop ${open ? 'drop--open' : ''} ${className}`} onKeyDown={keys} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <button type="button" className="drop__btn" aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-label={`${label}: ${options.find((o) => o[0] === value)?.[1]}`} onClick={() => setOpen(!open)}>
        {options.find((o) => o[0] === value)?.[1]} <FontAwesomeIcon icon={faChevronDown} />
      </button>
      <ul id={id} role="listbox" aria-label={label} className="drop__list">
        {options.map(([v, text]) => <li key={v}><button type="button" role="option" aria-selected={v === value} onClick={() => { onChange(v); close(); }}>{text}</button></li>)}
      </ul>
    </div>
  );
}

/** Liquid Heart: the Font Awesome heart fills from the bottom with a moving wave. */
export function LiquidHeart() {
  const id = useId();
  const d = faHeart.icon[4] as string;
  return (
    <svg className="liquid" viewBox="-24 -24 560 560" aria-hidden="true">
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}><g className="liquid__level"><path className="liquid__wave" d="M-512 40q64 -56 128 0t128 0t128 0t128 0t128 0t128 0t128 0t128 0V640H-512Z" /></g></g>
      <path className="liquid__line" d={d} />
    </svg>
  );
}

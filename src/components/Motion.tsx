'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Page-wide motion: scroll reveals, Skeleton Handoff for images, Magnetic Buttons and Velocity Tilt on cards. */
export function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('will-reveal'); io.observe(el); } });
    return () => io.disconnect();
  }, [path]);

  /* Skeleton Handoff: an image that is still loading shows a shimmer, then fades in. */
  useEffect(() => {
    const mark = (img: HTMLImageElement) => { if (!img.complete) img.dataset.loading = ''; };
    const done = (e: Event) => { if (e.target instanceof HTMLImageElement) delete e.target.dataset.loading; };
    const scan = (n: Node) => { if (n instanceof HTMLImageElement) mark(n); else if (n instanceof Element) n.querySelectorAll('img').forEach(mark); };
    scan(document.body);
    const mo = new MutationObserver((ms) => ms.forEach((m) => (m.type === 'attributes' ? mark(m.target as HTMLImageElement) : m.addedNodes.forEach(scan))));
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
    document.addEventListener('load', done, true); document.addEventListener('error', done, true);
    return () => { mo.disconnect(); document.removeEventListener('load', done, true); document.removeEventListener('error', done, true); };
  }, []);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const spring = 'cubic-bezier(.3,1.4,.5,1)';
    let button: HTMLElement | null = null, card: HTMLElement | null = null, lastX = 0, lastT = 0, rest = 0;
    const to = (el: HTMLElement, transform: string, duration: number) => {
      const old = el.getAnimations().filter((a) => a.id === 'fx');
      const a = el.animate([{ transform }], { duration, easing: spring, fill: 'forwards' }); a.id = 'fx';
      a.finished.then(() => old.forEach((o) => o.cancel())).catch(() => {});
    };
    const move = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const b = t.closest<HTMLElement>('.btn:not(:disabled), .stamp');
      if (button && button !== b) to(button, 'translate(0, 0)', 450);
      button = b;
      if (b) {
        const r = b.getBoundingClientRect(), clamp = (n: number) => Math.max(-7, Math.min(7, n));
        to(b, `translate(${clamp((e.clientX - r.left - r.width / 2) * .14)}px, ${clamp((e.clientY - r.top - r.height / 2) * .24)}px)`, 220);
      }
      const c = t.closest<HTMLElement>('.card__stage');
      if (card && card !== c) to(card, 'perspective(900px) rotateY(0deg) scale(1)', 600);
      if (c && !t.closest('.card__panel')) {
        const speed = c === card ? (e.clientX - lastX) / Math.max(16, e.timeStamp - lastT) : 0;
        const deg = Math.max(-6, Math.min(6, speed * 5));
        to(c, `perspective(900px) rotateY(${deg}deg) scale(1.01)`, 260);
        clearTimeout(rest); rest = window.setTimeout(() => to(c, 'perspective(900px) rotateY(0deg) scale(1)', 600), 120);
      }
      card = c; lastX = e.clientX; lastT = e.timeStamp;
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => { clearTimeout(rest); document.removeEventListener('pointermove', move); };
  }, []);

  return <div className="scrollbar" aria-hidden="true" />;
}

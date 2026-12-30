'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Scroll reveals (off with reduced motion) and the page progress line. */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('will-reveal'); io.observe(el); } });
    return () => io.disconnect();
  }, [path]);
  return <div className="scrollbar" aria-hidden="true" />;
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Motion() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname.startsWith('/admin') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        io.unobserve(e.target);
        e.target.animate(
          [{ opacity: 0, translate: '0 36px', scale: '0.94', filter: 'blur(6px)' }, { opacity: 1, translate: '0 0', scale: '1', filter: 'blur(0)' }],
          { duration: 800, delay: Math.min(i * 80, 480), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' },
        );
      });
    });
    const scan = () => document.querySelectorAll('main :is(h1,h2,h3,p,li,img,.card,.btn-primary,.btn-secondary,label), footer :is(h3,li,p)').forEach((el) => {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    let last: HTMLElement | null = null;
    const reset = () => { if (last) last.style.rotate = ''; last = null; };
    const tilt = (e: PointerEvent) => {
      const card = e.pointerType === 'mouse' ? (e.target as Element).closest<HTMLElement>('main .card:not(:has(input))') : null;
      if (card !== last) reset();
      if (!card) return;
      last = card;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 10}deg`;
    };
    addEventListener('pointermove', tilt);
    return () => { io.disconnect(); mo.disconnect(); removeEventListener('pointermove', tilt); reset(); };
  }, [pathname]);

  if (pathname.startsWith('/admin')) return null;
  return (
    <div aria-hidden="true">
      <div className="scroll-bar" />
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className="leaf" style={{ left: `${i * 10 + 3}%`, animationDelay: `${-i * 2.3}s`, animationDuration: `${14 + (i % 4) * 4}s` }} />
      ))}
    </div>
  );
}

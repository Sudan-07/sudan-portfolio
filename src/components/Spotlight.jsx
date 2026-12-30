import { useEffect, useRef } from 'react';

/**
 * Subtle GPU-light radial spotlight that tracks the pointer.
 */
export default function Spotlight() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let raf = 0;
    let x = window.innerWidth / 2;
    let y = 240;

    const render = () => {
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      raf = 0;
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(render);
    };

    render();
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="bg-grid pointer-events-none fixed inset-0 -z-20" aria-hidden="true" />
      <div
        ref={ref}
        className="pointer-events-none fixed inset-0 -z-10 transition-opacity duration-500"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(600px circle at var(--mx, 50%) var(--my, 240px), var(--spotlight), transparent 65%)',
        }}
      />
    </>
  );
}

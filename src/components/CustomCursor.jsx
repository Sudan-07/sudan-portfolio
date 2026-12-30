import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR = 'a, button, [role="tab"], [role="button"], label';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

/**
 * Ultra-smooth GPU-accelerated custom cursor for desktop fine pointers.
 * - Zero React re-renders on pointermove (uses requestAnimationFrame lerp)
 * - Expands gently on buttons/links
 * - Gracefully restores native I-beam on text inputs & editable code card
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const canUseCursor =
      window.matchMedia('(pointer: fine) and (hover: hover)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canUseCursor) return;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let mode = 'default'; // default | pointer | text
    let pressed = false;
    let rafId = 0;

    const updateClasses = () => {
      const baseOpacity = visible && mode !== 'text' ? '1' : '0';
      dot.style.opacity = baseOpacity;
      ring.style.opacity = baseOpacity;

      if (mode === 'pointer') {
        ring.dataset.state = pressed ? 'press' : 'pointer';
        dot.dataset.state = pressed ? 'press' : 'pointer';
      } else {
        ring.dataset.state = pressed ? 'press' : 'default';
        dot.dataset.state = pressed ? 'press' : 'default';
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (!visible) {
        // Snap ring on first entry so it doesn't fly in from (-100, -100)
        ringX = e.clientX;
        ringY = e.clientY;
        visible = true;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target;
      let nextMode = 'default';
      if (target instanceof Element) {
        if (target.closest(TEXT_INPUT_SELECTOR)) {
          nextMode = 'text';
        } else if (target.closest(INTERACTIVE_SELECTOR)) {
          nextMode = 'pointer';
        }
      }

      if (nextMode !== mode) {
        mode = nextMode;
      }
      updateClasses();
    };

    const onDown = () => {
      pressed = true;
      updateClasses();
    };

    const onUp = () => {
      pressed = false;
      updateClasses();
    };

    const onLeave = () => {
      visible = false;
      updateClasses();
    };

    const onEnter = () => {
      visible = true;
      updateClasses();
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      root.classList.remove('has-custom-cursor');
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}

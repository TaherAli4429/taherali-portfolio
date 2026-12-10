import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorMode, setCursorMode] = useState('default'); // default | interactive | view
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse =
      window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

    if (prefersReduced || isCoarse) {
      return undefined;
    }

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId = null;
    let firstMove = true;

    const handleMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (firstMove) {
        ring.x = e.clientX;
        ring.y = e.clientY;
        firstMove = false;
        setEnabled(true);
      }

      const target = e.target;
      if (target && typeof target.closest === 'function') {
        if (target.closest('[data-cursor="view"]')) {
          setCursorMode('view');
        } else if (target.closest('a, button, input, textarea, [data-cursor="interactive"]')) {
          setCursorMode('interactive');
        } else {
          setCursorMode('default');
        }
      }
    };

    const handleLeave = () => {
      setEnabled(false);
    };

    const handleEnter = () => {
      setEnabled(true);
    };

    const render = () => {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[950] hidden lg:block">
      {/* Precision Inner Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full transition-opacity duration-200 ${
          cursorMode === 'view' ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          width: 6,
          height: 6,
          backgroundColor: 'var(--accent)',
        }}
      />

      {/* Lagging Outer Ring / View Pill */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ease-out"
        style={{
          width: cursorMode === 'view' ? 68 : cursorMode === 'interactive' ? 46 : 30,
          height: cursorMode === 'view' ? 68 : cursorMode === 'interactive' ? 46 : 30,
          backgroundColor: cursorMode === 'view' ? 'var(--accent)' : 'transparent',
          border:
            cursorMode === 'view'
              ? '1px solid var(--accent)'
              : cursorMode === 'interactive'
              ? '1.5px solid var(--accent)'
              : '1px solid var(--border-strong)',
        }}
      >
        {cursorMode === 'view' && (
          <span
            className="font-mono text-[11px] font-medium uppercase tracking-widest"
            style={{ color: 'var(--accent-ink)' }}
          >
            View
          </span>
        )}
      </div>
    </div>
  );
};

export default CustomCursor;

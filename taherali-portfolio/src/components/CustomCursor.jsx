import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [mode, setMode] = useState('default'); // default | link | view
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch =
      window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (prefersReduced || isTouch) return undefined;

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId = null;
    let first = true;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (first) {
        ring.x = e.clientX;
        ring.y = e.clientY;
        first = false;
        setVisible(true);
      }

      const target = e.target;
      if (target && typeof target.closest === 'function') {
        if (target.closest('[data-cursor="view"]')) {
          setMode('view');
        } else if (target.closest('a, button, input, textarea')) {
          setMode('link');
        } else {
          setMode('default');
        }
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[950] hidden lg:block">
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#8E6FCE] transition-opacity duration-200 ${
          mode === 'view' ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ease-out ${
          mode === 'view'
            ? 'w-16 h-16 bg-[#8E6FCE] border border-[#8E6FCE]'
            : mode === 'link'
            ? 'w-11 h-11 border-2 border-[#8E6FCE] bg-[#8E6FCE]/10'
            : 'w-7 h-7 border border-white/40 mix-blend-difference'
        }`}
      >
        {mode === 'view' && (
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-white">
            View
          </span>
        )}
      </div>
    </div>
  );
};

export default CustomCursor;

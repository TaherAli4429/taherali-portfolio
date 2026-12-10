import { useEffect, useRef, useState } from 'react';
import { useLenis } from '../animations/useLenis';

/**
 * Desktop custom cursor (dot + ring + "View" label over project cards)
 * layered with a performant canvas particle trail whose intensity scales with Lenis velocity.
 */
const CustomCursor = () => {
  const canvasRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const { getVelocity } = useLenis();

  const [mode, setMode] = useState('default'); // default | link | view
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch =
      window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (prefersReduced || isTouch) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    const handleResize = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const pos = { x: -120, y: -120, lastX: -120, lastY: -120 };
    const ring = { x: -120, y: -120 };
    const particles = [];
    const maxParticles = 54;
    const colors = ['rgba(34, 211, 238, ', 'rgba(31, 91, 255, ', 'rgba(255, 181, 71, '];
    let firstMove = true;
    let rafId = null;

    class Particle {
      constructor(x, y, dx, dy, speedBoost) {
        this.x = x;
        this.y = y;
        this.vx = dx * 0.14 + (Math.random() - 0.5) * (0.65 + speedBoost);
        this.vy = dy * 0.14 + (Math.random() - 0.5) * (0.65 + speedBoost);
        this.size = Math.random() * 2.2 + 1.1;
        this.alpha = 0.85;
        this.decay = Math.random() * 0.02 + 0.014;
        this.color = colors[Math.random() < 0.12 ? 2 : Math.random() < 0.65 ? 0 : 1];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.96;
        this.vy *= 0.96;
        this.alpha -= this.decay;
        if (this.size > 0.2) this.size -= 0.02;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0.2, this.size), 0, Math.PI * 2);
        ctx.fillStyle = `${this.color}${Math.max(0, this.alpha)})`;
        ctx.fill();
      }
    }

    const onMove = (e) => {
      pos.lastX = pos.x;
      pos.lastY = pos.y;
      pos.x = e.clientX;
      pos.y = e.clientY;

      if (firstMove) {
        ring.x = e.clientX;
        ring.y = e.clientY;
        pos.lastX = e.clientX;
        pos.lastY = e.clientY;
        firstMove = false;
        setVisible(true);
      }

      const target = e.target;
      if (target && typeof target.closest === 'function') {
        if (target.closest('a, button, input, textarea, [role="button"][data-cursor="link"]')) {
          setMode('link');
        } else if (target.closest('[data-cursor="view"]')) {
          setMode('view');
        } else {
          setMode('default');
        }
      }

      const dx = pos.x - pos.lastX;
      const dy = pos.y - pos.lastY;
      const mouseSpeed = Math.sqrt(dx * dx + dy * dy);
      const scrollBoost = Math.min(2, Math.abs(getVelocity()) * 0.15);
      const spawnCount = Math.min(Math.floor(mouseSpeed / 6) + (scrollBoost > 0.5 ? 2 : 1), 4);

      for (let i = 0; i < spawnCount; i++) {
        if (particles.length < maxParticles) {
          particles.push(
            new Particle(
              pos.x + (Math.random() - 0.5) * 6,
              pos.y + (Math.random() - 0.5) * 6,
              dx,
              dy,
              scrollBoost
            )
          );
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

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.update();
          if (p.alpha <= 0) {
            particles.splice(i, 1);
          } else {
            p.draw();
          }
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [getVelocity]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-[45] hidden lg:block"
      />

      {visible && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[950] hidden lg:block">
          <div
            ref={dotRef}
            className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#22D3EE] transition-opacity duration-200 ${
              mode === 'view' ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <div
            ref={ringRef}
            className={`fixed top-0 left-0 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ease-out ${
              mode === 'view'
                ? 'w-16 h-16 bg-[#22D3EE] border border-[#22D3EE]'
                : mode === 'link'
                ? 'w-11 h-11 border-2 border-[#22D3EE] bg-[#22D3EE]/10'
                : 'w-7 h-7 border border-white/45 mix-blend-difference'
            }`}
          >
            {mode === 'view' && (
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#06080D]">
                View
              </span>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default CustomCursor;

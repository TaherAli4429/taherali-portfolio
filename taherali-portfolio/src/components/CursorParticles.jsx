import { useEffect, useRef } from 'react';

const CursorParticles = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -200, y: -200, lastX: -200, lastY: -200, active: false });
  const ringRef = useRef({ x: -200, y: -200, scale: 1 });
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice =
      window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

    if (prefersReducedMotion || isTouchDevice) {
      return undefined;
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const maxParticles = 46;
    const palette = [
      'rgba(200, 255, 46, ',  // Electric lime
      'rgba(139, 92, 246, ',  // Controlled violet
      'rgba(167, 139, 250, ', // Soft violet
    ];

    class Particle {
      constructor(x, y, dx, dy) {
        this.x = x;
        this.y = y;
        this.vx = dx * 0.14 + (Math.random() - 0.5) * 0.65;
        this.vy = dy * 0.14 + (Math.random() - 0.5) * 0.65;
        this.size = Math.random() * 2 + 1.2;
        this.alpha = 0.78;
        this.decay = Math.random() * 0.018 + 0.012;
        this.color = palette[Math.floor(Math.random() * palette.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.96;
        this.vy *= 0.96;
        this.alpha -= this.decay;
        if (this.size > 0.2) this.size -= 0.018;
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0.2, this.size), 0, Math.PI * 2);
        ctx.fillStyle = `${this.color}${Math.max(0, this.alpha)})`;
        ctx.fill();
        ctx.restore();
      }
    }

    const handleMouseMove = (e) => {
      const m = mouseRef.current;
      if (!m.active) {
        ringRef.current.x = e.clientX;
        ringRef.current.y = e.clientY;
      }
      m.active = true;
      m.lastX = m.x;
      m.lastY = m.y;
      m.x = e.clientX;
      m.y = e.clientY;

      const target = e.target;
      const isInteractive =
        target &&
        typeof target.closest === 'function' &&
        Boolean(target.closest('a, button, input, textarea, [data-cursor-interactive="true"]'));
      ringRef.current.scale = isInteractive ? 1.75 : 1;

      const dx = m.x - m.lastX;
      const dy = m.y - m.lastY;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const count = Math.min(Math.floor(speed / 7) + 1, 3);

      for (let i = 0; i < count; i++) {
        if (particlesRef.current.length < maxParticles) {
          particlesRef.current.push(
            new Particle(
              m.x + (Math.random() - 0.5) * 6,
              m.y + (Math.random() - 0.5) * 6,
              dx,
              dy
            )
          );
        }
      }
    };

    const handleLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const m = mouseRef.current;
      const ring = ringRef.current;

      if (m.active) {
        ring.x += (m.x - ring.x) * 0.22;
        ring.y += (m.y - ring.y) * 0.22;

        // Soft ambient spotlight
        const grad = ctx.createRadialGradient(ring.x, ring.y, 0, ring.x, ring.y, 130);
        grad.addColorStop(0, 'rgba(200, 255, 46, 0.045)');
        grad.addColorStop(0.45, 'rgba(139, 92, 246, 0.03)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, 130, 0, Math.PI * 2);
        ctx.fill();

        // Editorial tracking ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, 12 * ring.scale, 0, Math.PI * 2);
        ctx.strokeStyle = ring.scale > 1 ? 'rgba(200, 255, 46, 0.45)' : 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        if (p.alpha <= 0) {
          particles.splice(i, 1);
        } else {
          p.draw();
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[45]"
    />
  );
};

export default CursorParticles;

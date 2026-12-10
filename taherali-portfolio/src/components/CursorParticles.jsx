import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useIsTouch } from '../animations/useIsTouch';

const CursorParticles = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0, active: false });
  const particlesRef = useRef([]);
  const animationFrameIdRef = useRef(null);
  const isTouch = useIsTouch();
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (shouldReduce || isTouch) return undefined;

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

    window.addEventListener('resize', handleResize);
    handleResize();

    const maxParticles = 64;
    const tealPalette = [
      'rgba(18, 165, 140, ',
      'rgba(126, 231, 211, ',
      'rgba(11, 107, 92, ',
    ];

    class Particle {
      constructor(x, y, dx, dy) {
        this.x = x;
        this.y = y;
        this.vx = dx * 0.18 + (Math.random() - 0.5) * 0.75;
        this.vy = dy * 0.18 + (Math.random() - 0.5) * 0.75;
        this.size = Math.random() * 2.2 + 1.2;
        this.alpha = 0.9;
        this.decay = Math.random() * 0.016 + 0.012;
        this.color = tealPalette[Math.floor(Math.random() * tealPalette.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
        this.vx *= 0.97;
        this.vy *= 0.97;
        if (this.size > 0.15) this.size -= 0.02;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0.15, this.size), 0, Math.PI * 2);
        ctx.fillStyle = `${this.color}${Math.max(0, this.alpha)})`;
        ctx.fill();
      }
    }

    const handleMouseMove = (e) => {
      const mouse = mouseRef.current;
      mouse.active = true;
      mouse.lastX = mouse.x;
      mouse.lastY = mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      const dx = mouse.x - mouse.lastX;
      const dy = mouse.y - mouse.lastY;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const count = Math.min(Math.floor(speed / 5) + 1, 5);

      for (let i = 0; i < count; i++) {
        if (particlesRef.current.length < maxParticles) {
          particlesRef.current.push(
            new Particle(
              mouse.x + (Math.random() - 0.5) * 8,
              mouse.y + (Math.random() - 0.5) * 8,
              dx,
              dy
            )
          );
        }
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleMouseEnter = () => {
      mouseRef.current.active = true;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;
      if (mouse.active) {
        const gradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          140
        );
        gradient.addColorStop(0, 'rgba(18, 165, 140, 0.09)');
        gradient.addColorStop(0.5, 'rgba(126, 231, 211, 0.03)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 140, 0, Math.PI * 2);
        ctx.fill();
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

      animationFrameIdRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [isTouch, shouldReduce]);

  if (isTouch || shouldReduce) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[1] mix-blend-screen"
    />
  );
};

export default CursorParticles;


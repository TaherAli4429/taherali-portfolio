import { useEffect, useRef } from 'react';
import { useLenis } from './useLenis';

/**
 * Infinite RAF marquee whose speed boosts dynamically with Lenis scroll velocity,
 * pauses on hover, pauses when off-screen, and disables under reduced motion.
 */
const Marquee = ({
  items,
  direction = 'left', // 'left' | 'right'
  speed = 48, // px per second
  renderItem,
  className = '',
}) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);
  const offsetRef = useRef(0);
  const { getVelocity } = useLenis();

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    let rafId = null;
    let lastTime = performance.now();
    const dirSign = direction === 'right' ? 1 : -1;

    const step = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!pausedRef.current && visibleRef.current) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          const velocityBoost = Math.min(180, Math.abs(getVelocity()) * 5.5);
          const currentSpeed = speed + velocityBoost;
          offsetRef.current += dirSign * currentSpeed * dt;

          if (offsetRef.current <= -halfWidth) {
            offsetRef.current += halfWidth;
          } else if (offsetRef.current >= 0) {
            offsetRef.current -= halfWidth;
          }

          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    if (direction === 'right') {
      offsetRef.current = -(track.scrollWidth / 2 || 200);
    }

    rafId = requestAnimationFrame(step);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [direction, speed, getVelocity]);

  const loopItems = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className={`overflow-hidden select-none ${className}`}
    >
      <div ref={trackRef} className="flex w-max items-center gap-4 will-change-transform">
        {loopItems.map((item, idx) => (
          <div key={`${typeof item === 'string' ? item : item.id || idx}-${idx}`} className="shrink-0">
            {renderItem(item, idx)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;


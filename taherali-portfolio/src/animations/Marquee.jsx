import { useEffect, useRef } from 'react';
import { useLenis } from './useLenis';
import { useIsTouch } from './useIsTouch';

/**
 * Infinite dual-half marquee reacting to Lenis scroll velocity,
 * slowing smoothly on touch devices, and pausing off-screen / on desktop hover.
 */
const Marquee = ({
  items = [],
  direction = 'left', // 'left' | 'right'
  speed = 46, // px/sec
  renderItem,
  className = '',
}) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const hoveredRef = useRef(false);
  const visibleRef = useRef(true);
  const { getVelocity } = useLenis();
  const isTouch = useIsTouch();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const container = containerRef.current;
    const track = trackRef.current;
    if (prefersReduced || !container || !track) return undefined;

    const initHalf = track.scrollWidth / 2;
    if (direction === 'right' && initHalf > 0) {
      offsetRef.current = -initHalf;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = null;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (visibleRef.current && (!hoveredRef.current || isTouch)) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          const velBoost = Math.min(3.0, Math.abs(getVelocity()) * 0.2);
          const effectiveSpeed = (isTouch ? speed * 0.68 : speed) * (1 + velBoost);
          const dir = direction === 'left' ? -1 : 1;

          offsetRef.current += dir * effectiveSpeed * dt;

          if (direction === 'left' && offsetRef.current <= -halfWidth) {
            offsetRef.current += halfWidth;
          } else if (direction === 'right' && offsetRef.current >= 0) {
            offsetRef.current -= halfWidth;
          }

          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [direction, speed, getVelocity, isTouch]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        if (!isTouch) hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className={`overflow-hidden w-full select-none ${className}`}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center gap-4 pr-4"
          >
            {items.map((item, i) => (
              <div key={`${dupIndex}-${i}`} className="shrink-0">
                {renderItem ? renderItem(item, i) : item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;

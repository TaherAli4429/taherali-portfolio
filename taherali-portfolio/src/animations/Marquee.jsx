import { useEffect, useRef, useState } from 'react';

/**
 * Smooth CSS-driven infinite marquee that pauses on hover and when off-screen.
 */
const Marquee = ({
  items,
  direction = 'left',
  renderItem,
  className = '',
}) => {
  const containerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const loopItems = [...items, ...items];
  const trackClass = direction === 'right' ? 'marquee-track-right' : 'marquee-track-left';

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`overflow-hidden select-none ${className}`}
    >
      <div className={`${trackClass} gap-4 ${isPaused || !isVisible ? 'marquee-paused' : ''}`}>
        {loopItems.map((item, idx) => (
          <div key={`${item.id || item.label || idx}-${idx}`} className="shrink-0">
            {renderItem(item, idx)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;

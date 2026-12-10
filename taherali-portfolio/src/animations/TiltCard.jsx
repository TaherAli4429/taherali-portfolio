import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useIsTouch } from './useIsTouch';

/**
 * Reusable card surface with 3D mouse tilt + ember spotlight on desktop,
 * gracefully degrading to crisp :active press feedback on touch viewports.
 */
const TiltCard = ({ children, className = '', spotlightColor = 'rgba(255, 90, 31, 0.14)' }) => {
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();
  const isTouch = useIsTouch();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 0, sy: 0, active: false });

  const onMove = (e) => {
    if (shouldReduce || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setTilt({
      rx: -((y / rect.height) - 0.5) * 7,
      ry: ((x / rect.width) - 0.5) * 7,
      sx: x,
      sy: y,
      active: true,
    });
  };

  if (isTouch || shouldReduce) {
    return (
      <div className={`relative transition-transform duration-200 active:scale-[0.985] ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div className="[perspective:900px] h-full">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className={`relative h-full overflow-hidden ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(300px circle at ${tilt.sx}px ${tilt.sy}px, ${spotlightColor}, transparent 62%)`,
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
};

export default TiltCard;


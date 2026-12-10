import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '../constants/motion';

export const MagneticButton = ({ children, className = '', strength = 0.25 }) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const shouldReduce = useReducedMotion();

  const onMouseMove = (e) => {
    if (shouldReduce || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const onMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 20, mass: 0.4 }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
};

export const SplitLineReveal = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.055,
  inView = false,
}) => {
  const shouldReduce = useReducedMotion();
  const words = text.split(' ');

  if (shouldReduce) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.22em] last:mr-0"
        >
          <motion.span
            aria-hidden="true"
            className="inline-block"
            initial={{ y: '108%', opacity: 0 }}
            animate={inView ? undefined : { y: '0%', opacity: 1 }}
            whileInView={inView ? { y: '0%', opacity: 1 } : undefined}
            viewport={inView ? { once: true, amount: 0.3 } : undefined}
            transition={{
              duration: 0.72,
              delay: delay + idx * stagger,
              ease: EASE_EDITORIAL,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

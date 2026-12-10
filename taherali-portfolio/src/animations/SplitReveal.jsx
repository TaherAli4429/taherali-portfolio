import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from './useLenis';
import { EASE_EDITORIAL } from '../constants/motion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Masked line-by-line / word reveal with optional subtle Lenis scroll velocity skewY.
 */
const SplitReveal = ({
  lines,
  text,
  className = '',
  delay = 0,
  stagger = 0.08,
  inView = true,
  animateNow = true,
  skewOnScroll = false,
  mode = 'words',
}) => {
  const shouldReduce = useReducedMotion();
  const wrapRef = useRef(null);
  const { subscribe } = useLenis();

  useEffect(() => {
    if (!skewOnScroll || shouldReduce || !wrapRef.current) return undefined;
    const setSkew = gsap.quickTo(wrapRef.current, 'skewY', {
      duration: 0.35,
      ease: 'power2.out',
    });

    let resetTimer = null;
    const unsub = subscribe(({ velocity }) => {
      const clamped = Math.max(-3.5, Math.min(3.5, velocity * 0.14));
      setSkew(clamped);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => setSkew(0), 120);
    });

    return () => {
      clearTimeout(resetTimer);
      unsub();
    };
  }, [skewOnScroll, shouldReduce, subscribe]);

  if (shouldReduce) {
    if (lines) {
      return (
        <span className={className}>
          {lines.map((l, i) => (
            <span key={i} className="block">
              {l}
            </span>
          ))}
        </span>
      );
    }
    return <span className={className}>{text}</span>;
  }

  if (lines && Array.isArray(lines)) {
    return (
      <span ref={wrapRef} className={`block will-change-transform ${className}`} aria-label={lines.join(' ')}>
        {lines.map((line, idx) => (
          <span key={`${line}-${idx}`} className="block overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="block"
              initial={{ y: '108%', opacity: 0 }}
              animate={inView ? undefined : animateNow ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
              whileInView={inView ? { y: '0%', opacity: 1 } : undefined}
              viewport={inView ? { once: true, amount: 0.25 } : undefined}
              transition={{ duration: 0.78, delay: delay + idx * stagger, ease: EASE_EDITORIAL }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </span>
    );
  }

  const tokens = mode === 'chars' ? (text || '').split('') : (text || '').split(' ');

  return (
    <span ref={wrapRef} className={`inline-block will-change-transform ${className}`} aria-label={text}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className={`inline-block overflow-hidden align-bottom ${mode === 'words' ? 'mr-[0.24em] last:mr-0' : ''}`}
        >
          <motion.span
            aria-hidden="true"
            className="inline-block"
            initial={{ y: '108%', opacity: 0 }}
            animate={inView ? undefined : animateNow ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
            whileInView={inView ? { y: '0%', opacity: 1 } : undefined}
            viewport={inView ? { once: true, amount: 0.25 } : undefined}
            transition={{ duration: 0.7, delay: delay + idx * stagger, ease: EASE_EDITORIAL }}
          >
            {token === ' ' ? '\u00A0' : token}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

export default SplitReveal;


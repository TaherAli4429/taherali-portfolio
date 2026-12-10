import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { useLenis } from './useLenis';
import { useIsTouch } from './useIsTouch';
import { DURATION, EASE_REVEAL, STAGGER } from '../constants/motion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Masked reveal powered by SplitType on desktop headings + lightweight slide on touch.
 * Includes optional desktop-only scroll-velocity skewY driven by Lenis.
 */
const SplitReveal = ({
  lines,
  text,
  className = '',
  delay = 0,
  stagger = STAGGER.tight,
  inView = true,
  animateNow = true,
  skewOnScroll = false,
  mode = 'words', // words | chars
}) => {
  const shouldReduce = useReducedMotion();
  const isTouch = useIsTouch();
  const wrapRef = useRef(null);
  const splitTargetRef = useRef(null);
  const { subscribe } = useLenis();

  // Desktop-only subtle scroll-velocity skewY
  useEffect(() => {
    if (!skewOnScroll || shouldReduce || isTouch || !wrapRef.current) return undefined;

    const setSkew = gsap.quickTo(wrapRef.current, 'skewY', {
      duration: DURATION.fast,
      ease: 'power2.out',
    });

    let resetTimer = null;
    const unsub = subscribe(({ velocity }) => {
      const clamped = Math.max(-3.0, Math.min(3.0, velocity * 0.12));
      setSkew(clamped);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => setSkew(0), 110);
    });

    return () => {
      clearTimeout(resetTimer);
      unsub();
    };
  }, [skewOnScroll, shouldReduce, isTouch, subscribe]);

  // Desktop SplitType word/char animation for plain string headings
  useEffect(() => {
    if (lines || !text || shouldReduce || isTouch || !splitTargetRef.current) return undefined;

    const el = splitTargetRef.current;
    const split = new SplitType(el, {
      types: mode === 'chars' ? 'words,chars' : 'lines,words',
    });

    const targets = mode === 'chars' ? split.chars : split.words;
    if (!targets || !targets.length) return () => split.revert();

    targets.forEach((node) => {
      node.style.display = 'inline-block';
      node.style.willChange = 'transform, opacity';
    });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { yPercent: 95, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: DURATION.base,
          delay,
          stagger: mode === 'chars' ? 0.02 : stagger,
          ease: 'power3.out',
          scrollTrigger: inView
            ? {
                trigger: el,
                start: 'top 88%',
                once: true,
              }
            : undefined,
        }
      );
    }, wrapRef);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [lines, text, shouldReduce, isTouch, mode, delay, stagger, inView]);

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

  // Controlled Hero / stacked lines mode
  if (lines && Array.isArray(lines)) {
    return (
      <span
        ref={wrapRef}
        className={`block ${className}`}
        aria-label={lines.join(' ')}
      >
        {lines.map((line, idx) => (
          <span key={`${line}-${idx}`} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              aria-hidden="true"
              className="block"
              initial={{ y: '106%', opacity: 0 }}
              animate={
                inView
                  ? undefined
                  : animateNow
                  ? { y: '0%', opacity: 1 }
                  : { y: '106%', opacity: 0 }
              }
              whileInView={inView ? { y: '0%', opacity: 1 } : undefined}
              viewport={inView ? { once: true, amount: 0.25 } : undefined}
              transition={{
                duration: DURATION.slow,
                delay: delay + idx * stagger,
                ease: EASE_REVEAL,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </span>
    );
  }

  // Mobile/Touch: lightweight whole-heading reveal to maintain 60fps
  if (isTouch) {
    return (
      <motion.span
        ref={wrapRef}
        className={`inline-block ${className}`}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: DURATION.base, delay, ease: EASE_REVEAL }}
      >
        {text}
      </motion.span>
    );
  }

  return (
    <span ref={wrapRef} className={`inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`}>
      <span ref={splitTargetRef} className="inline-block">
        {text}
      </span>
    </span>
  );
};

export default SplitReveal;

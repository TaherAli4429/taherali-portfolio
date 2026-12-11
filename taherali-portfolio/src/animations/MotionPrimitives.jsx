import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { useIsTouch } from './useIsTouch';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Reusable masked letter-by-letter or faster word-by-word rising text reveal.
 * Caps total stagger budget automatically so every heading completes within <= 1s,
 * preserves gradient spans without mid-word breaks, and keeps aria-label accessible.
 */
export const AnimatedText = ({
  as: Tag = 'h2',
  text = '',
  mode = 'letter',
  gradientText = '',
  gradientClassName = 'contact-keyword-text',
  reducedGradientClassName = 'text-accent-light',
  className = '',
  style,
  delay = 0,
  duration,
  inView = true,
  animateNow = true,
  lineBreakClassName = '',
  noWrap = false,
}) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.12 });
  const shouldReduce = useReducedMotion();

  const cleanAriaLabel = text.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
  const active = inView ? isInView : animateNow;

  const lines = text.split('\n');
  const isLetter = mode === 'letter';
  const itemDur = duration ?? (isLetter ? 0.44 : 0.35);
  const maxEnd = 0.94;
  const budget = Math.max(0.12, maxEnd - delay - itemDur);

  const tokens = [];
  let runningTotal = 0;

  lines.forEach((line, lIdx) => {
    const words = line.trim().split(/\s+/).filter(Boolean);
    words.forEach((word, wIdx) => {
      const bareWord = word.replace(/[.,!?;:]+$/g, '');
      const isGrad =
        Boolean(gradientText) &&
        (word.toLowerCase() === gradientText.toLowerCase() ||
          bareWord.toLowerCase() === gradientText.toLowerCase());
      const parts = isLetter ? word.split('') : [word];
      const startIndex = runningTotal;
      runningTotal += parts.length;
      tokens.push({
        type: 'word',
        word,
        parts,
        isGrad,
        startIndex,
        hasSpaceAfter: wIdx < words.length - 1,
      });
    });
    if (lIdx < lines.length - 1) {
      tokens.push({ type: 'break', key: `br-${lIdx}` });
    }
  });

  const step =
    runningTotal > 1
      ? Math.min(isLetter ? 0.024 : 0.04, Math.max(0.008, budget / (runningTotal - 1)))
      : 0;

  return (
    <Tag
      ref={containerRef}
      aria-label={cleanAriaLabel}
      style={style}
      className={`${noWrap ? 'whitespace-nowrap' : ''} [overflow-wrap:anywhere] ${className}`}
    >
      {tokens.map((tok, tIdx) => {
        if (tok.type === 'break') {
          return <br key={tok.key} className={lineBreakClassName} />;
        }

        return (
          <span
            key={`w-${tIdx}-${tok.word}`}
            className={`inline-block whitespace-nowrap ${
              tok.hasSpaceAfter ? 'mr-[0.26em]' : ''
            }`}
          >
            {tok.parts.map((part, pIdx) => {
              const globalIdx = tok.startIndex + pIdx;

              if (shouldReduce) {
                return (
                  <span
                    key={pIdx}
                    className={tok.isGrad ? reducedGradientClassName : undefined}
                  >
                    {part}
                  </span>
                );
              }

              return (
                <span
                  key={pIdx}
                  className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
                >
                  <motion.span
                    aria-hidden="true"
                    className={`inline-block ${tok.isGrad ? gradientClassName : ''}`}
                    initial={{ y: '110%', opacity: 0 }}
                    animate={active ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                    transition={{
                      duration: itemDur,
                      delay: delay + globalIdx * step,
                      ease: EASE,
                    }}
                  >
                    {part}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
};

/**
 * Simple block fade-up for readable body paragraphs (no letter/word gymnastics).
 */
export const FadeParagraph = ({
  as: Tag = 'p',
  children,
  className = '',
  delay = 0,
  inView = true,
  animateNow = true,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <Tag className={className}>{children}</Tag>;
  }

  const active = inView ? isInView : animateNow;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      <Tag className={className}>{children}</Tag>
    </motion.div>
  );
};

/**
 * Masked word-by-word heading reveal observing an outer non-translated container
 * so children starting at y: 100% inside overflow-hidden always trigger reliably.
 */
export const WordReveal = ({
  text = '',
  className = '',
  delay = 0,
  stagger = 0.055,
  inView = true,
  animateNow = true,
}) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  const shouldReduce = useReducedMotion();
  const words = text.split(' ');

  if (shouldReduce) {
    return <span className={className}>{text}</span>;
  }

  const active = inView ? isInView : animateNow;

  return (
    <span ref={containerRef} className={`inline ${className}`} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] mr-[0.26em] last:mr-0"
        >
          <motion.span
            aria-hidden="true"
            className="inline-block"
            initial={{ y: '108%', opacity: 0 }}
            animate={active ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
            transition={{
              duration: 0.65,
              delay: delay + idx * stagger,
              ease: EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

/**
 * Masked line reveal observing the outer mask container cleanly.
 */
export const LineReveal = ({ children, className = '', delay = 0 }) => {
  const maskRef = useRef(null);
  const isInView = useInView(maskRef, { once: true, amount: 0.1 });
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={maskRef} className={`overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={isInView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 0.7, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Desktop magnetic button/link pull (disabled automatically on touch devices & reduced motion).
 */
export const Magnetic = ({ children, className = '', strength = 0.25 }) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isTouch = useIsTouch();
  const shouldReduce = useReducedMotion();

  if (isTouch || shouldReduce) {
    return <div className={`inline-flex ${className}`}>{children}</div>;
  }

  const onMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * strength,
      y: (e.clientY - (rect.top + rect.height / 2)) * strength,
    });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 18, mass: 0.4 }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Card wrapper with staggered entry + desktop 3D tilt & teal spotlight.
 * Automatically disables tilt and spotlight on touch devices.
 */
export const TiltSpotlightCard = ({ children, delay = 0, className = '' }) => {
  const cardRef = useRef(null);
  const isTouch = useIsTouch();
  const shouldReduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 0, sy: 0, active: false });

  const onMove = (e) => {
    if (isTouch || shouldReduce || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    setTilt({
      rx: -((y / r.height) - 0.5) * 8,
      ry: ((x / r.width) - 0.5) * 8,
      sx: x,
      sy: y,
      active: true,
    });
  };

  return (
    <motion.div
      initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      className={!isTouch && !shouldReduce ? '[perspective:900px] h-full' : 'h-full'}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt((p) => ({ ...p, rx: 0, ry: 0, active: false }))}
        animate={
          isTouch || shouldReduce
            ? undefined
            : { rotateX: tilt.rx, rotateY: tilt.ry }
        }
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className={`relative h-full overflow-hidden ${className}`}
      >
        {!isTouch && !shouldReduce && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(300px circle at ${tilt.sx}px ${tilt.sy}px, rgba(18, 165, 140, 0.2), transparent 62%)`,
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Infinite dual-track compositor marquee reacting to Lenis scroll speed
 * via Web Animations playbackRate (zero extra RAF loops).
 */
export const VelocityMarquee = ({
  items = [],
  direction = 'left',
  durationSec = 24,
  renderItem,
  className = '',
}) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const hoveredRef = useRef(false);
  const isTouch = useIsTouch();
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    const el = trackRef.current;
    const wrap = containerRef.current;
    if (!el || !wrap || shouldReduce) return undefined;

    const keyframes =
      direction === 'left'
        ? [{ transform: 'translate3d(0%, 0, 0)' }, { transform: 'translate3d(-50%, 0, 0)' }]
        : [{ transform: 'translate3d(-50%, 0, 0)' }, { transform: 'translate3d(0%, 0, 0)' }];

    const anim = el.animate(keyframes, {
      duration: (isTouch ? durationSec * 1.25 : durationSec) * 1000,
      iterations: Infinity,
      easing: 'linear',
    });
    animRef.current = anim;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!animRef.current) return;
        if (entry.isIntersecting) {
          animRef.current.play();
        } else {
          animRef.current.pause();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    return () => {
      io.disconnect();
      anim.cancel();
      animRef.current = null;
    };
  }, [direction, durationSec, isTouch, shouldReduce]);

  useLenis(
    (lenis) => {
      const anim = animRef.current;
      if (!anim || hoveredRef.current || shouldReduce) return;
      const boost = Math.min(3.0, Math.abs(lenis.velocity || 0) * 0.25);
      anim.playbackRate = 1 + boost;
    },
    [shouldReduce]
  );

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        if (!isTouch && animRef.current) {
          hoveredRef.current = true;
          animRef.current.playbackRate = 0.05;
        }
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        if (animRef.current) animRef.current.playbackRate = 1;
      }}
      className={`overflow-hidden w-full select-none ${className}`}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center gap-3 pr-3"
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

import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '../constants/motion';

/**
 * Magnetic interactive wrapper for primary buttons & CTAs.
 * Automatically disables magnetic offset on touch devices or reduced-motion preference.
 */
export const MagneticWrapper = ({ children, className = "", strength = 0.28 }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const shouldReduce = useReducedMotion();

  const handleMouseMove = (e) => {
    if (shouldReduce || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setPos({ x, y });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.4 }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Character-by-character editorial reveal.
 * Renders accessible aria-label on container and staggered spans visually.
 */
export const CharacterReveal = ({
  text,
  className = "",
  delay = 0,
  stagger = 0.028,
}) => {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(' ');
  const wordOffsets = words.reduce((acc, word, idx) => {
    const prev = idx === 0 ? 0 : acc[idx - 1] + words[idx - 1].length;
    acc.push(prev);
    return acc;
  }, []);

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
          {word.split('').map((char, cIdx) => {
            const currentDelay = delay + (wordOffsets[wIdx] + cIdx) * stagger;
            return (
              <span key={`${char}-${cIdx}`} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  aria-hidden="true"
                  className="inline-block"
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: currentDelay,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
};

/**
 * Section header with consistent badge, display title, and reveal rhythm.
 */
export const SectionHeader = ({
  badge,
  title,
  highlight,
  subtitle,
  align = "left",
}) => {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
      className={`mb-14 md:mb-18 ${isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA] mb-5 ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF2E] shadow-[0_0_8px_#C8FF2E]" />
        <span>{badge}</span>
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.12]">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-[#C8FF2E] via-[#D9FF70] to-[#8B5CF6] bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-[#A1A1AA] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

/**
 * Mouse-tracking subtle radial spotlight card surface.
 */
export const SpotlightCard = ({
  children,
  className = "",
  accent = "lime",
  ...props
}) => {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const glowColor =
    accent === "violet"
      ? "rgba(139, 92, 246, 0.14)"
      : "rgba(200, 255, 46, 0.11)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden rounded-2xl bg-[#171A20]/90 border border-white/[0.08] transition-colors duration-300 ${className}`}
      {...props}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-500"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 60%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

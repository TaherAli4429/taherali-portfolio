import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Original angled/wave scroll-responsive divider (replaces static torn paper).
 */
const AnimatedDivider = ({
  fillColor = '#06080D',
  position = 'bottom', // 'top' | 'bottom'
  variant = 'wave', // 'wave' | 'angle'
}) => {
  const pathRef = useRef(null);

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { xPercent: -4 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, pathRef);

    return () => ctx.revert();
  }, []);

  const isTop = position === 'top';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 w-[108%] -ml-[4%] z-20 overflow-hidden ${
        isTop ? 'top-0 -translate-y-[1px] rotate-180' : 'bottom-0 translate-y-[1px]'
      }`}
    >
      {variant === 'angle' ? (
        <svg viewBox="0 0 1200 90" preserveAspectRatio="none" className="w-full h-12 md:h-20">
          <polygon ref={pathRef} fill={fillColor} points="0,90 1200,14 1200,90" />
        </svg>
      ) : (
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="w-full h-12 md:h-20">
          <path
            ref={pathRef}
            fill={fillColor}
            d="M0,55 C240,105 460,5 720,48 C940,85 1090,32 1200,45 L1200,100 L0,100 Z"
          />
        </svg>
      )}
    </div>
  );
};

export default AnimatedDivider;


import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DURATION } from '../constants/motion';

gsap.registerPlugin(ScrollTrigger);

const Reveal = ({
  children,
  variant = 'fade-up', // fade-up | slide-left | slide-right | clip-image
  delay = 0,
  duration = DURATION.base,
  className = '',
  style,
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, x: 0, y: 0, clipPath: 'none' });
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const fromVars =
        variant === 'slide-left'
          ? { opacity: 0, x: -42 }
          : variant === 'slide-right'
          ? { opacity: 0, x: 42 }
          : variant === 'clip-image'
          ? { opacity: 0.2, clipPath: 'inset(18% 0% 0% 0%)' }
          : { opacity: 0, y: 28 };

      const toVars =
        variant === 'clip-image'
          ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
          : { opacity: 1, x: 0, y: 0 };

      gsap.fromTo(el, fromVars, {
        ...toVars,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    mm.add('(max-width: 767px)', () => {
      // Compact vertical slide on narrow mobile screens (never risks horizontal clip jump)
      const fromVars =
        variant === 'clip-image'
          ? { opacity: 0.25, clipPath: 'inset(12% 0% 0% 0%)' }
          : { opacity: 0, y: 18 };

      const toVars =
        variant === 'clip-image'
          ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
          : { opacity: 1, y: 0 };

      gsap.fromTo(el, fromVars, {
        ...toVars,
        duration: Math.min(duration, DURATION.base),
        delay: Math.min(delay, 0.12),
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, [variant, delay, duration]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};

export default Reveal;

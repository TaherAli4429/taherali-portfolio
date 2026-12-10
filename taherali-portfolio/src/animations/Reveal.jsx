import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger reveal wrapper.
 * Supports variant="fade-up" | "slide-left" | "slide-right" | "clip-image".
 */
const Reveal = ({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.8,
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

    const fromVars =
      variant === 'slide-left'
        ? { opacity: 0, x: -42 }
        : variant === 'slide-right'
        ? { opacity: 0, x: 42 }
        : variant === 'clip-image'
        ? { opacity: 0.25, clipPath: 'inset(18% 0% 0% 0%)' }
        : { opacity: 0, y: 28 };

    const toVars =
      variant === 'clip-image'
        ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
        : { opacity: 1, x: 0, y: 0 };

    const ctx = gsap.context(() => {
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
    }, ref);

    return () => ctx.revert();
  }, [variant, delay, duration]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};

export default Reveal;

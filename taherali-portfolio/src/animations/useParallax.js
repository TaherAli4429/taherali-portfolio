import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies scroll-driven Y parallax using GSAP ScrollTrigger.
 */
export const useParallax = (ref, triggerRef, yPercent = 16, extraProps = {}) => {
  useEffect(() => {
    const el = ref.current;
    const trigger = triggerRef?.current || el;
    if (!el || !trigger) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent,
        ...extraProps,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, [ref, triggerRef, yPercent, extraProps]);
};

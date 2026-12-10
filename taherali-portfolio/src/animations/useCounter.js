import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates a numeric value inside ref when element enters the viewport.
 */
export const useCounter = (ref, target, { decimals = 0, suffix = '', prefix = '', duration = 1.2 } = {}) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const format = (val) => `${prefix}${val.toFixed(decimals)}${suffix}`;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.textContent = format(target);
      return undefined;
    }

    const obj = { value: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        value: target,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = format(obj.value);
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [ref, target, decimals, suffix, prefix, duration]);
};

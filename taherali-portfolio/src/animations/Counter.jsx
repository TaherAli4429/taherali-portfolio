import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Counter = ({
  target,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 1.25,
  className = '',
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const fmt = (val) => `${prefix}${val.toFixed(decimals)}${suffix}`;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.textContent = fmt(target);
      return undefined;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: target,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = fmt(obj.val);
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [target, decimals, suffix, prefix, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {target.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export default Counter;


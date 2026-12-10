import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger parallax wrapper.
 */
const Parallax = ({
  children,
  yPercent = 14,
  scale,
  opacity,
  start = 'top bottom',
  end = 'bottom top',
  className = '',
  style,
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const toProps = {
      yPercent,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start,
        end,
        scrub: true,
      },
    };

    if (scale !== undefined) toProps.scale = scale;
    if (opacity !== undefined) toProps.opacity = opacity;

    const ctx = gsap.context(() => {
      gsap.to(el, toProps);
    }, ref);

    return () => ctx.revert();
  }, [yPercent, scale, opacity, start, end]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};

export default Parallax;


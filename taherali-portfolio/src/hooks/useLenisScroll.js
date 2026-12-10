import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Disabled when prefers-reduced-motion: reduce is active.
 */
export const useLenisScroll = () => {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
};

export const scrollToSection = (href) => {
  if (!href || !href.startsWith('#')) return;
  const target = document.querySelector(href);
  if (!target) return;

  if (window.__lenis) {
    window.__lenis.scrollTo(target, { offset: 0 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
};

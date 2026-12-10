import { useCallback, useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LenisContext } from './lenisContext';

gsap.registerPlugin(ScrollTrigger);

/**
 * SmoothScroll provider:
 * - Lenis lerp 0.08, smoothWheel on, syncTouch off
 * - Synced to GSAP ScrollTrigger via gsap.ticker & ScrollTrigger.update
 * - Refreshes on fonts ready, image load, and orientationchange
 * - Reference-counted scroll locks (also locks native overflow for touch drawers/modals)
 */
const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null);
  const locksRef = useRef(new Set());
  const velocityRef = useRef(0);
  const progressRef = useRef(0);
  const listenersRef = useRef(new Set());

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const refresh = () => {
      ScrollTrigger.refresh();
    };

    const onOrientationChange = () => {
      setTimeout(refresh, 160);
    };

    window.addEventListener('orientationchange', onOrientationChange);
    window.addEventListener('load', refresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh);
    }

    if (prefersReduced) {
      ScrollTrigger.refresh();
      return () => {
        window.removeEventListener('orientationchange', onOrientationChange);
        window.removeEventListener('load', refresh);
      };
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    if (locksRef.current.size > 0) {
      lenis.stop();
      document.body.style.overflow = 'hidden';
    }

    const onScroll = ({ velocity, progress, scroll }) => {
      velocityRef.current = velocity || 0;
      progressRef.current = progress || 0;
      ScrollTrigger.update();
      listenersRef.current.forEach((cb) =>
        cb({ velocity: velocity || 0, progress: progress || 0, scroll: scroll || 0 })
      );
    };

    lenis.on('scroll', onScroll);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('orientationchange', onOrientationChange);
      window.removeEventListener('load', refresh);
      document.body.style.overflow = '';
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target, options = {}) => {
    const {
      offset = 0,
      duration = 1.4,
      easing = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    } = options;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration, easing });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const stop = useCallback((lockKey = 'default') => {
    locksRef.current.add(lockKey);
    lenisRef.current?.stop();
    document.body.style.overflow = 'hidden';
  }, []);

  const start = useCallback((lockKey = 'default') => {
    locksRef.current.delete(lockKey);
    if (locksRef.current.size === 0) {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
  }, []);

  const subscribe = useCallback((cb) => {
    listenersRef.current.add(cb);
    return () => listenersRef.current.delete(cb);
  }, []);

  const value = useMemo(
    () => ({
      scrollTo,
      stop,
      start,
      getVelocity: () => velocityRef.current,
      getProgress: () => progressRef.current,
      subscribe,
    }),
    [scrollTo, stop, start, subscribe]
  );

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
};

export default SmoothScroll;

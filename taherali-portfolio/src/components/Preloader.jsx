import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { preloaderData } from '../data/portfolioData';
import { useScrollLock } from '../context/scrollLock';

const Preloader = ({ onComplete }) => {
  const shouldReduce = useReducedMotion();
  const { lock, unlock } = useScrollLock();
  const [count, setCount] = useState(0);
  const [nameVisible, setNameVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(!shouldReduce);

  useEffect(() => {
    if (shouldReduce) {
      unlock('preloader');
      onComplete?.();
      return undefined;
    }

    lock('preloader');

    const startTime = performance.now();
    const countDuration = 1550;
    let rafId = null;

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / countDuration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const nameTimer = setTimeout(() => setNameVisible(true), 750);
    const dismissTimer = setTimeout(() => {
      setIsLoading(false);
      unlock('preloader');
      onComplete?.();
    }, 2100);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(nameTimer);
      clearTimeout(dismissTimer);
      unlock('preloader');
    };
  }, [shouldReduce, lock, unlock, onComplete]);

  const handleSkip = () => {
    setIsLoading(false);
    unlock('preloader');
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 w-full h-[100svh] z-[1000] flex flex-col justify-between overflow-hidden p-6 sm:p-10"
          style={{
            background: 'linear-gradient(160deg, #16bfa2 0%, #12A58C 52%, #0B6B5C 100%)',
          }}
        >
          {/* Top Skip Control (>= 44px touch target) */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink">
              {preloaderData.locationTag}
            </span>
            <button
              type="button"
              onClick={handleSkip}
              className="min-w-[44px] min-h-[44px] px-4 rounded-full bg-ink text-white font-mono text-xs font-bold tracking-wider hover:bg-white hover:text-ink transition-colors cursor-pointer"
            >
              {preloaderData.skipLabel} →
            </button>
          </div>

          {/* Center Welcome + Clip-Path Reveal */}
          <div className="flex flex-col items-center justify-center gap-4 text-center my-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-4"
            >
              <div className="h-px w-10 bg-ink/40" />
              <span className="text-ink text-xs font-bold tracking-[0.35em] uppercase">
                {preloaderData.eyebrow}
              </span>
              <div className="h-px w-10 bg-ink/40" />
            </motion.div>

            <div className="relative">
              <div className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-ink/20 select-none leading-tight">
                {preloaderData.headline}
              </div>
              <motion.div
                className="absolute top-0 left-0 w-full text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight overflow-hidden"
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{ duration: 1.0, ease: 'easeInOut', delay: 0.15 }}
              >
                {preloaderData.headline}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={nameVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="mt-6"
            >
              <h2 className="text-base sm:text-xl md:text-2xl font-black tracking-[0.36em] text-ink uppercase">
                {preloaderData.displayName}
              </h2>
            </motion.div>
          </div>

          {/* Bottom Progress Bar & Counter (000–100%) */}
          <div className="max-w-md w-full mx-auto">
            <div className="flex items-end justify-between mb-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
                Loading
              </span>
              <span className="font-mono text-2xl sm:text-3xl font-black tabular-nums text-ink">
                {String(count).padStart(3, '0')}%
              </span>
            </div>
            <div className="h-1 w-full bg-ink/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-ink transition-[width] duration-75"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;

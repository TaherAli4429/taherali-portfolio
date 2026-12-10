import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

const Preloader = ({ onComplete }) => {
  const shouldReduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (shouldReduce) {
      onComplete?.();
      return undefined;
    }

    const start = performance.now();
    const countDuration = 1400;
    let rafId = null;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / countDuration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const exitTimer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1700);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
    };
  }, [shouldReduce, onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete?.();
  };

  const showCuratin = visible && !shouldReduce;

  return (
    <AnimatePresence>
      {showCuratin && (
        <motion.div
          key="editorial-preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[1000] bg-[#0E0E0C] text-[#F4F1EA] flex flex-col justify-between p-6 md:p-12 overflow-hidden"
          aria-label="Loading portfolio"
        >
          {/* Top Metadata */}
          <div className="flex items-center justify-between border-b border-[#F4F1EA]/15 pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#A6A298]">
              {personalInfo.initials} — Portfolio
            </span>
            <button
              type="button"
              onClick={handleSkip}
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#A6A298] hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              Skip →
            </button>
          </div>

          {/* Center Name Reveal */}
          <div className="my-auto flex flex-col items-start md:items-center md:text-center">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs uppercase tracking-[0.22em] text-[#5B80FF] mb-3"
              >
                {personalInfo.location}
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl sm:text-7xl md:text-8xl tracking-[-0.03em] leading-none"
              >
                {personalInfo.name}
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-4 font-mono text-xs sm:text-sm text-[#A6A298]"
            >
              Flutter Developer · Software Engineer
            </motion.p>
          </div>

          {/* Bottom Counter & Hairline Progress */}
          <div className="w-full">
            <div className="flex items-baseline justify-between mb-3">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A6A298]">
                Loading Experience
              </span>
              <span className="font-mono text-4xl sm:text-5xl font-medium tabular-nums tracking-tight">
                {String(count).padStart(3, '0')}
                <span className="text-[#5B80FF]">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full bg-[#F4F1EA]/15 overflow-hidden">
              <div
                className="h-full bg-[#2F5BFF] transition-[width] duration-75"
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

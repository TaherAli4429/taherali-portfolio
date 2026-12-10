import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

const Preloader = ({ onComplete }) => {
  const shouldReduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (shouldReduce) {
      onComplete?.();
      return undefined;
    }

    const start = performance.now();
    const duration = 1550;
    let rafId = null;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const timer = setTimeout(() => {
      setOpen(false);
      onComplete?.();
    }, 1900);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
  }, [shouldReduce, onComplete]);

  const letters = personalInfo.name.toUpperCase().split('');
  const isVisible = open && !shouldReduce;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="split-preloader"
          className="fixed inset-0 z-[1000] pointer-events-auto flex flex-col overflow-hidden"
          aria-label="Loading portfolio"
        >
          {/* Top Split Curtain */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="flex-1 bg-[#0A0A0A] border-b border-white/10 flex flex-col justify-between p-6 md:p-12"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.25em] uppercase text-white/60">
                {personalInfo.brandName}.
              </span>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onComplete?.();
                }}
                className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                Skip
              </button>
            </div>

            <div className="my-auto text-center">
              <div className="flex flex-wrap justify-center overflow-hidden px-2">
                {letters.map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.08 + i * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white inline-block"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Bottom Split Curtain */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="flex-1 bg-[#8E6FCE] flex flex-col justify-end p-6 md:p-12"
          >
            <div className="max-w-xl w-full mx-auto">
              <div className="flex items-end justify-between mb-3 text-black">
                <span className="font-mono text-xs uppercase tracking-[0.22em] font-semibold">
                  {personalInfo.location}
                </span>
                <span className="font-mono text-4xl sm:text-5xl font-bold tabular-nums">
                  {String(count).padStart(3, '0')}
                </span>
              </div>
              <div className="h-[2px] w-full bg-black/20 overflow-hidden rounded-full">
                <div
                  className="h-full bg-black transition-[width] duration-75"
                  style={{ width: `${count}%` }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;

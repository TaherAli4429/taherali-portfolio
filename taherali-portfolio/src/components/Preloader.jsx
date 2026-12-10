import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { useLenis } from '../animations/useLenis';

const Preloader = ({ onComplete }) => {
  const shouldReduce = useReducedMotion();
  const { stop, start } = useLenis();
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (shouldReduce) {
      start('preloader');
      onComplete?.();
      return undefined;
    }

    stop('preloader');

    const startTime = performance.now();
    const duration = 1650;
    let rafId = null;

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const timer = setTimeout(() => {
      setOpen(false);
      start('preloader');
      onComplete?.();
    }, 2050);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(timer);
      start('preloader');
    };
  }, [shouldReduce, stop, start, onComplete]);

  const handleSkip = () => {
    setOpen(false);
    start('preloader');
    onComplete?.();
  };

  const letters = personalInfo.name.toUpperCase().split('');
  const visible = open && !shouldReduce;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cobalt-preloader"
          className="fixed inset-0 z-[1000] flex flex-col overflow-hidden"
          aria-label="Loading portfolio"
        >
          {/* Top Half Curtain */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="flex-1 bg-[#06080D] border-b border-white/10 flex flex-col justify-between p-6 md:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                {personalInfo.brandName}
                <span className="text-[#22D3EE]">.</span>
              </span>
              <button
                type="button"
                onClick={handleSkip}
                className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 hover:text-[#22D3EE] transition-colors cursor-pointer"
              >
                Skip →
              </button>
            </div>

            <div className="my-auto flex flex-col items-center text-center gap-3">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3"
              >
                <span className="h-px w-8 bg-white/30" />
                <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#22D3EE]">
                  Welcome To
                </span>
                <span className="h-px w-8 bg-white/30" />
              </motion.div>

              {/* Reference Clip-Path Text Fill Reveal */}
              <div className="relative select-none">
                <div className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white/10 leading-none">
                  My Portfolio
                </div>
                <motion.div
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  transition={{ duration: 1.1, delay: 0.2, ease: 'easeInOut' }}
                  className="absolute inset-0 font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-none overflow-hidden"
                >
                  My Portfolio
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Half Curtain */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="flex-1 bg-[#1F5BFF] flex flex-col justify-between p-6 md:p-10 text-white"
          >
            {/* Staggered Name Reveal */}
            <div className="my-auto flex flex-wrap justify-center overflow-hidden px-2">
              {letters.map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.5 + i * 0.024,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-mono text-sm sm:text-lg md:text-xl font-bold tracking-[0.26em] inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>

            {/* Bottom Counter 000–100 */}
            <div className="max-w-xl w-full mx-auto">
              <div className="flex items-end justify-between mb-2">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/80">
                  {personalInfo.location}
                </span>
                <span className="font-mono text-3xl sm:text-4xl font-bold tabular-nums">
                  {String(count).padStart(3, '0')}
                  <span className="text-[#22D3EE]">%</span>
                </span>
              </div>
              <div className="h-[2px] w-full bg-white/25 overflow-hidden rounded-full">
                <div
                  className="h-full bg-[#22D3EE] transition-[width] duration-75"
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

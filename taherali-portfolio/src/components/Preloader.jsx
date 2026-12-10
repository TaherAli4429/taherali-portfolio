import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BrandMonogram } from './Icons';

const Preloader = ({ onComplete }) => {
  const shouldReduce = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (shouldReduce) {
      onComplete?.();
      return undefined;
    }

    const start = performance.now();
    const duration = 1550;
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const exitTimer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1850);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
    };
  }, [shouldReduce, onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete?.();
  };

  const isShown = visible && !shouldReduce;

  return (
    <AnimatePresence>
      {isShown && (
        <motion.div
          key="portfolio-preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] bg-[#08090B] flex flex-col justify-between p-6 md:p-12 overflow-hidden"
          aria-label="Loading portfolio"
        >
          {/* Ambient radial gradient glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 50% at 50% 45%, rgba(139, 92, 246, 0.14) 0%, rgba(200, 255, 46, 0.05) 45%, transparent 75%)',
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BrandMonogram className="w-9 h-9" />
              <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#A1A1AA]">
                Portfolio 2.0
              </span>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="px-3.5 py-1.5 rounded-full border border-white/15 text-xs font-mono uppercase tracking-widest text-[#A1A1AA] hover:text-white hover:border-[#C8FF2E]/50 transition-colors cursor-pointer"
            >
              Skip
            </button>
          </div>

          {/* Center Reveal */}
          <div className="relative z-10 flex flex-col items-center text-center my-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-[#111318] text-[11px] font-mono uppercase tracking-[0.28em] text-[#C8FF2E]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF2E] animate-pulse" />
                Initializing Experience
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white"
              >
                TAHERALI{' '}
                <span className="bg-gradient-to-r from-[#C8FF2E] to-[#8B5CF6] bg-clip-text text-transparent">
                  THARADARA
                </span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-3 text-xs sm:text-sm font-mono tracking-[0.22em] uppercase text-[#A1A1AA]"
            >
              Software Engineer · Flutter · Java · Backend
            </motion.p>
          </div>

          {/* Bottom Progress Bar & Counter */}
          <div className="relative z-10 max-w-xl w-full mx-auto">
            <div className="flex items-end justify-between mb-2.5">
              <span className="text-xs font-mono uppercase tracking-widest text-[#A1A1AA]">
                Bengaluru, India
              </span>
              <span className="text-2xl sm:text-3xl font-mono font-bold text-white tabular-nums">
                {String(progress).padStart(2, '0')}
                <span className="text-[#C8FF2E]">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#C8FF2E] via-[#A3E635] to-[#8B5CF6]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;

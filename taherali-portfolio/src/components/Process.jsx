import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { processContent } from '../data/portfolioData';
import SplitReveal from '../animations/SplitReveal';
import AnimatedDivider from './AnimatedDivider';

gsap.registerPlugin(ScrollTrigger);

// Waypoints in the 1000x1560 SVG space aligned pixel-for-pixel to each badge's top cord knot
const SVG_PATH_D =
  'M 760,26 C 760,180 240,175 240,342 C 240,515 760,485 760,652 C 760,820 260,795 260,962 C 260,1135 680,1105 680,1262 L 680,1510';

const STEP_WAYPOINTS = [
  [760, 26],
  [240, 342],
  [760, 652],
  [260, 962],
  [680, 1262],
];

const TagBadgeCard = ({ step, unlocked, isCurrent, className, onMobileEnter }) => {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0.28, scale: 0.9, y: 24 }}
      animate={
        shouldReduce
          ? { opacity: 1, scale: 1, y: 0 }
          : unlocked
          ? {
              opacity: 1,
              scale: 1,
              y: 0,
              rotate: isCurrent ? [0, -2.4, 1.6, -0.7, 0] : [0, -1.4, 0.8, 0],
            }
          : { opacity: 0.28, scale: 0.9, y: 24, rotate: 0 }
      }
      onViewportEnter={onMobileEnter}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={
        shouldReduce || !unlocked
          ? undefined
          : { y: -6, rotate: 1.2, transition: { type: 'spring', stiffness: 260, damping: 18 } }
      }
      transition={{
        opacity: { duration: 0.35, ease: 'easeOut' },
        scale: { type: 'spring', stiffness: 320, damping: 20, mass: 0.85 },
        y: { type: 'spring', stiffness: 300, damping: 22 },
        rotate: { duration: 0.85, ease: 'easeOut' },
      }}
      style={{ transformOrigin: '50% -18px' }}
      className={`w-full max-w-[315px] rounded-[24px] p-2.5 pt-9 relative border transition-colors duration-300 ${className} ${
        !unlocked
          ? 'bg-white/55 border-dashed border-black/20 text-[#06080D]/55 shadow-none'
          : isCurrent
          ? 'bg-[#1F5BFF] border-[#22D3EE] text-white shadow-[0_26px_60px_rgba(31,91,255,0.28)]'
          : 'bg-white border-black/15 text-[#06080D] shadow-[0_16px_40px_rgba(6,8,13,0.08)]'
      }`}
    >
      {/* Hanging Cord + Clasp + Hole Punch Detail */}
      <div
        aria-hidden="true"
        className={`absolute -top-7 left-1/2 -translate-x-1/2 w-[2px] h-8 transition-colors duration-300 ${
          unlocked ? 'bg-[#1F5BFF]' : 'bg-black/20'
        }`}
      />
      <div
        aria-hidden="true"
        className={`w-3.5 h-2 rounded-sm absolute -top-1 left-1/2 -translate-x-1/2 transition-colors duration-300 ${
          isCurrent ? 'bg-[#22D3EE]' : unlocked ? 'bg-[#06080D]' : 'bg-black/30'
        }`}
      />
      <div
        aria-hidden="true"
        className="w-5 h-5 rounded-full bg-[#F4F1EA] border border-black/15 shadow-inner absolute top-3.5 left-1/2 -translate-x-1/2 flex items-center justify-center"
      >
        <span
          className={`w-2 h-2 rounded-full transition-colors duration-300 ${
            isCurrent ? 'bg-[#22D3EE]' : unlocked ? 'bg-[#1F5BFF]' : 'bg-black/25'
          }`}
        />
      </div>

      <div
        className={`rounded-[16px] p-6 text-left transition-colors duration-300 ${
          !unlocked ? 'bg-[#F4F1EA]/70' : isCurrent ? 'bg-[#06080D]/22' : 'bg-[#F4F1EA]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`font-mono text-xs font-bold tracking-widest ${
              !unlocked ? 'text-black/40' : isCurrent ? 'text-[#22D3EE]' : 'text-[#1F5BFF]'
            }`}
          >
            STEP {step.number}
          </span>

          {step.tag && (
            <span
              className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold border transition-colors ${
                isCurrent
                  ? 'bg-[#06080D]/35 border-[#22D3EE]/50 text-white'
                  : unlocked
                  ? 'bg-white border-black/10 text-[#06080D]/75'
                  : 'bg-transparent border-black/10 text-black/40'
              }`}
            >
              {step.tag}
            </span>
          )}
        </div>

        <h3 className="font-display text-xl font-extrabold mb-2 tracking-tight flex items-center justify-between gap-2">
          <span>{step.title}</span>
          {unlocked && !isCurrent && (
            <span
              aria-hidden="true"
              className="w-5 h-5 rounded-full bg-[#1F5BFF]/12 text-[#1F5BFF] inline-flex items-center justify-center shrink-0"
            >
              <Check className="w-3 h-3" />
            </span>
          )}
        </h3>

        <p
          className={`text-sm leading-relaxed ${
            !unlocked ? 'text-black/50' : isCurrent ? 'text-white/90' : 'text-black/72'
          }`}
        >
          {step.description}
        </p>
      </div>
    </motion.div>
  );
};

const Process = () => {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const tipRef = useRef(null);
  const shouldReduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const [unlockedCount, setUnlockedCount] = useState(0);
  const [mobileUnlocked, setMobileUnlocked] = useState(() =>
    processContent.steps.map(() => false)
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    const section = sectionRef.current;
    const tip = tipRef.current;
    if (!path || !section) return undefined;

    if (shouldReduce) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const totalLen = path.getTotalLength();
      if (!totalLen) return undefined;

      // Compute exact normalized progress thresholds where the SVG curve meets each card anchor
      const sampleCount = 160;
      const samples = Array.from({ length: sampleCount + 1 }, (_, i) => {
        const len = (i / sampleCount) * totalLen;
        return { p: i / sampleCount, pt: path.getPointAtLength(len) };
      });

      const anchorThresholds = STEP_WAYPOINTS.map(([ax, ay], idx) => {
        if (idx === 0) return 0.015;
        let bestP = (idx + 1) / STEP_WAYPOINTS.length;
        let minDist = Infinity;
        for (const s of samples) {
          const dx = s.pt.x - ax;
          const dy = s.pt.y - ay;
          const dist = dx * dx + dy * dy;
          if (dist < minDist) {
            minDist = dist;
            bestP = s.p;
          }
        }
        return Math.max(0.02, bestP - 0.02);
      });

      gsap.set(path, { strokeDasharray: totalLen, strokeDashoffset: totalLen });

      const startPt = path.getPointAtLength(0);
      if (tip) {
        tip.setAttribute('transform', `translate(${startPt.x}, ${startPt.y})`);
      }

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 58%',
          end: 'bottom 76%',
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (tip) {
              const currentPt = path.getPointAtLength(Math.min(totalLen, Math.max(0, p * totalLen)));
              tip.setAttribute('transform', `translate(${currentPt.x}, ${currentPt.y})`);
            }

            let count = 0;
            for (const threshold of anchorThresholds) {
              if (p >= threshold) count += 1;
            }
            setUnlockedCount(count);
          },
        },
      });
    });

    return () => mm.revert();
  }, [shouldReduce]);

  const handleMobileReveal = (idx) => {
    setMobileUnlocked((prev) => {
      if (prev[idx]) return prev;
      const next = [...prev];
      next[idx] = true;
      return next;
    });
  };

  const desktopPos = [
    'lg:absolute lg:top-[52px] lg:left-[76%] lg:-translate-x-1/2',
    'lg:absolute lg:top-[368px] lg:left-[24%] lg:-translate-x-1/2',
    'lg:absolute lg:top-[678px] lg:left-[76%] lg:-translate-x-1/2',
    'lg:absolute lg:top-[988px] lg:left-[26%] lg:-translate-x-1/2',
    'lg:absolute lg:top-[1288px] lg:left-[68%] lg:-translate-x-1/2',
  ];

  const effectiveCount = shouldReduce ? processContent.steps.length : unlockedCount;
  const activeStepTitle =
    effectiveCount > 0
      ? processContent.steps[Math.min(effectiveCount - 1, processContent.steps.length - 1)].title
      : 'Awaiting Scroll';

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-[#F4F1EA] text-[#06080D] pt-28 pb-36 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle Blueprint Grid on Warm Cream Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(6,8,13,0.038) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,8,13,0.038) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <AnimatedDivider fillColor="#06080D" position="top" variant="angle" />

      <div className="max-w-6xl mx-auto relative z-10 lg:h-[1560px]">
        <div className="lg:max-w-md relative z-20 mb-14 lg:mb-0">
          <span className="inline-block px-4 py-1.5 rounded-full border border-black/15 bg-white font-mono text-xs font-bold uppercase tracking-wider text-[#1F5BFF] mb-5">
            {processContent.badge}
          </span>
          <h2 className="type-section text-[#06080D] mb-6">
            <SplitReveal text={processContent.heading} skewOnScroll />
          </h2>

          {/* Live Desktop Blueprint Counter */}
          <div className="hidden lg:inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-black/10 shadow-[0_8px_24px_rgba(6,8,13,0.06)]">
            <span className="w-2 h-2 rounded-full bg-[#1F5BFF]" />
            <span className="font-mono text-xs font-bold text-[#06080D]">
              0{effectiveCount} / 0{processContent.steps.length}
            </span>
            <span className="h-3 w-[1px] bg-black/15" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#1F5BFF]">
              {activeStepTitle}
            </span>
          </div>
        </div>

        {/* Scroll-Drawn SVG Dashed Path (Desktop) */}
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
          viewBox="0 0 1000 1560"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Guide Dashed Blueprint Track */}
          <path
            d={SVG_PATH_D}
            fill="none"
            stroke="rgba(6,8,13,0.16)"
            strokeWidth="2.5"
            strokeDasharray="8 10"
          />

          {/* Cobalt Scroll-Drawn Active Stroke */}
          <path
            ref={pathRef}
            d={SVG_PATH_D}
            fill="none"
            stroke="#1F5BFF"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Waypoint Pin Circles on SVG Path */}
          {STEP_WAYPOINTS.map(([cx, cy], idx) => {
            const reached = effectiveCount > idx;
            return (
              <g key={cx + '-' + cy} transform={`translate(${cx}, ${cy})`}>
                <circle
                  r={reached ? 13 : 8}
                  fill={reached ? 'rgba(34,211,238,0.22)' : 'rgba(6,8,13,0.06)'}
                />
                <circle
                  r={5.5}
                  fill={reached ? '#1F5BFF' : '#F4F1EA'}
                  stroke={reached ? '#22D3EE' : 'rgba(6,8,13,0.25)'}
                  strokeWidth="2"
                />
              </g>
            );
          })}

          {/* Moving Pen Tip Synced with SVG Path Progress */}
          {!shouldReduce && (
            <g ref={tipRef} transform="translate(760, 26)">
              <circle r="14" fill="rgba(31,91,255,0.18)" />
              <circle r="6" fill="#1F5BFF" stroke="#22D3EE" strokeWidth="2" />
            </g>
          )}
        </svg>

        {/* Mobile/Tablet Vertical Dotted Spine */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute left-1/2 -translate-x-1/2 top-44 bottom-12 w-[2px] border-l-2 border-dashed border-black/15 pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:block gap-10 justify-items-center">
          {processContent.steps.map((step, idx) => {
            const desktopReached = unlockedCount > idx;
            const mobileReached = mobileUnlocked[idx];
            const unlocked = shouldReduce ? true : isDesktop ? desktopReached : mobileReached;
            const isCurrent =
              !shouldReduce && (isDesktop ? unlockedCount - 1 === idx : mobileReached);

            return (
              <div key={step.number} className="lg:contents w-full flex justify-center">
                <TagBadgeCard
                  step={step}
                  unlocked={unlocked}
                  isCurrent={isCurrent}
                  className={desktopPos[idx]}
                  onMobileEnter={isDesktop ? undefined : () => handleMobileReveal(idx)}
                />
              </div>
            );
          })}
        </div>
      </div>

      <AnimatedDivider fillColor="#06080D" position="bottom" variant="wave" />
    </section>
  );
};

export default Process;

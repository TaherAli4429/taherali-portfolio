import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processContent } from '../data/portfolioData';
import SplitReveal from '../animations/SplitReveal';
import AnimatedDivider from './AnimatedDivider';

gsap.registerPlugin(ScrollTrigger);

const TagBadgeCard = ({ step, isActive, className }) => {
  return (
    <motion.div
      animate={isActive ? { rotate: [0, -1.5, 1.2, 0] } : { rotate: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      className={`w-full max-w-[305px] rounded-[24px] p-2.5 pt-8 relative border transition-all duration-500 ${className} ${
        isActive
          ? 'bg-[#1F5BFF] border-[#22D3EE] text-white shadow-[0_24px_55px_rgba(31,91,255,0.28)]'
          : 'bg-white border-black/10 text-[#06080D] shadow-[0_14px_35px_rgba(6,8,13,0.06)]'
      }`}
    >
      {/* Hanging String + Hole Punch Detail */}
      <div
        aria-hidden="true"
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-[2px] h-7 bg-black/25"
      />
      <div
        aria-hidden="true"
        className="w-5 h-5 rounded-full bg-[#F3F5F8] border border-black/15 shadow-inner absolute top-3 left-1/2 -translate-x-1/2 flex items-center justify-center"
      >
        <span className="w-2 h-2 rounded-full bg-black/25" />
      </div>

      <div
        className={`rounded-[16px] p-6 text-center transition-colors duration-500 ${
          isActive ? 'bg-[#06080D]/20' : 'bg-[#F3F5F8]'
        }`}
      >
        <span
          className={`font-mono text-sm font-bold block mb-2 ${
            isActive ? 'text-[#22D3EE]' : 'text-[#1F5BFF]'
          }`}
        >
          {step.number}
        </span>
        <h3 className="font-display text-xl font-extrabold mb-2 tracking-tight">
          {step.title}
        </h3>
        <p
          className={`text-sm leading-relaxed ${
            isActive ? 'text-white/85' : 'text-black/70'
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
  const shouldReduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const path = pathRef.current;
    const section = sectionRef.current;
    if (!path || !section) return undefined;

    if (shouldReduce) {
      return undefined;
    }

    const totalLen = path.getTotalLength();
    gsap.set(path, { strokeDasharray: totalLen, strokeDashoffset: totalLen });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top center',
          end: 'bottom 68%',
          scrub: 0.65,
          onUpdate: (self) => {
            const threshold = Math.floor(self.progress * processContent.steps.length);
            setActiveIndex(threshold);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduce]);

  const desktopPos = [
    'lg:absolute lg:top-[20px] lg:right-[7%]',
    'lg:absolute lg:top-[320px] lg:left-[7%]',
    'lg:absolute lg:top-[620px] lg:right-[7%]',
    'lg:absolute lg:top-[920px] lg:left-[12%]',
    'lg:absolute lg:top-[1220px] lg:right-[16%]',
  ];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-[#F3F5F8] text-[#06080D] pt-28 pb-36 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <AnimatedDivider fillColor="#06080D" position="top" variant="angle" />

      <div className="max-w-6xl mx-auto relative lg:min-h-[1510px]">
        <div className="lg:max-w-md relative z-20 mb-14 lg:mb-0">
          <span className="inline-block px-4 py-1.5 rounded-full border border-black/15 bg-white font-mono text-xs font-bold uppercase tracking-wider text-[#1F5BFF] mb-5">
            {processContent.badge}
          </span>
          <h2 className="type-section text-[#06080D]">
            <SplitReveal text={processContent.heading} skewOnScroll />
          </h2>
        </div>

        {/* Scroll-Drawn SVG Dashed Path */}
        <svg
          className="hidden lg:block absolute top-0 left-0 w-full h-[1480px] pointer-events-none z-0"
          viewBox="0 0 1000 1480"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 680,100 C 460,200 220,250 280,440 C 340,630 760,590 710,770 C 660,950 230,900 300,1080 C 370,1260 720,1210 640,1380"
            fill="none"
            stroke="rgba(6,8,13,0.14)"
            strokeWidth="2.5"
            strokeDasharray="8 10"
          />
          <path
            ref={pathRef}
            d="M 680,100 C 460,200 220,250 280,440 C 340,630 760,590 710,770 C 660,950 230,900 300,1080 C 370,1260 720,1210 640,1380"
            fill="none"
            stroke="#1F5BFF"
            strokeWidth="3.5"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:block gap-8 justify-items-center">
          {processContent.steps.map((step, idx) => {
            const active = shouldReduce ? true : activeIndex >= idx;
            return (
              <TagBadgeCard
                key={step.number}
                step={step}
                isActive={active}
                className={desktopPos[idx]}
              />
            );
          })}
        </div>
      </div>

      <AnimatedDivider fillColor="#06080D" position="bottom" variant="wave" />
    </section>
  );
};

export default Process;

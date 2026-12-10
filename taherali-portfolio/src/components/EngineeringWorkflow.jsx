import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { engineeringWorkflow } from '../data/portfolioData';
import { SectionHeader } from './MotionPrimitives';
import { EASE_EDITORIAL } from '../constants/motion';

const WorkflowCard = ({ step, index, pathLength, containerRef, className }) => {
  const cardRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!cardRef.current || !containerRef.current) return;
    const cardRect = cardRef.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const triggerY = cardRect.top - containerRect.top + 40;
    const lineTipY = latest * containerRect.height;
    const nextActive = lineTipY >= triggerY;
    if (nextActive !== isActive) {
      setIsActive(nextActive);
    }
  });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE_EDITORIAL }}
      className={`w-full lg:max-w-[340px] rounded-2xl p-6 transition-all duration-500 border ${className} ${
        isActive
          ? 'bg-[#171A20] border-[#C8FF2E]/45 shadow-[0_24px_60px_rgba(200,255,46,0.1)]'
          : 'bg-[#111318]/95 border-white/[0.08] shadow-[0_18px_40px_rgba(0,0,0,0.45)]'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <span
          className={`font-mono text-sm font-bold px-3 py-1 rounded-lg border transition-colors duration-500 ${
            isActive
              ? 'bg-[#C8FF2E] text-[#08090B] border-[#C8FF2E]'
              : 'bg-white/[0.04] text-[#A1A1AA] border-white/10'
          }`}
        >
          {step.number}
        </span>
        <span
          className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
            isActive
              ? 'bg-[#C8FF2E] shadow-[0_0_12px_#C8FF2E]'
              : 'bg-white/15'
          }`}
        />
      </div>

      <h3 className="font-display text-xl font-bold text-white mb-2.5 tracking-tight">
        {step.title}
      </h3>
      <p className="text-sm text-[#A1A1AA] leading-relaxed">
        {step.description}
      </p>
    </motion.div>
  );
};

const EngineeringWorkflow = () => {
  const containerRef = useRef(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    restDelta: 0.001,
  });

  const desktopPositions = [
    'lg:absolute lg:top-[20px] lg:right-[6%] xl:right-[10%]',
    'lg:absolute lg:top-[300px] lg:left-[6%] xl:left-[10%]',
    'lg:absolute lg:top-[580px] lg:right-[6%] xl:right-[10%]',
    'lg:absolute lg:top-[860px] lg:left-[10%] xl:left-[14%]',
    'lg:absolute lg:top-[1140px] lg:right-[14%] xl:right-[18%]',
  ];

  return (
    <section
      ref={containerRef}
      className="relative py-24 md:py-32 px-5 sm:px-8 md:px-12 bg-[#111318] overflow-hidden"
    >
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-7xl mx-auto relative lg:min-h-[1420px]">
        {/* Header block */}
        <div className="lg:max-w-[430px] relative z-20 mb-12 lg:mb-0">
          <SectionHeader
            badge={engineeringWorkflow.badge}
            title="Engineering"
            highlight="Workflow."
            subtitle={engineeringWorkflow.subheading}
          />
        </div>

        {/* Desktop Scroll-Linked SVG Bezier Path */}
        <svg
          className="hidden lg:block absolute top-0 left-0 w-full h-[1400px] pointer-events-none z-0"
          viewBox="0 0 1000 1400"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="workflow-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C8FF2E" />
              <stop offset="55%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#C8FF2E" />
            </linearGradient>
            <mask id="workflow-path-mask">
              <motion.path
                d="M 700,110 C 520,200 240,240 280,410 C 320,580 760,540 720,710 C 680,880 240,840 300,1010 C 360,1180 730,1140 650,1300"
                fill="none"
                stroke="white"
                strokeWidth="22"
                style={{ pathLength: shouldReduce ? 1 : pathLength }}
              />
            </mask>
          </defs>

          {/* Subtle Base Dashed Track */}
          <path
            d="M 700,110 C 520,200 240,240 280,410 C 320,580 760,540 720,710 C 680,880 240,840 300,1010 C 360,1180 730,1140 650,1300"
            fill="none"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="2"
            strokeDasharray="8 10"
          />

          {/* Illuminated Scroll-Revealed Path */}
          <path
            d="M 700,110 C 520,200 240,240 280,410 C 320,580 760,540 720,710 C 680,880 240,840 300,1010 C 360,1180 730,1140 650,1300"
            fill="none"
            stroke="url(#workflow-grad)"
            strokeWidth="2.5"
            strokeDasharray="8 10"
            mask="url(#workflow-path-mask)"
          />
        </svg>

        {/* Mobile Vertical Timeline Line */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-1/2 -translate-x-1/2 top-52 bottom-16 w-[2px] bg-gradient-to-b from-[#C8FF2E]/40 via-[#8B5CF6]/40 to-transparent pointer-events-none z-0"
        />

        {/* Cards: 1-col mobile, 2-col tablet, S-curve absolute desktop */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:block gap-6 justify-items-center">
          {engineeringWorkflow.steps.map((step, idx) => (
            <WorkflowCard
              key={step.number}
              step={step}
              index={idx}
              pathLength={pathLength}
              containerRef={containerRef}
              className={`${desktopPositions[idx]} ${
                idx === 4 ? 'md:col-span-2 md:max-w-[380px] lg:max-w-[340px]' : ''
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringWorkflow;

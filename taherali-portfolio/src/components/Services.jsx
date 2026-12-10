import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { processContent } from '../data/portfolioData';
import { LineReveal } from '../animations/MotionPrimitives';

const TagCard = ({ number, title, text, className, pathLength, containerRef, index, total }) => {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const shouldReduce = useReducedMotion();

  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!ref.current || !containerRef.current) return;
    const cardRect = ref.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const triggerY = cardRect.top - containerRect.top + 60;
    const lineTipY = latest * containerRect.height;

    if (lineTipY >= triggerY && !isActive) {
      setIsActive(true);
    } else if (lineTipY < triggerY && isActive) {
      setIsActive(false);
    }
  });

  const active = shouldReduce ? true : isActive || index === 0 && latestProgressGuard(pathLength);

  return (
    <motion.div
      ref={ref}
      initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index, total) * 0.06 }}
      className={`w-full max-w-[300px] sm:max-w-[320px] rounded-[2rem] p-2 relative flex flex-col items-center transition-colors duration-500 z-10 ${className} ${
        active
          ? 'bg-accent border border-accent-dark shadow-[0_20px_50px_rgba(18,165,140,0.28)]'
          : 'bg-white border border-gray-200 shadow-[0_14px_38px_rgba(0,0,0,0.06)]'
      }`}
    >
      {/* Hanging Hole Punch Detail */}
      <div
        aria-hidden="true"
        className="w-5 h-5 bg-white rounded-full shadow-inner absolute top-4 border border-gray-300 z-10 flex items-center justify-center"
      >
        <div className={`w-2 h-2 rounded-full ${active ? 'bg-accent-dark' : 'bg-gray-500'}`} />
      </div>

      {/* Inner Card (Small copy on active solid teal uses ink #04110F per spec) */}
      <div
        className={`w-full h-full rounded-[1.5rem] mt-8 p-6 sm:p-7 flex flex-col items-center text-center min-h-[205px] transition-colors duration-500 ${
          active ? 'bg-accent-light/40' : 'bg-[#f4f4f4]'
        }`}
      >
        <span
          className={`text-lg font-bold mb-2 font-mono transition-colors ${
            active ? 'text-ink' : 'text-accent-dark'
          }`}
        >
          {number}
        </span>

        <h3
          className={`text-xl font-black mb-2.5 tracking-tight transition-colors ${
            active ? 'text-ink' : 'text-gray-900'
          }`}
        >
          {title}
        </h3>

        <p
          className={`text-sm leading-relaxed font-medium transition-colors ${
            active ? 'text-ink' : 'text-gray-700'
          }`}
        >
          {text}
        </p>
      </div>
    </motion.div>
  );
};

// Keeps initial state consistent without triggering lint issues
function latestProgressGuard(mv) {
  return typeof mv?.get === 'function' ? mv.get() > 0.04 : false;
}

const Services = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 70, damping: 22, restDelta: 0.001 });

  const positions = [
    'md:absolute md:top-[10px] md:right-[4%] lg:right-[8%] md:rotate-2',
    'md:absolute md:top-[350px] md:left-[4%] lg:left-[8%] md:-rotate-2',
    'md:absolute md:top-[690px] md:right-[4%] lg:right-[8%] md:rotate-2',
    'md:absolute md:top-[1030px] md:left-[8%] lg:left-[14%] md:-rotate-2',
    'md:absolute md:top-[1370px] md:right-[14%] lg:right-[18%] md:rotate-2',
  ];

  return (
    <section
      id="process"
      ref={containerRef}
      className="bg-white pt-24 pb-36 px-5 sm:px-8 md:px-12 lg:pl-24 w-full relative overflow-hidden bg-[linear-gradient(to_right,#8080800c_1px,transparent_1px),linear-gradient(to_bottom,#8080800c_1px,transparent_1px)] bg-[size:72px_72px]"
    >
      <div className="max-w-6xl mx-auto relative md:h-[1680px]">
        {/* Section Header */}
        <div className="md:absolute top-8 left-0 md:w-[430px] z-20 mb-14 md:mb-0">
          <div className="inline-block border border-gray-300 rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-ink font-bold mb-6 bg-white">
            {processContent.badge}
          </div>
          <LineReveal>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-[1.1] mb-5 tracking-tight">
              {processContent.heading}
            </h2>
          </LineReveal>
          <p className="text-gray-600 text-sm sm:text-base max-w-sm font-medium leading-relaxed">
            {processContent.description}
          </p>
        </div>

        {/* Desktop Scroll-Drawn SVG Dashed Line */}
        <svg
          className="hidden md:block absolute top-0 left-0 w-full h-[1680px] pointer-events-none z-0"
          viewBox="0 0 1000 1680"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 660,110 C 440,210 210,300 290,480 C 370,660 760,620 700,830 C 640,1040 210,990 300,1180 C 390,1370 730,1320 640,1520"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2.5"
            strokeDasharray="8 10"
          />
          <mask id="process-path-mask">
            <motion.path
              d="M 660,110 C 440,210 210,300 290,480 C 370,660 760,620 700,830 C 640,1040 210,990 300,1180 C 390,1370 730,1320 640,1520"
              fill="none"
              stroke="white"
              strokeWidth="22"
              style={{ pathLength }}
            />
          </mask>
          <path
            d="M 660,110 C 440,210 210,300 290,480 C 370,660 760,620 700,830 C 640,1040 210,990 300,1180 C 390,1370 730,1320 640,1520"
            fill="none"
            stroke="#04110F"
            strokeWidth="2.5"
            strokeDasharray="8 10"
            mask="url(#process-path-mask)"
          />
        </svg>

        {/* Mobile Left-Aligned Scroll-Drawn Dashed Rail (starts safely below header copy) */}
        <div className="relative md:static">
          <svg
            className="md:hidden absolute top-0 left-3 w-4 h-full pointer-events-none z-0"
            viewBox="0 0 4 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 2,0 L 2,100"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="3"
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
            />
            <mask id="process-path-mask-mobile">
              <motion.path
                d="M 2,0 L 2,100"
                fill="none"
                stroke="white"
                strokeWidth="4"
                style={{ pathLength }}
                vectorEffect="non-scaling-stroke"
              />
            </mask>
            <path
              d="M 2,0 L 2,100"
              fill="none"
              stroke="#12A58C"
              strokeWidth="3"
              strokeDasharray="4 6"
              mask="url(#process-path-mask-mobile)"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Cards Stack */}
          <div className="flex flex-col gap-7 pl-9 md:pl-0 items-center md:block relative z-10 w-full">
            {processContent.cards.map((card, index) => (
              <TagCard
                key={card.number}
                number={card.number}
                title={card.title}
                text={card.text}
                className={positions[index]}
                pathLength={pathLength}
                containerRef={containerRef}
                index={index}
                total={processContent.cards.length}
              />
            ))}

            <div className="hidden md:block absolute top-[1605px] left-[52%] font-mono text-sm font-bold uppercase tracking-widest text-accent-dark rotate-3">
              {processContent.endText}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom torn-paper transition into #0A0A0A Projects */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-20 translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0A0A0A]" aria-hidden="true">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default Services;


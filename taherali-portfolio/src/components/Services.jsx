import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { processContent } from '../data/portfolioData';
import { AnimatedText, FadeParagraph } from '../animations/MotionPrimitives';

const DESKTOP_PATH =
  'M 720,160 C 610,300 470,400 250,550 C 190,710 790,710 740,910 C 690,1110 240,1080 285,1265 C 330,1450 755,1420 695,1630';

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

  const active = shouldReduce ? true : isActive || (index === 0 && latestProgressGuard(pathLength));

  return (
    <motion.div
      ref={ref}
      initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay: Math.min(index, total) * 0.05 }}
      className={`process-card w-full max-w-[295px] md:max-w-[295px] xl:max-w-[320px] rounded-[2rem] p-2 relative flex flex-col items-center transition-colors duration-500 z-10 ${className} ${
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

        <AnimatedText
          as="h3"
          text={title}
          mode="word"
          className={`text-xl font-black mb-2.5 tracking-tight transition-colors ${
            active ? 'text-ink' : 'text-gray-900'
          }`}
        />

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

  // Generous vertical pitch ensures Card 02 clears the header & Card 05 clears Ready to Ship
  const positions = [
    'md:absolute md:top-[16px] md:right-[3%] lg:right-[4%] xl:right-[7%] md:rotate-2',
    'md:absolute md:top-[420px] md:left-[3%] lg:left-[8%] md:-rotate-2',
    'md:absolute md:top-[775px] md:right-[3%] lg:right-[8%] md:rotate-2',
    'md:absolute md:top-[1130px] md:left-[6%] lg:left-[12%] md:-rotate-2',
    'md:absolute md:top-[1485px] md:right-[10%] lg:right-[16%] md:rotate-2',
  ];

  return (
    <section
      id="process"
      ref={containerRef}
      className="bg-white pt-24 pb-36 md:pb-40 px-5 sm:px-8 md:px-12 lg:pl-24 w-full relative overflow-hidden bg-[linear-gradient(to_right,#8080800c_1px,transparent_1px),linear-gradient(to_bottom,#8080800c_1px,transparent_1px)] bg-[size:72px_72px]"
    >
      <div className="max-w-6xl mx-auto relative">
        {/* Section Header: normal document flow below 1024px so 768px/zoom never overlaps Card 01 */}
        <div
          data-process-header
          className="lg:absolute lg:top-4 lg:left-0 lg:w-[345px] xl:w-[445px] z-20 mb-12 lg:mb-0"
        >
          <div className="inline-block border border-gray-300 rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-ink font-bold mb-6 bg-white">
            {processContent.badge}
          </div>
          <AnimatedText
            as="h2"
            text={processContent.heading}
            mode="letter"
            className="text-3xl sm:text-4xl lg:text-[2.35rem] xl:text-5xl font-black text-gray-900 leading-[1.1] mb-5 tracking-tight"
          />
          <FadeParagraph className="text-gray-600 text-sm sm:text-base max-w-sm font-medium leading-relaxed">
            {processContent.description}
          </FadeParagraph>
        </div>

        {/* Top Cards + Path Canvas (height accommodates Card 05 cleanly at 768..1920 & 125% zoom) */}
        <div className="relative md:h-[1815px]">
          {/* Desktop Scroll-Drawn SVG Dashed Line */}
          <svg
            className="hidden md:block absolute top-0 left-0 w-full h-[1815px] pointer-events-none z-0"
            viewBox="0 0 1000 1815"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={DESKTOP_PATH}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="2.5"
              strokeDasharray="8 10"
            />
            <mask id="process-path-mask">
              <motion.path
                d={DESKTOP_PATH}
                fill="none"
                stroke="white"
                strokeWidth="22"
                style={{ pathLength }}
              />
            </mask>
            <path
              d={DESKTOP_PATH}
              fill="none"
              stroke="#04110F"
              strokeWidth="2.5"
              strokeDasharray="8 10"
              mask="url(#process-path-mask)"
            />
          </svg>

          {/* Mobile Left-Aligned Scroll-Drawn Dashed Rail + Stacked Cards */}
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
            </div>
          </div>
        </div>

        {/* Dedicated flow block cleanly >=48px below Card 05 on mobile, tablet, desktop & 125% zoom */}
        <div
          data-process-end
          className="mt-16 md:mt-14 pl-9 md:pl-0 flex justify-center md:justify-end md:pr-[16%]"
        >
          <span className="font-mono text-sm font-bold uppercase tracking-widest text-accent-dark rotate-3 inline-block">
            {processContent.endText}
          </span>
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

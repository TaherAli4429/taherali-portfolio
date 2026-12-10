import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, GraduationCap, MapPin } from 'lucide-react';
import { educationContent } from '../data/portfolioData';
import SplitReveal from '../animations/SplitReveal';
import Reveal from '../animations/Reveal';
import Parallax from '../animations/Parallax';

gsap.registerPlugin(ScrollTrigger);

const RING_RADIUS = 18;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const EducationCard = ({ edu, index }) => {
  const lineRef = useRef(null);
  const ringRef = useRef(null);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    const line = lineRef.current;
    const ring = ringRef.current;
    if (!line || !ring) return undefined;

    const targetDashOffset = edu.isPursuing
      ? RING_CIRCUMFERENCE * 0.42
      : 0;

    if (shouldReduce) {
      gsap.set(line, { scaleX: 1 });
      gsap.set(ring, { strokeDashoffset: targetDashOffset });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        ring,
        { strokeDashoffset: RING_CIRCUMFERENCE },
        {
          strokeDashoffset: targetDashOffset,
          duration: 1.15,
          delay: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ring,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, lineRef);

    return () => ctx.revert();
  }, [edu.isPursuing, shouldReduce]);

  return (
    <Reveal variant={index % 2 === 0 ? 'slide-left' : 'slide-right'} delay={index * 0.1}>
      <motion.article
        whileHover={shouldReduce ? undefined : { y: -4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="relative rounded-[20px] bg-[#0C0F17] border border-white/12 p-7 sm:p-9 overflow-hidden hover:border-[#22D3EE]/50 transition-colors"
      >
        {/* Animated Top Cyan Accent Line */}
        <div
          ref={lineRef}
          aria-hidden="true"
          className="absolute top-0 left-6 right-6 h-[2px] bg-[#22D3EE] origin-left"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs text-white/40 font-bold">
                0{index + 1}
              </span>
              <span className="h-3 w-[1px] bg-white/15" />
              <span className="font-mono text-xs font-semibold text-[#22D3EE]">
                {edu.duration}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
              {edu.degree}
            </h3>
            <p className="text-base font-medium text-white/85 flex items-center gap-2 mb-2">
              <GraduationCap className="w-4 h-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
              <span>{edu.institution}</span>
            </p>
            <p className="font-mono text-xs text-white/55 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{edu.location}</span>
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-4 self-start sm:self-center">
            {/* Animated Status Progress Ring */}
            <div className="relative w-11 h-11 flex items-center justify-center shrink-0" aria-hidden="true">
              <svg viewBox="0 0 44 44" className="w-full h-full -rotate-90">
                <circle
                  cx="22"
                  cy="22"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="3"
                />
                <circle
                  ref={ringRef}
                  cx="22"
                  cy="22"
                  r={RING_RADIUS}
                  fill="none"
                  stroke={edu.isPursuing ? '#22D3EE' : '#34D399'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE}
                />
              </svg>
              {edu.isPursuing ? (
                <span className="absolute w-2 h-2 rounded-full bg-[#22D3EE]" />
              ) : (
                <Check className="absolute w-4 h-4 text-[#34D399]" />
              )}
            </div>

            {/* Pulsing "Pursuing" or Static "Completed" Badge */}
            <span
              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border font-mono text-xs font-bold ${
                edu.isPursuing
                  ? 'bg-[#1F5BFF]/20 border-[#22D3EE]/55 text-[#22D3EE] shadow-[0_0_24px_rgba(34,211,238,0.14)]'
                  : 'bg-white/[0.05] border-white/15 text-white/85'
              }`}
            >
              {edu.isPursuing && (
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  {!shouldReduce && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22D3EE]" />
                </span>
              )}
              <span>{edu.status}</span>
            </span>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
};

const Education = () => {
  return (
    <section
      id="education"
      className="relative bg-[#06080D] text-white py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle Parallax Grid Backdrop */}
      <Parallax
        yPercent={8}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-24 z-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE] mb-4">
            {educationContent.badge}
          </span>
          <h2 className="type-section text-white">
            <SplitReveal text={educationContent.heading} skewOnScroll />
          </h2>
        </div>

        <div className="space-y-6">
          {educationContent.degrees.map((edu, idx) => (
            <EducationCard key={edu.id} edu={edu} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

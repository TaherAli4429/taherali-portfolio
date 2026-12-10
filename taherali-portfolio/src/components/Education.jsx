import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin } from 'lucide-react';
import { educationContent } from '../data/portfolioData';
import SplitReveal from '../animations/SplitReveal';
import Reveal from '../animations/Reveal';
import Parallax from '../animations/Parallax';

gsap.registerPlugin(ScrollTrigger);

const EducationCard = ({ edu, index }) => {
  const lineRef = useRef(null);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(el, { scaleX: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, lineRef);

    return () => ctx.revert();
  }, []);

  return (
    <Reveal variant={index % 2 === 0 ? 'slide-left' : 'slide-right'} delay={index * 0.1}>
      <article className="relative rounded-[20px] bg-[#0C0F17] border border-white/12 p-7 sm:p-9 overflow-hidden hover:border-[#22D3EE]/50 transition-colors">
        {/* Animated Top Cyan Accent Line */}
        <div
          ref={lineRef}
          aria-hidden="true"
          className="absolute top-0 left-6 right-6 h-[2px] bg-[#22D3EE] origin-left"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-semibold text-[#22D3EE] block mb-2">
              {edu.duration}
            </span>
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

          <div className="shrink-0">
            <span
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border font-mono text-xs font-bold ${
                edu.isPursuing
                  ? 'bg-[#1F5BFF]/20 border-[#22D3EE]/50 text-[#22D3EE]'
                  : 'bg-white/[0.05] border-white/15 text-white/85'
              }`}
            >
              {edu.isPursuing && (
                <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
              )}
              <span>{edu.status}</span>
            </span>
          </div>
        </div>
      </article>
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
        yPercent={10}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 z-0 opacity-30"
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

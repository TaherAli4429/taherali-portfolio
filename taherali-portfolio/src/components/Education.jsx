import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin } from 'lucide-react';
import { educationContent } from '../data/portfolioData';
import SplitText from '../animations/SplitText';
import Reveal from '../animations/Reveal';

gsap.registerPlugin(ScrollTrigger);

const ProgressRing = ({ percent, status }) => {
  const circleRef = useRef(null);
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - percent / 100);

  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(circle, { strokeDashoffset: targetOffset });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        circle,
        { strokeDashoffset: circumference },
        {
          strokeDashoffset: targetOffset,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: circle,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [circumference, targetOffset]);

  return (
    <div className="flex flex-col items-center gap-2 shrink-0">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg viewBox="0 0 80 80" className="w-20 h-20 -rotate-90" aria-hidden="true">
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="5"
          />
          <circle
            ref={circleRef}
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke="#8E6FCE"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
          />
        </svg>
        <span className="absolute font-mono text-xs font-bold text-white">
          {percent}%
        </span>
      </div>
      <span className="font-mono text-[10px] uppercase tracking-widest text-[#DFD2FF]">
        {status}
      </span>
    </div>
  );
};

const Education = () => {
  return (
    <section
      id="education"
      className="relative bg-[#0A0A0A] text-white py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-14">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-[#8E6FCE] mb-4">
            {educationContent.badge}
          </span>
          <h2 className="type-section text-white">
            <SplitText text={educationContent.headline} mode="words" />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {educationContent.degrees.map((edu, idx) => (
            <Reveal
              key={edu.id}
              variant={idx % 2 === 0 ? 'slide-left' : 'slide-right'}
              delay={idx * 0.1}
            >
              <article className="h-full rounded-[var(--radius-lg)] bg-[#121216] border border-white/12 hover:border-[#8E6FCE]/60 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-colors">
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-[#8E6FCE] block">
                    {edu.duration}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {edu.degree}
                  </h3>
                  <p className="text-base font-medium text-white/85 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#8E6FCE] shrink-0" aria-hidden="true" />
                    <span>{edu.institution}</span>
                  </p>
                  <p className="font-mono text-xs text-white/55 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{edu.location}</span>
                  </p>
                </div>

                <ProgressRing percent={edu.progressPercent} status={edu.status} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

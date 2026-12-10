import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin } from 'lucide-react';
import { experienceContent } from '../data/portfolioData';
import { SplitLineReveal } from './MotionHelpers';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !lineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t"
      style={{
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--border)',
        color: 'var(--ink)',
      }}
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <span className="font-mono text-xs uppercase tracking-[0.2em] block mb-4" style={{ color: 'var(--accent)' }}>
            {experienceContent.index} / {experienceContent.label}
          </span>
          <h2 className="display-section mb-5">
            <SplitLineReveal text={experienceContent.headline} inView />
          </h2>
          <p className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
            March 2024 – October 2025 · Siddhpur, Gujarat
          </p>
        </div>

        {/* Right Column: Vertical Timeline with Scroll-Drawn Line */}
        <div className="lg:col-span-8 relative pl-8 sm:pl-12">
          {/* Background Hairline Track */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[1px]"
            style={{ backgroundColor: 'var(--border)' }}
          />

          {/* Scroll-Drawn Accent Line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] origin-top"
            style={{ backgroundColor: 'var(--accent)' }}
          />

          <div className="space-y-10">
            {experienceContent.entries.map((entry) => (
              <article
                key={entry.id}
                className="relative rounded-[var(--radius-md)] border p-6 sm:p-8 md:p-10"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-8 sm:-left-12 top-9 w-5 h-5 sm:w-7 sm:h-7 rounded-full border-2 flex items-center justify-center"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--accent)',
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                </span>

                {/* Role & Organization Header */}
                <div
                  className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 mb-6 border-b"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div>
                    <span
                      className="inline-block font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-[var(--radius-sm)] mb-3"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                    >
                      {entry.tenure}
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl tracking-tight">
                      {entry.role}
                    </h3>
                    <p className="text-base sm:text-lg font-medium mt-1" style={{ color: 'var(--ink-muted)' }}>
                      {entry.organization}
                    </p>
                  </div>

                  <div className="sm:text-right font-mono text-xs space-y-1 shrink-0" style={{ color: 'var(--ink-muted)' }}>
                    <p className="font-medium" style={{ color: 'var(--ink)' }}>
                      {entry.duration}
                    </p>
                    <p className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                      <span>{entry.location}</span>
                    </p>
                  </div>
                </div>

                {/* Resume Bullets */}
                <ul className="space-y-3.5 mb-8">
                  {entry.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed">
                      <ArrowRight
                        className="w-4 h-4 mt-1 shrink-0"
                        style={{ color: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                      <span style={{ color: 'var(--ink-muted)' }}>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-5 border-t" style={{ borderColor: 'var(--border)' }}>
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-[var(--radius-sm)] border font-mono text-xs"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--bg)',
                        color: 'var(--ink)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

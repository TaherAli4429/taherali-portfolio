import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portraitWebp from '../assets/taherali-portrait.webp';
import { aboutContent } from '../data/portfolioData';
import { SplitLineReveal } from './MotionHelpers';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imgRef = useRef(null);
  const counterRefs = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      // Clip-path image reveal + subtle scale settle
      if (imageWrapRef.current && imgRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(16% 0% 0% 0%)', opacity: 0.25 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          imgRef.current,
          { scale: 1.09 },
          {
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // Animated number counters
      counterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const metric = aboutContent.metrics[idx];
        const obj = { val: 0 };
        gsap.to(obj, {
          val: metric.target,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${String(Math.round(obj.val)).padStart(2, '0')}${metric.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg-alt)',
        borderColor: 'var(--border)',
        color: 'var(--ink)',
      }}
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Index Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 lg:mb-16">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
              {aboutContent.index} / {aboutContent.label}
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="display-section">
              <SplitLineReveal text={aboutContent.headline} inView />
            </h2>
          </div>
        </div>

        {/* Magazine Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Masked Editorial Portrait + Counters */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <figure
              ref={imageWrapRef}
              className="rounded-[var(--radius-md)] overflow-hidden border"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              <img
                ref={imgRef}
                src={portraitWebp}
                alt="Taherali Tharadara — Bengaluru, India"
                loading="lazy"
                className="w-full aspect-[4/4.2] object-cover object-top"
              />
              <figcaption
                className="px-4 py-3 border-t flex items-center justify-between font-mono text-[11px]"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--ink-muted)',
                }}
              >
                <span>TAHERALI THARADARA</span>
                <span>BENGALURU · IN</span>
              </figcaption>
            </figure>

            {/* Resume-Grounded Numeric Counters */}
            <div
              className="grid grid-cols-3 border rounded-[var(--radius-md)] overflow-hidden"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
              }}
            >
              {aboutContent.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`p-4 ${idx < 2 ? 'border-r' : ''}`}
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div
                    ref={(el) => {
                      counterRefs.current[idx] = el;
                    }}
                    className="font-display text-3xl sm:text-4xl leading-none mb-1.5"
                    style={{ color: 'var(--ink)' }}
                  >
                    {String(metric.target).padStart(2, '0')}
                    {metric.suffix}
                  </div>
                  <div className="font-mono text-[11px] leading-tight" style={{ color: 'var(--ink-muted)' }}>
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: First-Person Narrative + Fact Sheet */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              {aboutContent.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg leading-[1.75]"
                  style={{ color: idx === 0 ? 'var(--ink)' : 'var(--ink-muted)' }}
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Structured Fact Sheet */}
            <dl
              className="border-t"
              style={{ borderColor: 'var(--border)' }}
            >
              {aboutContent.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-4 border-b grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <dt
                    className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.16em]"
                    style={{ color: 'var(--ink-subtle)' }}
                  >
                    {fact.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm sm:text-base font-medium" style={{ color: 'var(--ink)' }}>
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

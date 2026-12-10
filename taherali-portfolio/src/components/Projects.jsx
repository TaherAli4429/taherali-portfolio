import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Smartphone, Globe, Sparkles, ShoppingBag, CalendarCheck2 } from 'lucide-react';
import { GitHubBrandIcon } from './BrandIcons';
import { projectsContent } from '../data/portfolioData';
import { SplitLineReveal } from './MotionHelpers';

gsap.registerPlugin(ScrollTrigger);

/**
 * Clean device frame mockup (Phone for mobile apps, Browser for admin panel)
 * or renders the user's real screenshot when supplied in portfolioData.js.
 */
const DeviceMockup = ({ project }) => {
  if (project.screenshot) {
    return (
      <div
        className="w-full h-full rounded-[var(--radius-md)] overflow-hidden border"
        style={{ borderColor: 'var(--border)' }}
      >
        <img
          src={project.screenshot}
          alt={`${project.title} preview`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (project.deviceType === 'browser') {
    return (
      <div
        className="w-full rounded-[var(--radius-md)] border overflow-hidden transition-transform duration-500 group-hover:-translate-y-1"
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--bg)',
        }}
      >
        {/* Browser Chrome */}
        <div
          className="px-3.5 py-2.5 border-b flex items-center justify-between"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full opacity-40 bg-current" />
            <span className="w-2.5 h-2.5 rounded-full opacity-30 bg-current" />
            <span className="w-2.5 h-2.5 rounded-full opacity-20 bg-current" />
          </div>
          <div
            className="px-3 py-0.5 rounded-[var(--radius-sm)] border font-mono text-[10px] flex items-center gap-1.5"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
          >
            <Globe className="w-3 h-3" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span>{project.title}</span>
          </div>
          <span className="font-mono text-[10px]" style={{ color: 'var(--ink-subtle)' }}>
            Flutter
          </span>
        </div>

        {/* Browser Body */}
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Banquet Venue Registry
            </span>
            <CalendarCheck2 className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {['Weddings & Receptions', 'Corporate Summits', 'Private Parties', 'Hall Details & Slots'].map(
              (item, idx) => (
                <div
                  key={item}
                  className="p-3 rounded-[var(--radius-sm)] border"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  <span className="font-mono text-[10px]" style={{ color: 'var(--ink-subtle)' }}>
                    0{idx + 1}
                  </span>
                  <p className="text-xs font-medium mt-1">{item}</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  // Sleek Phone Mockup Frame
  const isGrocery = project.id === 'fd-greensbyinspire';
  return (
    <div className="flex justify-center">
      <div
        className="w-[238px] rounded-[24px] border-2 p-3 transition-transform duration-500 group-hover:-translate-y-1.5"
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--bg)',
        }}
      >
        {/* Phone Top Speaker Notch */}
        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b" style={{ borderColor: 'var(--border)' }}>
          <span className="font-mono text-[10px]" style={{ color: 'var(--ink-subtle)' }}>
            9:41
          </span>
          <span className="w-10 h-1.5 rounded-full opacity-25 bg-current" />
          <Smartphone className="w-3 h-3" style={{ color: 'var(--accent)' }} aria-hidden="true" />
        </div>

        {/* Phone Screen UI */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              {isGrocery ? 'GreensByInspire' : 'AI CareerSync'}
            </span>
            {isGrocery ? (
              <ShoppingBag className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            )}
          </div>

          {project.highlights.map((line, i) => (
            <div
              key={line}
              className="p-2.5 rounded-[var(--radius-sm)] border"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <span className="font-mono text-[9px] uppercase tracking-wider block mb-0.5" style={{ color: 'var(--ink-subtle)' }}>
                {isGrocery ? `Step 0${i + 1}` : `Module 0${i + 1}`}
              </span>
              <p className="text-[11px] font-medium leading-snug">{line}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !trackRef.current) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.max(900, track.scrollWidth - window.innerWidth + 160)}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 lg:py-20 border-t overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-alt)',
        borderColor: 'var(--border)',
        color: 'var(--ink)',
      }}
    >
      {/* Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-10 lg:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] block mb-3" style={{ color: 'var(--accent)' }}>
            {projectsContent.index} / {projectsContent.label}
          </span>
          <h2 className="display-section">
            <SplitLineReveal text={projectsContent.headline} inView />
          </h2>
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
          <span className="hidden lg:inline">Scroll to move across projects →</span>
          <span className="lg:hidden">3 Resume Projects</span>
        </p>
      </div>

      {/* Horizontal Track on Desktop / Stacked Cards on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-5 sm:px-8 lg:px-12 will-change-transform"
      >
        {projectsContent.projects.map((project) => (
          <article
            key={project.id}
            data-cursor="view"
            className="group w-full lg:w-[760px] xl:w-[820px] shrink-0 rounded-[var(--radius-lg)] border p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            {/* Top Row */}
            <div>
              <div
                className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="font-mono text-xs px-2.5 py-1 rounded-[var(--radius-sm)] font-medium"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                  >
                    {project.number}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    {project.category}
                  </span>
                </div>

                <span className="font-mono text-xs" style={{ color: 'var(--ink-subtle)' }}>
                  Role: {project.role}
                </span>
              </div>

              {/* Card Body Grid: Mockup + Problem/Solution/Stack */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
                <div className="md:col-span-5">
                  <DeviceMockup project={project} />
                </div>

                <div className="md:col-span-7 space-y-5">
                  <h3 className="font-display text-3xl sm:text-4xl tracking-tight">
                    {project.title}
                  </h3>

                  <div className="space-y-3 text-sm leading-relaxed">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] block mb-0.5" style={{ color: 'var(--ink-subtle)' }}>
                        Problem
                      </span>
                      <p style={{ color: 'var(--ink-muted)' }}>{project.problem}</p>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] block mb-0.5" style={{ color: 'var(--ink-subtle)' }}>
                        Solution
                      </span>
                      <p style={{ color: 'var(--ink)' }}>{project.solution}</p>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] block mb-0.5" style={{ color: 'var(--ink-subtle)' }}>
                        Stack
                      </span>
                      <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                        {project.stackSummary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Tags & GitHub Link */}
            <div
              className="mt-7 pt-5 border-t flex flex-wrap items-center justify-between gap-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-[var(--radius-sm)] border font-mono text-[11px]"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider link-sweep"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-sm)] border text-xs font-mono uppercase tracking-wider transition-colors"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  <GitHubBrandIcon className="w-3.5 h-3.5" />
                  <span>{project.repoIsProfileFallback ? 'GitHub Profile' : 'Repository'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;

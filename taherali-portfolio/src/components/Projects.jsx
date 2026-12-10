import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck2,
  CheckCircle2,
  Globe,
  Layers,
  MapPin,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { GitHubBrandIcon } from './BrandIcons';
import { GITHUB_URL, projectsContent } from '../data/portfolioData';
import SplitReveal from '../animations/SplitReveal';
import Reveal from '../animations/Reveal';
import Magnetic from '../animations/Magnetic';
import { useLenis } from '../animations/useLenis';
import { EASE_EDITORIAL } from '../constants/motion';

gsap.registerPlugin(ScrollTrigger);

const DeviceFrame = ({ project, pointerOffset }) => {
  const px = pointerOffset?.x ?? 0;
  const py = pointerOffset?.y ?? 0;

  if (project.screenshot) {
    return (
      <div className="project-parallax-device">
        <div
          className="w-full h-56 rounded-[14px] overflow-hidden border border-white/15 bg-[#06080D]"
          style={{
            transform: `translate3d(${px * 10}px, ${py * 8}px, 24px)`,
            transition: 'transform 0.25s ease-out',
          }}
        >
          <img
            src={project.screenshot}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    );
  }

  if (project.deviceType === 'browser') {
    return (
      <div className="project-parallax-device">
        <div
          className="rounded-[16px] border border-[#FFB547]/35 bg-[#06080D] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
          style={{
            transform: `translate3d(${px * 12}px, ${py * 10}px, 28px)`,
            transition: 'transform 0.25s ease-out',
          }}
        >
        {/* Browser Chrome */}
        <div className="px-3.5 py-2.5 bg-white/[0.04] border-b border-white/10 flex items-center justify-between gap-2">
          <div className="flex gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[10px] text-white/75 inline-flex items-center gap-1.5 truncate">
            <Globe className="w-3 h-3 text-[#22D3EE] shrink-0" aria-hidden="true" />
            <span className="truncate">{project.title} · Gemini AI</span>
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#FFB547] shrink-0" aria-hidden="true" />
        </div>

        {/* Visual Gemini Workspace Preview */}
        <div className="p-4 space-y-3">
          <div className="rounded-[10px] bg-white/[0.03] border border-white/10 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#FFB547]">
                Gemini Engine
              </span>
              <span className="font-mono text-[10px] text-[#22D3EE]">Resume + Skill Gap</span>
            </div>
            <div className="space-y-1.5" aria-hidden="true">
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-[#22D3EE]" />
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-3/5 rounded-full bg-[#FFB547]" />
              </div>
            </div>
          </div>

            <div className="space-y-2">
              {project.highlights.map((h, i) => (
                <div
                  key={h}
                  className="px-3 py-2 rounded-[10px] bg-white/[0.03] border border-white/10 flex items-center gap-2.5"
                >
                  <span className="font-mono text-[10px] text-[#22D3EE]">0{i + 1}</span>
                  <span className="text-xs text-white/85">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isGrocery = project.id === 'fd-greensbyinspire';

  return (
    <div className="project-parallax-device flex justify-center">
      <div
        className="w-60 sm:w-[248px] rounded-[26px] border-2 border-white/20 bg-[#06080D] p-3.5 shadow-[0_22px_50px_rgba(0,0,0,0.6)] relative"
        style={{
          transform: `translate3d(${px * 14}px, ${py * 10}px, 30px)`,
          transition: 'transform 0.25s ease-out',
        }}
      >
        {/* Status Bar + Notch */}
        <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10">
          <span className="font-mono text-[10px] text-white/55">9:41</span>
          <span className="w-10 h-1 rounded-full bg-white/20" />
          <Smartphone className="w-3 h-3 text-[#22D3EE]" aria-hidden="true" />
        </div>

        {/* App Header Bar */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#22D3EE] truncate">
            {project.title}
          </span>
          {isGrocery ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#22D3EE]/12 border border-[#22D3EE]/35 text-[9px] font-mono text-[#22D3EE] shrink-0">
              <ShoppingBag className="w-2.5 h-2.5" aria-hidden="true" />
              Cart
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1F5BFF]/20 border border-[#1F5BFF]/45 text-[9px] font-mono text-white shrink-0">
              <CalendarCheck2 className="w-2.5 h-2.5 text-[#22D3EE]" aria-hidden="true" />
              Venues
            </span>
          )}
        </div>

        {/* Contextual Mockup Micro-UI */}
        {isGrocery ? (
          <div className="grid grid-cols-2 gap-1.5 mb-2.5" aria-hidden="true">
            <div className="px-2 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 flex items-center gap-1.5 text-[10px] text-white/65">
              <Search className="w-2.5 h-2.5 text-[#22D3EE] shrink-0" />
              <span className="truncate">Search</span>
            </div>
            <div className="px-2 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 flex items-center gap-1.5 text-[10px] text-white/65">
              <MapPin className="w-2.5 h-2.5 text-[#FFB547] shrink-0" />
              <span className="truncate">Address</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-1 mb-2.5" aria-hidden="true">
            {['Weddings', 'Parties', 'Corporate'].map((chip) => (
              <span
                key={chip}
                className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/10 font-mono text-[9px] text-white/75"
              >
                {chip}
              </span>
            ))}
          </div>
        )}

        {/* Feature Rows */}
        <div className="space-y-1.5">
          {project.highlights.map((h, i) => (
            <div key={h} className="p-2 rounded-[10px] bg-white/[0.04] border border-white/10">
              <span className="font-mono text-[9px] text-[#22D3EE]/80 block">0{i + 1}</span>
              <p className="text-[11px] text-white/88 leading-snug">{h}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProjectCard = ({ project, onInspect }) => {
  const shouldReduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });

  const onMove = (e) => {
    if (shouldReduce) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({
      rx: -ny * 4.5,
      ry: nx * 4.5,
      px: nx,
      py: ny,
    });
  };

  return (
    <motion.article
      data-cursor="view"
      onClick={() => onInspect(project)}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, px: 0, py: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      className={`group w-full lg:w-[760px] xl:w-[820px] shrink-0 rounded-[20px] p-6 sm:p-8 flex flex-col justify-between border transition-colors cursor-pointer [transform-style:preserve-3d] ${
        project.isFlagship
          ? 'bg-[#0C0F17] border-[#FFB547]/45 hover:border-[#22D3EE]'
          : 'bg-[#0C0F17] border-white/12 hover:border-[#22D3EE]/70'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            {/* Big Outlined Index Number with Subtle Horizontal Parallax */}
            <span
              className="project-parallax-num font-display text-5xl font-extrabold leading-none select-none inline-block"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1.5px rgba(255,255,255,0.28)',
              }}
            >
              {project.number}
            </span>
            <span
              className={`px-3 py-1 rounded-full font-mono text-xs font-semibold border ${
                project.isFlagship
                  ? 'bg-[#FFB547]/15 border-[#FFB547]/45 text-[#FFB547]'
                  : 'bg-[#1F5BFF]/15 border-[#1F5BFF]/40 text-[#22D3EE]'
              }`}
            >
              {project.category}
            </span>
          </div>

          {project.isFlagship && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFB547]/12 border border-[#FFB547]/45 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFB547]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Flagship
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
          <div className="md:col-span-5">
            <DeviceFrame
              project={project}
              pointerOffset={{ x: tilt.px, y: tilt.py }}
            />
          </div>

          <div className="md:col-span-7 space-y-4">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[11px] text-white/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#06080D] text-xs font-bold hover:bg-[#22D3EE] transition-colors"
          >
            <GitHubBrandIcon className="w-4 h-4" />
            <span>{project.isProfileFallback ? 'View GitHub Profile' : 'View Code'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F5BFF] text-white text-xs font-bold hover:bg-[#22D3EE] hover:text-[#06080D] transition-colors"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onInspect(project);
          }}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/65 hover:text-[#22D3EE] transition-colors cursor-pointer"
        >
          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Overview</span>
        </button>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const railFillRef = useRef(null);
  const { stop, start } = useLenis();
  const shouldReduce = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  // Stop/start Lenis smoothly when the project overview modal opens
  useEffect(() => {
    if (selectedProject) {
      stop('project-modal');
    } else {
      start('project-modal');
    }
    return () => start('project-modal');
  }, [selectedProject, stop, start]);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !trackRef.current) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const getOffset = () => -(Math.max(0, track.scrollWidth - window.innerWidth + 48));

      const horizontalTween = gsap.to(track, {
        x: getOffset,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.max(960, track.scrollWidth - window.innerWidth + 180)}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (railFillRef.current) {
              railFillRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
            }
            const total = projectsContent.projects.length;
            const nextIdx = Math.min(total - 1, Math.floor(self.progress * total));
            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        },
      });

      // Layer parallax on mockup frames & index numerals during horizontal scrub (desktop only)
      const devices = track.querySelectorAll('.project-desktop-slot .project-parallax-device');
      devices.forEach((el) => {
        gsap.fromTo(
          el,
          { x: -18 },
          {
            x: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              containerAnimation: horizontalTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });

      const numerals = track.querySelectorAll('.project-desktop-slot .project-parallax-num');
      numerals.forEach((el) => {
        gsap.fromTo(
          el,
          { x: 14 },
          {
            x: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              containerAnimation: horizontalTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-[#06080D] text-white py-20 lg:min-h-screen lg:flex lg:flex-col lg:justify-center lg:pt-24 lg:pb-10 overflow-hidden"
    >
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE] mb-3">
            {projectsContent.badge}
          </span>
          <h2 className="type-section text-white">
            <SplitReveal text={projectsContent.heading} skewOnScroll />
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3 px-4 py-2 rounded-full bg-[#0C0F17] border border-white/10">
            <span className="font-mono text-xs font-bold text-[#22D3EE]">
              0{activeIndex + 1} / 0{projectsContent.projects.length}
            </span>
            <span className="w-24 h-1 rounded-full bg-white/12 overflow-hidden">
              <span
                ref={railFillRef}
                className="block h-full w-full bg-[#22D3EE] origin-left"
                style={{ transform: 'scaleX(0.33)' }}
              />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">
              {projectsContent.projects[activeIndex]?.title}
            </span>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">
            <span className="hidden lg:inline">Scroll to glide →</span>
            <span className="lg:hidden">3 Featured Projects</span>
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Track on Desktop / Stacked Reveals on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-5 sm:px-8 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))] lg:pr-24 will-change-transform"
      >
        {projectsContent.projects.map((project, idx) => (
          <div key={project.id} className="lg:contents">
            <div className="lg:hidden">
              <Reveal delay={idx * 0.08}>
                <ProjectCard project={project} onInspect={setSelectedProject} />
              </Reveal>
            </div>
            <div className="project-desktop-slot hidden lg:block">
              <ProjectCard project={project} onInspect={setSelectedProject} />
            </div>
          </div>
        ))}
      </div>

      {/* Explore All Repositories CTA */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 mt-7 flex justify-center">
        <Magnetic>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-white/20 text-white text-sm font-bold hover:bg-white hover:text-[#06080D] transition-all duration-300 group"
          >
            <GitHubBrandIcon className="w-4 h-4" />
            <span>Explore All My Repositories</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </a>
        </Magnetic>
      </div>

      {/* Project Overview Quick-Look Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0 }}
            className="fixed inset-0 z-[940] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-[24px] bg-[#0C0F17] border border-white/15 p-6 sm:p-8 text-white shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="font-mono text-xs text-[#22D3EE]">
                      PROJECT {selectedProject.number}
                    </span>
                    {selectedProject.isFlagship && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFB547]/15 border border-[#FFB547]/45 font-mono text-[10px] font-bold uppercase text-[#FFB547]">
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        Flagship
                      </span>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-extrabold text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="font-mono text-xs text-white/60 mt-1">
                    {selectedProject.category}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full border border-white/15 text-white/80 hover:text-white hover:border-[#22D3EE] transition-colors cursor-pointer"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="rounded-[16px] bg-[#06080D] border border-white/10 p-4 sm:p-5 mb-6">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#22D3EE] block mb-3">
                  Key Capabilities
                </span>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2
                        className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[11px] text-white/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#06080D] text-xs font-bold hover:bg-[#22D3EE] transition-colors"
                >
                  <GitHubBrandIcon className="w-4 h-4" />
                  <span>
                    {selectedProject.isProfileFallback
                      ? 'Explore on GitHub'
                      : 'View Repository'}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F5BFF] text-white text-xs font-bold hover:bg-[#22D3EE] hover:text-[#06080D] transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;

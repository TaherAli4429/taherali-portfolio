import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Smartphone, Globe, ShoppingBag, CalendarCheck2, Sparkles } from 'lucide-react';
import { GitHubBrandIcon } from './BrandIcons';
import { projectsContent } from '../data/portfolioData';
import SplitText from '../animations/SplitText';
import Reveal from '../animations/Reveal';

gsap.registerPlugin(ScrollTrigger);

const DeviceFrame = ({ project }) => {
  if (project.screenshot) {
    return (
      <div className="w-full h-56 rounded-xl overflow-hidden border border-white/10">
        <img
          src={project.screenshot}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
    );
  }

  if (project.deviceType === 'browser') {
    return (
      <div className="rounded-xl border border-white/15 bg-[#0A0A0A] overflow-hidden group-hover:-translate-y-1 transition-transform duration-300">
        <div className="px-3.5 py-2 bg-white/[0.04] border-b border-white/10 flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[10px] text-white/60 inline-flex items-center gap-1">
            <Globe className="w-3 h-3 text-[#8E6FCE]" aria-hidden="true" />
            {project.title}
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#8E6FCE]" aria-hidden="true" />
        </div>
        <div className="p-4 space-y-2.5">
          {project.highlights.map((h, i) => (
            <div
              key={h}
              className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 flex items-center gap-2.5"
            >
              <span className="font-mono text-[10px] text-[#8E6FCE]">0{i + 1}</span>
              <span className="text-xs text-white/85">{h}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const isGrocery = project.id === 'fd-greensbyinspire';
  return (
    <div className="flex justify-center">
      <div className="w-56 rounded-[24px] border-2 border-white/20 bg-[#0A0A0A] p-3 group-hover:-translate-y-1.5 transition-transform duration-300">
        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-white/10">
          <span className="font-mono text-[10px] text-white/50">9:41</span>
          <span className="w-9 h-1 rounded-full bg-white/20" />
          <Smartphone className="w-3 h-3 text-[#8E6FCE]" aria-hidden="true" />
        </div>

        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#8E6FCE]">
            {project.title}
          </span>
          {isGrocery ? (
            <ShoppingBag className="w-3.5 h-3.5 text-[#8E6FCE]" aria-hidden="true" />
          ) : (
            <CalendarCheck2 className="w-3.5 h-3.5 text-[#8E6FCE]" aria-hidden="true" />
          )}
        </div>

        <div className="space-y-2">
          {project.highlights.map((h, i) => (
            <div key={h} className="p-2 rounded-lg bg-white/[0.04] border border-white/10">
              <span className="font-mono text-[9px] text-white/45 block">0{i + 1}</span>
              <p className="text-[11px] text-white/85 leading-snug">{h}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProjectCard = ({ project }) => {
  const shouldReduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e) => {
    if (shouldReduce) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      rx: -((e.clientY - r.top) / r.height - 0.5) * 5,
      ry: ((e.clientX - r.left) / r.width - 0.5) * 5,
    });
  };

  return (
    <motion.article
      data-cursor="view"
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      className="group w-full lg:w-[740px] xl:w-[800px] shrink-0 rounded-[var(--radius-lg)] bg-[#121216] border border-white/12 hover:border-[#8E6FCE]/70 p-6 sm:p-8 flex flex-col justify-between transition-colors [transform-style:preserve-3d]"
    >
      <div>
        <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="font-display text-4xl font-extrabold text-white/20">
              {project.number}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#8E6FCE]/15 border border-[#8E6FCE]/35 font-mono text-xs text-[#DFD2FF]">
              {project.category}
            </span>
          </div>
          <span className="font-mono text-xs text-white/50">{project.role}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
          <div className="md:col-span-5">
            <DeviceFrame project={project} />
          </div>

          <div className="md:col-span-7 space-y-4">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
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

      <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-wipe inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0A0A0A] text-xs font-bold hover:bg-[#8E6FCE] hover:text-white transition-colors"
        >
          <GitHubBrandIcon className="w-4 h-4" />
          <span>{project.isProfileFallback ? 'View GitHub Profile' : 'GitHub Repo'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wipe inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white text-xs font-bold hover:border-[#8E6FCE] transition-colors"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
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
      const getOffset = () => -(track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: getOffset,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.max(950, track.scrollWidth - window.innerWidth + 160)}`,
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
      className="relative bg-[#0A0A0A] text-white py-24 lg:py-20 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-[#8E6FCE] mb-3">
            {projectsContent.badge}
          </span>
          <h2 className="type-section text-white">
            <SplitText text={projectsContent.headline} mode="words" />
          </h2>
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">
          <span className="hidden lg:inline">Scroll horizontally →</span>
          <span className="lg:hidden">3 Featured Projects</span>
        </p>
      </div>

      {/* Pinned Horizontal Track on Desktop / Stacked Reveal Cards on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-5 sm:px-8 lg:px-12 will-change-transform"
      >
        {projectsContent.projects.map((project, idx) => (
          <div key={project.id} className="lg:contents">
            <div className="lg:hidden">
              <Reveal delay={idx * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            </div>
            <div className="hidden lg:block">
              <ProjectCard project={project} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

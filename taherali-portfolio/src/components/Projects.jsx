import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projectsData, socialLinks } from '../data/portfolioData';
import { LineReveal, TiltSpotlightCard } from '../animations/MotionPrimitives';
import { useIsTouch } from '../animations/useIsTouch';

const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
);

const StickyProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const isTouch = useIsTouch();
  const shouldReduce = useReducedMotion();
  const [canStick, setCanStick] = useState(false);

  // Enable sticky stacking ONLY when viewport accommodates the full card height safely
  useEffect(() => {
    const el = cardRef.current;
    if (!el || shouldReduce) return undefined;

    const evaluate = () => {
      const h = el.getBoundingClientRect().height;
      const vh = window.innerHeight;
      setCanStick(!isTouch && vh >= 720 && h > 0 && h < vh * 0.72);
    };

    evaluate();
    const ro = new ResizeObserver(evaluate);
    ro.observe(el);
    window.addEventListener('resize', evaluate);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', evaluate);
    };
  }, [isTouch, shouldReduce]);

  return (
    <div
      ref={cardRef}
      style={
        canStick
          ? {
              position: 'sticky',
              top: `${92 + index * 24}px`,
              zIndex: 10 + index,
            }
          : undefined
      }
    >
      <TiltSpotlightCard
        delay={index * 0.08}
        className={`rounded-2xl p-6 sm:p-8 border transition-colors shadow-[0_24px_60px_rgba(0,0,0,0.65)] ${
          project.isFlagship
            ? 'bg-[#0e1514] border-accent/60 hover:border-accent-light'
            : 'bg-[#111111] border-white/12 hover:border-accent/50'
        }`}
      >
        {/* Badge */}
        {project.badge && (
          <span
            className={`inline-block text-xs font-mono font-bold tracking-widest uppercase px-3.5 py-1 rounded-full mb-4 ${
              project.isFlagship
                ? 'bg-accent text-ink'
                : 'bg-accent/15 text-accent-light border border-accent/35'
            }`}
          >
            {project.badge}
          </span>
        )}

        {/* Number + Title (wraps long identifiers cleanly on 360px screens) */}
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-4">
          <span className="text-3xl sm:text-5xl font-black text-white/15 font-mono select-none shrink-0">
            {project.number}
          </span>
          <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight break-words min-w-0">
            {project.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl font-medium">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-7">
          {project.techTags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs font-bold text-white/85 bg-white/5 rounded-full border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons (>= 44px touch targets) */}
        <div className="flex flex-wrap gap-3">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold hover:bg-accent hover:text-ink hover:border-accent transition-all duration-300"
            >
              <GitHubIcon />
              <span>{projectsData.githubRepoLabel}</span>
            </a>
          )}

          {!project.links.github && project.links.githubProfile && (
            <a
              href={project.links.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold hover:bg-accent hover:text-ink hover:border-accent transition-all duration-300"
            >
              <GitHubIcon />
              <span>{projectsData.githubProfileLabel}</span>
            </a>
          )}

          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-ink text-sm font-bold hover:bg-accent-light transition-all duration-300"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>{projectsData.demoLabel}</span>
            </a>
          )}
        </div>
      </TiltSpotlightCard>
    </div>
  );
};

const Projects = () => {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="projects"
      className="bg-[#0A0A0A] pt-24 pb-32 px-5 sm:px-8 md:px-12 w-full relative bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto lg:pl-16">
        {/* Header */}
        <div className="mb-14 md:mb-16">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs font-mono uppercase tracking-widest text-accent-light font-bold mb-6 bg-white/5">
            {projectsData.badge}
          </div>
          <LineReveal>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-5 tracking-tight">
              {projectsData.headingLine1} <br className="hidden md:block" />
              {projectsData.headingLine2}
            </h2>
          </LineReveal>
          <motion.p
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="text-white/65 text-base md:text-lg max-w-xl font-medium leading-relaxed"
          >
            {projectsData.subtitle}
          </motion.p>
        </div>

        {/* Sticky Stacking Cards (Simplified cleanly on mobile/short screens) */}
        <div className="flex flex-col gap-7 md:gap-10">
          {projectsData.items.map((project, index) => (
            <StickyProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Explore Repositories CTA */}
        <div className="mt-16 flex justify-center">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-white/25 text-white font-bold text-sm sm:text-base hover:bg-accent hover:text-ink hover:border-accent transition-all duration-300 group"
          >
            <GitHubIcon />
            <span>{projectsData.exploreAllLabel}</span>
            <ArrowRight
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

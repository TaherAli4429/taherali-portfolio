import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, socialLinks } from '../data/portfolioData';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  GitHubIcon,
} from './Icons';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';
import { EASE_EDITORIAL } from '../constants/motion';

/**
 * Bespoke architectural wireframe preview rendered cleanly in UI primitives
 * (represents each project's domain architecture without fabricating screenshots).
 */
const ProjectSchematicPreview = ({ project }) => {
  if (project.id === 'fd-greensbyinspire') {
    return (
      <div className="relative h-full min-h-[240px] rounded-2xl bg-[#08090B] border border-white/[0.08] p-5 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-14 -right-14 w-44 h-44 rounded-full bg-[#C8FF2E]/10 blur-3xl"
        />
        <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
          <span className="inline-flex items-center gap-1.5 text-[#C8FF2E]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF2E]" />
            FLUTTER COMMERCE UI
          </span>
          <span>REST + CART SYNC</span>
        </div>

        {/* Interactive Wireframe Flow */}
        <div className="my-5 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#111318] border border-white/[0.07] p-3">
            <div className="w-7 h-7 rounded-lg bg-[#C8FF2E]/15 border border-[#C8FF2E]/30 mb-2 flex items-center justify-center text-[10px] font-mono text-[#C8FF2E]">
              01
            </div>
            <p className="text-[11px] font-semibold text-white">Search</p>
            <p className="text-[10px] font-mono text-[#A1A1AA] mt-0.5">Catalog Filter</p>
          </div>

          <div className="rounded-xl bg-[#111318] border border-[#C8FF2E]/30 p-3">
            <div className="w-7 h-7 rounded-lg bg-[#C8FF2E] text-[#08090B] mb-2 flex items-center justify-center text-[10px] font-mono font-bold">
              02
            </div>
            <p className="text-[11px] font-semibold text-white">Cart State</p>
            <p className="text-[10px] font-mono text-[#C8FF2E] mt-0.5">Persistent</p>
          </div>

          <div className="rounded-xl bg-[#111318] border border-white/[0.07] p-3">
            <div className="w-7 h-7 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 mb-2 flex items-center justify-center text-[10px] font-mono text-[#C4B5FD]">
              03
            </div>
            <p className="text-[11px] font-semibold text-white">Checkout</p>
            <p className="text-[10px] font-mono text-[#A1A1AA] mt-0.5">Address + Order</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/[0.07] text-[11px] font-mono text-[#A1A1AA]">
          <span>Module: Grocery Delivery App</span>
          <span className="text-white/80">Architecture Preview</span>
        </div>
      </div>
    );
  }

  if (project.id === 'bbs-adminpanel') {
    return (
      <div className="relative h-full min-h-[240px] rounded-2xl bg-[#08090B] border border-white/[0.08] p-5 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -bottom-14 -right-10 w-44 h-44 rounded-full bg-[#8B5CF6]/15 blur-3xl"
        />
        <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
          <span className="inline-flex items-center gap-1.5 text-[#C4B5FD]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
            BANQUET BOOKING SYSTEM
          </span>
          <span>CROSS-PLATFORM</span>
        </div>

        <div className="my-5 space-y-2.5">
          {[
            { label: 'Weddings & Receptions', state: 'Venue Details' },
            { label: 'Corporate Events', state: 'Reservation Flow' },
            { label: 'Celebrations & Parties', state: 'Booking Manager' },
          ].map((row, idx) => (
            <div
              key={row.label}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#111318] border border-white/[0.07]"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[10px] text-[#8B5CF6]">0{idx + 1}</span>
                <span className="text-xs font-medium text-white">{row.label}</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#8B5CF6]/15 text-[#C4B5FD]">
                {row.state}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/[0.07] text-[11px] font-mono text-[#A1A1AA]">
          <span>Module: Venue & Booking Panel</span>
          <span className="text-white/80">Architecture Preview</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[240px] rounded-2xl bg-[#08090B] border border-white/[0.08] p-5 flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-12 -left-10 w-44 h-44 rounded-full bg-[#C8FF2E]/10 blur-3xl"
      />
      <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
        <span className="inline-flex items-center gap-1.5 text-[#C8FF2E]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF2E]" />
          GOOGLE GEMINI AI ENGINE
        </span>
        <span>CAREER PLATFORM</span>
      </div>

      <div className="my-5 grid grid-cols-2 gap-2.5">
        {[
          { label: 'Resume Analysis', sub: 'Structured Parsing' },
          { label: 'Career Coaching', sub: 'Personalized Guidance' },
          { label: 'Skill Gap Analytics', sub: 'Target Readiness' },
          { label: 'Job Matching', sub: 'AI Alignment' },
        ].map((tile) => (
          <div
            key={tile.label}
            className="rounded-xl bg-[#111318] border border-white/[0.07] p-3"
          >
            <p className="text-xs font-semibold text-white">{tile.label}</p>
            <p className="text-[10px] font-mono text-[#C8FF2E]/90 mt-1">{tile.sub}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-white/[0.07] text-[11px] font-mono text-[#A1A1AA]">
        <span>Module: AI CareerSync</span>
        <span className="text-white/80">Architecture Preview</span>
      </div>
    </div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 px-5 sm:px-8 md:px-12 bg-[#111318] overflow-hidden"
    >
      <div className="section-divider absolute top-0 left-0" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 w-96 h-96 rounded-full blur-[160px] opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(200,255,46,0.28), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <SectionHeader
              badge="Featured Projects"
              title="Selected"
              highlight="Engineering Work."
              subtitle="Cross-platform Flutter applications and AI-powered software projects documented directly in my portfolio and resume."
            />
          </div>

          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start md:mb-14 px-5 py-3 rounded-full bg-[#171A20] border border-white/15 text-sm font-semibold text-white hover:border-[#C8FF2E]/60 hover:text-[#C8FF2E] transition-colors group"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>GitHub Profile</span>
            <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Project Cards Stack */}
        <div className="flex flex-col gap-8">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_EDITORIAL }}
            >
              <SpotlightCard
                accent={project.accent}
                className="p-6 sm:p-8 lg:p-10 hover:border-white/20 group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Project Content */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-5">
                        <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#C8FF2E] text-[#08090B]">
                          PROJECT {project.number}
                        </span>
                        <span className="px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono uppercase tracking-wider text-[#C4B5FD]">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-2 group-hover:text-[#C8FF2E] transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="font-mono text-xs sm:text-sm text-[#A1A1AA] mb-4">
                        {project.tagline}
                      </p>

                      <p className="text-base text-[#A1A1AA] leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Highlight Features */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                        {project.features.map((feat) => (
                          <div
                            key={feat}
                            className="flex items-center gap-2.5 text-sm text-white/85"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#C8FF2E]/15 text-[#C8FF2E] flex items-center justify-center shrink-0">
                              <CheckIcon className="w-2.5 h-2.5" />
                            </span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Badges + Actions */}
                    <div>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.techTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1.5 rounded-lg bg-[#111318] border border-white/[0.08] font-mono text-xs text-white/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/[0.08]">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C8FF2E] text-[#08090B] text-sm font-semibold hover:bg-[#d6ff5e] transition-colors cursor-pointer group/btn"
                        >
                          <span>Inspect Details</span>
                          <ArrowRightIcon className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
                        </button>

                        {project.links.repoUrl ? (
                          <a
                            href={project.links.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111318] border border-white/15 text-white text-sm font-semibold hover:border-white/35 transition-colors"
                          >
                            <GitHubIcon className="w-4 h-4" />
                            <span>View Repository</span>
                          </a>
                        ) : (
                          <a
                            href={project.links.githubProfile}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111318] border border-white/15 text-white text-sm font-semibold hover:border-[#8B5CF6]/60 transition-colors"
                          >
                            <GitHubIcon className="w-4 h-4" />
                            <span>View GitHub Profile</span>
                            <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-70" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Architectural Schematic Preview */}
                  <div className="lg:col-span-5">
                    <ProjectSchematicPreview project={project} />
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-lg flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#111318] border border-white/15 p-6 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#C8FF2E] text-[#08090B]">
                  PROJECT {selectedProject.number}
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#C4B5FD]">
                  {selectedProject.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-white mb-3"
              >
                {selectedProject.title}
              </h3>

              <p className="text-base text-[#A1A1AA] leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="mb-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-3">
                  Key Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-[#171A20] border border-white/[0.07] text-sm text-white/90"
                    >
                      <CheckIcon className="w-4 h-4 text-[#C8FF2E] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-7">
                {selectedProject.techTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-[#171A20] border border-white/10 font-mono text-xs text-white/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                <a
                  href={selectedProject.links.repoUrl || selectedProject.links.githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C8FF2E] text-[#08090B] text-sm font-semibold hover:bg-[#d6ff5e] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>Open GitHub Profile</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-full bg-white/[0.06] border border-white/10 text-sm font-medium text-white hover:bg-white/[0.12] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { experienceList } from '../data/portfolioData';
import { BriefcaseIcon, CheckIcon, MapPinIcon } from './Icons';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';
import { EASE_EDITORIAL } from '../constants/motion';

const Experience = () => {
  const timelineRef = useRef(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 px-5 sm:px-8 md:px-12 bg-[#08090B] bg-architectural-grid overflow-hidden"
    >
      <div className="section-divider absolute top-0 left-0" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/4 w-[420px] h-[420px] rounded-full blur-[160px] opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.45), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          badge="Professional Experience"
          title="Industry"
          highlight="Experience."
          subtitle="Hands-on cross-platform Flutter engineering and REST API integration in a collaborative software delivery environment."
        />

        {/* Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative pl-7 sm:pl-12 max-w-5xl">
          {/* Background Track */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-white/[0.08] rounded-full"
          />

          {/* Scroll-Animated Progress Beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: shouldReduce ? 1 : lineScaleY }}
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#C8FF2E] via-[#8B5CF6] to-[#C8FF2E]"
          />

          <div className="flex flex-col gap-10">
            {experienceList.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: EASE_EDITORIAL }}
                className="relative"
              >
                {/* Timeline Node Indicator */}
                <span
                  aria-hidden="true"
                  className="absolute -left-7 sm:-left-12 top-8 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-[#111318] border-2 border-[#C8FF2E] shadow-[0_0_20px_rgba(200,255,46,0.4)] flex items-center justify-center z-10 translate-x-[0px] sm:translate-x-[0px]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#C8FF2E]" />
                </span>

                <SpotlightCard accent="violet" className="p-6 sm:p-8 md:p-10 hover:border-white/20">
                  {/* Top Header Row */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8FF2E]/10 border border-[#C8FF2E]/30 text-xs font-mono font-semibold text-[#C8FF2E] mb-3">
                        <BriefcaseIcon className="w-3.5 h-3.5" />
                        <span>{exp.tenure}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <p className="text-lg font-semibold bg-gradient-to-r from-[#C8FF2E] to-[#A78BFA] bg-clip-text text-transparent mt-1">
                        {exp.organization}
                      </p>
                    </div>

                    <div className="flex flex-col md:items-end gap-1.5 text-sm font-mono text-[#A1A1AA]">
                      <span className="text-white font-semibold">{exp.duration}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPinIcon className="w-3.5 h-3.5 text-[#8B5CF6]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-base text-[#A1A1AA] leading-relaxed mb-7">
                    {exp.summary}
                  </p>

                  {/* Responsibilities List */}
                  <div className="mb-8">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-4">
                      Key Contributions & Responsibilities
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {exp.responsibilities.map((item, rIdx) => (
                        <motion.div
                          key={rIdx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.4, delay: rIdx * 0.04 }}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-[#111318]/80 border border-white/[0.06]"
                        >
                          <span className="mt-0.5 w-5 h-5 rounded-md bg-[#C8FF2E]/10 border border-[#C8FF2E]/30 text-[#C8FF2E] flex items-center justify-center shrink-0">
                            <CheckIcon className="w-3 h-3" />
                          </span>
                          <p className="text-sm text-white/85 leading-relaxed">
                            {item}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Technology Tags */}
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-3">
                      Technologies & Practices
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tag) => (
                        <span
                          key={tag}
                          className="px-3.5 py-1.5 rounded-full bg-[#111318] border border-white/[0.08] font-mono text-xs text-white/85 hover:border-[#8B5CF6]/50 hover:text-[#C4B5FD] transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

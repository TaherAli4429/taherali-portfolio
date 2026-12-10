import { motion } from 'framer-motion';
import { educationList } from '../data/portfolioData';
import { GraduationCapIcon, MapPinIcon } from './Icons';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';
import { EASE_EDITORIAL } from '../constants/motion';

const Education = () => {
  return (
    <section
      id="education"
      className="relative py-24 md:py-32 px-5 sm:px-8 md:px-12 bg-[#08090B] bg-architectural-grid overflow-hidden"
    >
      <div className="section-divider absolute top-0 left-0" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[170px] opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.45), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          badge="Academic Background"
          title="Education"
          highlight="Timeline."
          subtitle="Structured academic progression in Computer Applications, algorithms, and scalable software architecture."
        />

        <div className="relative pl-7 sm:pl-12 max-w-5xl">
          {/* Vertical Timeline Track */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#C8FF2E] via-[#8B5CF6] to-white/10 rounded-full"
          />

          <div className="flex flex-col gap-7">
            {educationList.map((edu, idx) => {
              const isPursuing = edu.status.toLowerCase() === 'pursuing';
              return (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE_EDITORIAL }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 sm:-left-12 top-8 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-[#111318] border-2 flex items-center justify-center ${
                      isPursuing
                        ? 'border-[#C8FF2E] shadow-[0_0_16px_rgba(200,255,46,0.4)]'
                        : 'border-[#8B5CF6]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isPursuing ? 'bg-[#C8FF2E]' : 'bg-[#8B5CF6]'
                      }`}
                    />
                  </span>

                  <SpotlightCard
                    accent={isPursuing ? 'lime' : 'violet'}
                    className="p-6 sm:p-8 hover:border-white/20"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <span className="font-mono text-xs font-semibold text-[#C8FF2E]">
                            {edu.duration}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono border ${
                              isPursuing
                                ? 'bg-[#C8FF2E]/10 border-[#C8FF2E]/35 text-[#C8FF2E]'
                                : 'bg-[#8B5CF6]/15 border-[#8B5CF6]/35 text-[#C4B5FD]'
                            }`}
                          >
                            {isPursuing && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF2E] animate-pulse" />
                            )}
                            {edu.status}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                          {edu.degree}
                        </h3>

                        <p className="text-base sm:text-lg font-medium text-white/90 flex items-center gap-2 mb-2">
                          <GraduationCapIcon className="w-5 h-5 text-[#8B5CF6] shrink-0" />
                          <span>{edu.institution}</span>
                        </p>

                        <p className="text-sm text-[#A1A1AA]">{edu.focus}</p>
                      </div>

                      <div className="shrink-0 flex md:flex-col md:items-end justify-between gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-white/[0.08]">
                        <span className="font-mono text-xs text-[#A1A1AA] inline-flex items-center gap-1.5">
                          <MapPinIcon className="w-3.5 h-3.5 text-[#8B5CF6]" />
                          {edu.location}
                        </span>
                        <span className="font-mono text-3xl font-bold text-white/10 select-none">
                          {edu.number}
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

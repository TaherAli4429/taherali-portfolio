import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { technicalSkills } from '../data/portfolioData';
import { CategoryIcon } from './Icons';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';
import { EASE_EDITORIAL } from '../constants/motion';

const FILTERS = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'core', label: 'Languages & Core' },
  { id: 'tools', label: 'Tools' },
];

const TechnicalSkills = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? technicalSkills.categories
      : technicalSkills.categories.filter((cat) => cat.group === activeFilter);

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 px-5 sm:px-8 md:px-12 bg-[#08090B] bg-architectural-grid overflow-hidden"
    >
      <div className="section-divider absolute top-0 left-0" />

      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-24 w-80 h-80 rounded-full blur-[140px] opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(200,255,46,0.3), transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-0 w-96 h-96 rounded-full blur-[150px] opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.38), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <SectionHeader
              badge={technicalSkills.badge}
              title="Engineering"
              highlight="Capabilities."
              subtitle={technicalSkills.subheading}
            />
          </div>

          {/* Interactive Discipline Filters */}
          <div
            role="tablist"
            aria-label="Filter technical skills by discipline"
            className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#111318] border border-white/[0.08] self-start lg:mb-14"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    active ? 'text-[#08090B] font-semibold' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#C8FF2E]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_EDITORIAL }}
              >
                <SpotlightCard
                  accent={idx % 2 === 0 ? 'lime' : 'violet'}
                  className="h-full p-7 hover:border-white/20 group transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Card Top Bar */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#111318] border border-white/10 flex items-center justify-center text-[#C8FF2E] group-hover:border-[#C8FF2E]/40 group-hover:bg-[#C8FF2E]/10 transition-all duration-300">
                      <CategoryIcon id={category.id} className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-[#A1A1AA]/70">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Category Heading */}
                  <h3 className="font-display text-xl font-bold text-white tracking-tight mb-1.5">
                    {category.title}
                  </h3>
                  <p className="text-xs font-mono text-[#A1A1AA] mb-6">
                    {category.subtitle}
                  </p>

                  {/* Skill Badges (No fabricated proficiency bars) */}
                  <div className="flex flex-wrap gap-2.5 pt-4 border-t border-white/[0.08]">
                    {category.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2 }}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111318] border border-white/[0.08] text-sm font-medium text-white/90 hover:border-[#C8FF2E]/45 hover:text-[#C8FF2E] hover:bg-[#C8FF2E]/[0.06] transition-colors duration-200 cursor-default"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnicalSkills;

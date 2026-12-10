import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import portraitImage from '../assets/taherali-portrait.jpg';
import { aboutContent, personalInfo } from '../data/portfolioData';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';
import { EASE_EDITORIAL } from '../constants/motion';

const About = () => {
  const sectionRef = useRef(null);
  const shouldReduce = useReducedMotion();
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const badgeParallax = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const handleCardMove = (e) => {
    if (shouldReduce) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ x: -yPct * 10, y: xPct * 10 });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-5 sm:px-8 md:px-12 bg-[#111318] overflow-hidden"
    >
      {/* Top & bottom architectural borders */}
      <div className="section-divider absolute top-0 left-0" />

      {/* Controlled ambient gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-0 w-[440px] h-[440px] rounded-full blur-[150px] opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.45), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          badge={aboutContent.badge}
          title="Building software with"
          highlight="clarity and precision."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Hanging Studio ID Portrait Card (inspired by reference drop-bounce badge) */}
          <motion.div
            style={shouldReduce ? undefined : { y: badgeParallax }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <motion.div
              initial={{ opacity: 0, y: -40, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14, mass: 0.9 }}
              onMouseMove={handleCardMove}
              onMouseLeave={() => setCardTilt({ x: 0, y: 0 })}
              className="relative w-full max-w-[310px] pt-8 [perspective:1000px]"
            >
              {/* Lanyard Strap & Clasp */}
              <div
                aria-hidden="true"
                className="absolute -top-10 left-1/2 -translate-x-1/2 w-3.5 h-16 bg-gradient-to-b from-white/5 via-[#171A20] to-[#272A34] border-x border-white/10 z-0"
              />
              <div
                aria-hidden="true"
                className="absolute top-3 left-1/2 -translate-x-1/2 w-8 h-6 rounded-md bg-gradient-to-b from-zinc-400 to-zinc-600 border border-white/30 shadow-lg z-20 flex items-center justify-center"
              >
                <div className="w-3 h-1 rounded-full bg-[#08090B]/70" />
              </div>

              {/* Studio Pass Card */}
              <motion.div
                animate={{ rotateX: cardTilt.x, rotateY: cardTilt.y }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="relative z-10 rounded-[1.75rem] p-3.5 bg-[#171A20] border border-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.7)] hover:border-[#C8FF2E]/40 transition-colors duration-300"
              >
                {/* Badge Slot Cutout */}
                <div className="mx-auto w-14 h-2 rounded-full bg-[#08090B] border border-white/10 mb-3" />

                {/* Real Portrait */}
                <div className="relative aspect-[3/3.4] rounded-2xl overflow-hidden bg-[#08090B]">
                  <img
                    src={portraitImage}
                    alt="Taherali Tharadara studio portrait"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/85 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-[#08090B]/85 backdrop-blur-md border border-white/10 font-mono text-[10px] uppercase tracking-wider text-[#C8FF2E]">
                      ENG // BENGALURU
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C8FF2E] shadow-[0_0_10px_#C8FF2E]" />
                  </div>
                </div>

                {/* Card Footer Meta */}
                <div className="mt-3.5 px-1.5 pb-1 flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-white text-base">
                      {personalInfo.name}
                    </p>
                    <p className="font-mono text-[11px] text-[#A1A1AA]">
                      Flutter · Java · Backend
                    </p>
                  </div>
                  <span className="font-mono text-[11px] px-2 py-1 rounded-lg bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[#C4B5FD]">
                    MCA
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Narrative, Pillars & Technical Interests */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
              className="space-y-5"
            >
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-snug">
                {aboutContent.headline}
              </h3>

              {aboutContent.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-[17px] text-[#A1A1AA] leading-[1.75]"
                >
                  {para}
                </p>
              ))}
            </motion.div>

            {/* Engineering Focus Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {aboutContent.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                >
                  <SpotlightCard
                    accent={idx === 1 ? 'violet' : 'lime'}
                    className="h-full p-5 hover:border-white/20"
                  >
                    <span className="font-mono text-xs text-[#C8FF2E] block mb-2">
                      0{idx + 1}
                    </span>
                    <h4 className="font-display text-base font-semibold text-white mb-2">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {pillar.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>

            {/* Technical Interests & Core Stack Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE_EDITORIAL }}
              className="rounded-2xl bg-[#171A20]/70 border border-white/[0.08] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] mb-3">
                  Technical Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {aboutContent.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs font-medium text-white hover:border-[#C8FF2E]/50 hover:text-[#C8FF2E] transition-colors"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sm:text-right shrink-0 border-t sm:border-t-0 sm:border-l border-white/[0.08] pt-4 sm:pt-0 sm:pl-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] mb-2">
                  Primary Stack
                </p>
                <p className="font-mono text-xs sm:text-sm text-[#C8FF2E]">
                  {aboutContent.coreStack.join(' · ')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
